---
title: "FastAPI 集成"
editLink: false
prev: false
next: false
outline: 2
---

# FastAPI 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/fastapi.mdx) · [中文站对照](https://fastmcp.cn/integrations/fastapi)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将 FastMCP 与 FastAPI 应用程序整合</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Integrate FastMCP with FastAPI applications</p></details>

<p v-pre>FastMCP 提供了两种强大的与 FastAPI 应用程序整合的方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides two powerful ways to integrate with FastAPI applications:</p></details>

<p v-pre>1. 从您的 FastAPI app 生成一个 MCP 服务器 - 将现有的 API 端点转换为 MCP 工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Generate an MCP server FROM your FastAPI app - Convert existing API endpoints into MCP tools</p></details>

<p v-pre>2. 挂载一个 MCP 服务器 ONTO您的 FastAPI app - 添加 MCP 功能到您的网络应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Mount an MCP server INTO your FastAPI app - Add MCP functionality to your web application</p></details>

**说明**

<p v-pre>在从 FastAPI 生成一个 MCP 服务器时， FastMCP 使用引擎盖下的OpenAPIProvider(v3.0.0+)从你的 FastAPI app的 OpenAPI spec中获取源工具。 见供应商如何理解 FastMCP 源组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When generating an MCP server from FastAPI, FastMCP uses OpenAPIProvider (v3.0.0+) under the hood to source tools from your FastAPI app's OpenAPI spec. See Providers to understand how FastMCP sources components.</p></details>

[组件提供方概览](/mcp/fastmcp/servers/providers/overview)

**提示**

<p v-pre>从 OpenAPI 生成 MCP 服务器是用 FastMCP 开始的绝佳方法，但实际上LLMs在设计良好和设计精良的 MCP 服务器上比自动转换的 OpenAPI 服务器上能实现显著的更好性能。 对于具有许多终点和参数的复杂API来说，情况尤其如此。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generating MCP servers from OpenAPI is a great way to get started with FastMCP, but in practice LLMs achieve significantly better performance with well-designed and curated MCP servers than with auto-converted OpenAPI servers. This is especially true for complex APIs with many endpoints and parameters.</p></details>

<p v-pre>我们建议使用 FastAPI 集成用于靴子绑定和原型，而不是用于将你的API反射给LLM客户端。 详见该帖子停止将您的 REST APIS 转换为 MCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>We recommend using the FastAPI integration for bootstrapping and prototyping, not for mirroring your API to LLM clients. See the post Stop Converting Your REST APIs to MCP for more details.</p></details>

[Stop Converting Your REST APIs to MCP](https://www.jlowin.dev/blog/stop-converting-rest-apis-to-mcp)

**说明**

<p v-pre>FastMCP *不* 包括 FastAPI ;您必须单独安装才能使用此集成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP does *not* include FastAPI as a dependency; you must install it separately to use this integration.</p></details>

## 示例 FastAPI 应用程序

<p v-pre>在整个指南中，我们将使用这个电子商务API作为我们的例子(点击 <code>Copy</code> 按钮将其复制，以便与其他代码块一起使用):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Throughout this guide, we'll use this e-commerce API as our example (click the <code>Copy</code> button to copy it for use with other code blocks):</p></details>

`python expandable`

<pre v-pre><code># Copy this FastAPI server into other code blocks in this guide&#10;&#10;from fastapi import FastAPI, HTTPException&#10;from pydantic import BaseModel&#10;&#10;# Models&#10;class Product(BaseModel):&#10;    name: str&#10;    price: float&#10;    category: str&#10;    description: str | None = None&#10;&#10;class ProductResponse(BaseModel):&#10;    id: int&#10;    name: str&#10;    price: float&#10;    category: str&#10;    description: str | None = None&#10;&#10;# Create FastAPI app&#10;app = FastAPI(title="E-commerce API", version="1.0.0")&#10;&#10;# In-memory database&#10;products_db = {&#10;    1: ProductResponse(&#10;        id=1, name="Laptop", price=999.99, category="Electronics"&#10;    ),&#10;    2: ProductResponse(&#10;        id=2, name="Mouse", price=29.99, category="Electronics"&#10;    ),&#10;    3: ProductResponse(&#10;        id=3, name="Desk Chair", price=299.99, category="Furniture"&#10;    ),&#10;}&#10;next_id = 4&#10;&#10;@app.get("/products", response_model=list[ProductResponse])&#10;def list_products(&#10;    category: str | None = None,&#10;    max_price: float | None = None,&#10;) -&gt; list[ProductResponse]:&#10;    """List all products with optional filtering."""&#10;    products = list(products_db.values())&#10;    if category:&#10;        products = [p for p in products if p.category == category]&#10;    if max_price:&#10;        products = [p for p in products if p.price &lt;= max_price]&#10;    return products&#10;&#10;@app.get("/products/{product_id}", response_model=ProductResponse)&#10;def get_product(product_id: int):&#10;    """Get a specific product by ID."""&#10;    if product_id not in products_db:&#10;        raise HTTPException(status_code=404, detail="Product not found")&#10;    return products_db[product_id]&#10;&#10;@app.post("/products", response_model=ProductResponse)&#10;def create_product(product: Product):&#10;    """Create a new product."""&#10;    global next_id&#10;    product_response = ProductResponse(id=next_id, **product.model_dump())&#10;    products_db[next_id] = product_response&#10;    next_id += 1&#10;    return product_response&#10;&#10;@app.put("/products/{product_id}", response_model=ProductResponse)&#10;def update_product(product_id: int, product: Product):&#10;    """Update an existing product."""&#10;    if product_id not in products_db:&#10;        raise HTTPException(status_code=404, detail="Product not found")&#10;    products_db[product_id] = ProductResponse(&#10;        id=product_id,&#10;        **product.model_dump(),&#10;    )&#10;    return products_db[product_id]&#10;&#10;@app.delete("/products/{product_id}")&#10;def delete_product(product_id: int):&#10;    """Delete a product."""&#10;    if product_id not in products_db:&#10;        raise HTTPException(status_code=404, detail="Product not found")&#10;    del products_db[product_id]&#10;    return {"message": "Product deleted"}</code></pre>

**提示**

<p v-pre>本指南中所有后续的代码示例都假设您已经定义了上面 FastAPI 应用程序代码。 每个实例都基于这个基础应用程序， <code>app</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All subsequent code examples in this guide assume you have the above FastAPI application code already defined. Each example builds upon this base application, <code>app</code>.</p></details>

## 生成一个 MCP 服务器

**引入版本**　2.0.0

<p v-pre>用于拖曳一个 MCP 服务器的最常见方法之一是从一个现有的 FastAPI 应用程序生成它。 FastMCP 将公开您的 FastAPI 端点为 MCP 组件(工具，默认情况下)，以便将您的API暴露给LLM客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One of the most common ways to bootstrap an MCP server is to generate it from an existing FastAPI application. FastMCP will expose your FastAPI endpoints as MCP components (tools, by default) in order to expose your API to LLM clients.</p></details>

### 基本转换

<p v-pre>将 FastAPI app转换为单行的 MCP 服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert the FastAPI app to an MCP server with a single line:</p></details>

`python`

<pre v-pre><code># Assumes the FastAPI app from above is already defined&#10;from fastmcp import FastMCP&#10;&#10;# Convert to MCP server&#10;mcp = FastMCP.from_fastapi(app=app)&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

### 添加组件

<p v-pre>您的转换 MCP 服务器是一个完整的 FastMCP 实例，意思是您可以像其他 FastMCP 实例一样，在它中添加新的工具、资源和其他组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your converted MCP server is a full FastMCP instance, meaning you can add new tools, resources, and other components to it just like you would with any other FastMCP instance.</p></details>

`python`

<pre v-pre><code># Assumes the FastAPI app from above is already defined&#10;from fastmcp import FastMCP&#10;&#10;# Convert to MCP server&#10;mcp = FastMCP.from_fastapi(app=app)&#10;&#10;# Add a new tool&#10;@mcp.tool&#10;def get_product(product_id: int) -&gt; ProductResponse:&#10;    """Get a product by ID."""&#10;    return products_db[product_id]&#10;&#10;# Run the MCP server&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

### 与 MCP 服务器进行交互

<p v-pre>一旦将您的 FastAPI 应用程序转换为一个 MCP 服务器，就可以在将其部署到基于LLM的应用程序之前，使用 FastMCP 客户端来测试功能，与它互动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once you've converted your FastAPI app to an MCP server, you can interact with it using the FastMCP client to test functionality before deploying it to an LLM-based application.</p></details>

`python`

<pre v-pre><code># Assumes the FastAPI app from above is already defined&#10;from fastmcp import FastMCP&#10;from fastmcp.client import Client&#10;import asyncio&#10;&#10;# Convert to MCP server&#10;mcp = FastMCP.from_fastapi(app=app)&#10;&#10;async def demo():&#10;    async with Client(mcp) as client:&#10;        # List available tools&#10;        tools = await client.list_tools()&#10;        print(f"Available tools: {[t.name for t in tools]}")&#10;&#10;        # Create a product&#10;        result = await client.call_tool(&#10;            "create_product_products_post",&#10;            {&#10;                "name": "Wireless Keyboard",&#10;                "price": 79.99,&#10;                "category": "Electronics",&#10;                "description": "Bluetooth mechanical keyboard"&#10;            }&#10;        )&#10;        print(f"Created product: {result.data}")&#10;&#10;        # List electronics under $100&#10;        result = await client.call_tool(&#10;            "list_products_products_get",&#10;            {"category": "Electronics", "max_price": 100}&#10;        )&#10;        print(f"Affordable electronics: {result.data}")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(demo())</code></pre>

### 自定义路线映射

<p v-pre>因为 FastMCP 的 FastAPI 集成是基于它的 OpenAPI 集成，所以可以完全以同样的方式自定义端点转换成 MCP 组件的方式。 例如，我们在这里使用一个 <code>RouteMap</code> 来映射所有请求到 MCP 资源，所有 POST/PUT/DELETE 请求到 MCP 工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because FastMCP's FastAPI integration is based on its OpenAPI integration, you can customize how endpoints are converted to MCP components in exactly the same way. For example, here we use a <code>RouteMap</code> to map all GET requests to MCP resources, and all POST/PUT/DELETE requests to MCP tools:</p></details>

[OpenAPI 集成](/mcp/fastmcp/integrations/openapi)

`python`

<pre v-pre><code># Assumes the FastAPI app from above is already defined&#10;from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import RouteMap, MCPType&#10;&#10;# Custom mapping rules&#10;mcp = FastMCP.from_fastapi(&#10;    app=app,&#10;    route_maps=[&#10;        # GET with path params → ResourceTemplates&#10;        RouteMap(&#10;            methods=["GET"], &#10;            pattern=r".*\{.*\}.*", &#10;            mcp_type=MCPType.RESOURCE_TEMPLATE&#10;        ),&#10;        # Other GETs → Resources&#10;        RouteMap(&#10;            methods=["GET"], &#10;            pattern=r".*", &#10;            mcp_type=MCPType.RESOURCE&#10;        ),&#10;        # POST/PUT/DELETE → Tools (default)&#10;    ],&#10;)&#10;&#10;# Now:&#10;# - GET /products → Resource&#10;# - GET /products/{id} → ResourceTemplate&#10;# - POST/PUT/DELETE → Tools</code></pre>

**提示**

<p v-pre>要更多地了解转换过程的定制，请参见 OpenAPI 整合指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To learn more about customizing the conversion process, see the OpenAPI Integration guide.</p></details>

[OpenAPI 集成](/mcp/fastmcp/integrations/openapi)

### 认证和请求头

<p v-pre>您可以通过 <code>httpx_client_kwargs</code> 参数配置头和其他客户端选项。 例如，为了在您的 FastAPI 应用中添加认证，您可以将一个 <code>headers</code> 字典通过 <code>httpx_client_kwargs</code> 参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can configure headers and other client options via the <code>httpx_client_kwargs</code> parameter. For example, to add authentication to your FastAPI app, you can pass a <code>headers</code> dictionary to the <code>httpx_client_kwargs</code> parameter:</p></details>

`python`

<pre v-pre><code># Assumes the FastAPI app from above is already defined&#10;from fastmcp import FastMCP&#10;&#10;# Add authentication to your FastAPI app&#10;from fastapi import Depends&#10;from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials&#10;&#10;security = HTTPBearer()&#10;&#10;def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):&#10;    if credentials.credentials != "secret-token":&#10;        raise HTTPException(status_code=401, detail="Invalid authentication")&#10;    return credentials.credentials&#10;&#10;# Add a protected endpoint&#10;@app.get("/admin/stats", dependencies=[Depends(verify_token)])&#10;def get_admin_stats():&#10;    return {&#10;        "total_products": len(products_db),&#10;        "categories": list(set(p.category for p in products_db.values()))&#10;    }&#10;&#10;# Create MCP server with authentication headers&#10;mcp = FastMCP.from_fastapi(&#10;    app=app,&#10;    httpx_client_kwargs={&#10;        "headers": {&#10;            "Authorization": "Bearer secret-token",&#10;        }&#10;    }&#10;)</code></pre>

## 正在挂载一个 MCP 服务器

**引入版本**　2.3.1

<p v-pre>除了生成服务器， FastMCP 还可以为您现有的 FastAPI 应用程序中添加 MCP 服务器提供便利。 您可以通过挂载 MCP ASGI 应用程序来做到这一点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In addition to generating servers, FastMCP can facilitate adding MCP servers to your existing FastAPI application. You can do this by mounting the MCP ASGI application.</p></details>

### 基本挂载

<p v-pre>要挂载一个 MCP 服务器，您可以在您的 FastMCP 实例上使用 <code>http_app</code> 方法。 这将返回一个可以挂载到您的 ASGI 应用程序 FastAPI 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To mount an MCP server, you can use the <code>http_app</code> method on your FastMCP instance. This will return an ASGI application that can be mounted to your FastAPI application.</p></details>

`python`

<pre v-pre><code># Assumes products_db from the example app above is already defined&#10;from fastmcp import FastMCP&#10;from fastapi import FastAPI&#10;&#10;# Create MCP server&#10;mcp = FastMCP("Analytics Tools")&#10;&#10;@mcp.tool&#10;def analyze_pricing(category: str) -&gt; dict:&#10;    """Analyze pricing for a category."""&#10;    products = [p for p in products_db.values() if p.category == category]&#10;    if not products:&#10;        return {"error": f"No products in {category}"}&#10;&#10;    prices = [p.price for p in products]&#10;    return {&#10;        "category": category,&#10;        "avg_price": round(sum(prices) / len(prices), 2),&#10;        "min": min(prices),&#10;        "max": max(prices),&#10;    }&#10;&#10;# Create ASGI app from MCP server&#10;mcp_app = mcp.http_app(path='/mcp')&#10;&#10;# Key: Pass lifespan to FastAPI&#10;app = FastAPI(title="E-commerce API", lifespan=mcp_app.lifespan)&#10;&#10;# Mount the MCP server&#10;app.mount("/analytics", mcp_app)&#10;&#10;# Now: MCP at /analytics/mcp</code></pre>

### 测试挂载的服务器

<p v-pre>要测试挂载的HTTP端点，请通过 <code>StreamingASGITransport</code> 连接 FastMCP 客户端。 这通过您 FastAPI 在同一过程中的应用程序发送请求，包括它的中间软件，路由，和认证，而无需启动单独的HTTP服务器。 使用 <code>run_asgi_lifespan</code> 运行母应用程序的启动和关闭。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To test the mounted HTTP endpoint, connect the FastMCP client through <code>StreamingASGITransport</code>. This sends requests through your FastAPI application in the same process, including its middleware, routing, and authentication, without starting a separate HTTP server. Use <code>run_asgi_lifespan</code> to run the parent application's startup and shutdown.</p></details>

<p v-pre>以下独立测试使用一个只测试的无记名符号。 以测试指南中描述的 <code>auto</code> 模式配置 <code>pytest-asyncio</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The following standalone test uses a test-only bearer token. Configure <code>pytest-asyncio</code> in <code>auto</code> mode as described in the testing guide:</p></details>

[测试 FastMCP 服务器](/mcp/fastmcp/servers/testing)

`python`

<pre v-pre><code>import httpx2&#10;from fastapi import FastAPI&#10;&#10;from fastmcp import Client, FastMCP&#10;from fastmcp.client.transports import StreamableHttpTransport&#10;from fastmcp.server.auth.providers.jwt import StaticTokenVerifier&#10;from fastmcp.utilities.asgi_transport import (&#10;    StreamingASGITransport,&#10;    run_asgi_lifespan,&#10;)&#10;&#10;&#10;async def test_mounted_mcp():&#10;    auth = StaticTokenVerifier(&#10;        tokens={"test-token": {"client_id": "test-client", "scopes": []}}&#10;    )&#10;    mcp = FastMCP("Test Tools", auth=auth)&#10;&#10;    @mcp.tool&#10;    def add(a: int, b: int) -&gt; int:&#10;        return a + b&#10;&#10;    mcp_app = mcp.http_app(path="/mcp")&#10;    app = FastAPI(lifespan=mcp_app.lifespan)&#10;    app.mount("/analytics", mcp_app)&#10;&#10;    def http_client_factory(**kwargs):&#10;        return httpx2.AsyncClient(&#10;            transport=StreamingASGITransport(app),&#10;            **kwargs,&#10;        )&#10;&#10;    transport = StreamableHttpTransport(&#10;        url="http://testserver/analytics/mcp",&#10;        auth="test-token",&#10;        httpx_client_factory=http_client_factory,&#10;    )&#10;    async with run_asgi_lifespan(app):&#10;        async with Client(transport) as client:&#10;            result = await client.call_tool("add", {"a": 1, "b": 2})&#10;            assert result.data == 3</code></pre>

<p v-pre>客户端URL既包括挂载前缀( <code>/analytics</code> )，也包括 MCP 应用程序路径( <code>/mcp</code> ). <code>StreamingASGITransport</code> 流回音即到达;标准 <code>httpx2.ASGITransport</code> 缓冲响应，无法完成一个长寿的SSE响应。 通过HTTP客户端工厂传递 <code>kwargs</code> ，保留了传输头，认证，以及超时设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client URL includes both the mount prefix (<code>/analytics</code>) and the MCP application's path (<code>/mcp</code>). <code>StreamingASGITransport</code> streams responses as they arrive; the standard <code>httpx2.ASGITransport</code> buffers responses and cannot complete a long-lived SSE response. Passing <code>kwargs</code> through the HTTP client factory preserves the transport's headers, authentication, and timeout settings.</p></details>

## 提供LLM友好的API

<p v-pre>一个常见的模式是从您的 FastAPI 应用生成一个 MCP 服务器，并服务同一应用程序的两种接口。 与您的常规 API 一起提供一个 LLM 优化接口：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A common pattern is to generate an MCP server from your FastAPI app and serve both interfaces from the same application. This provides an LLM-optimized interface alongside your regular API:</p></details>

`python`

<pre v-pre><code># Assumes the FastAPI app from above is already defined&#10;from fastmcp import FastMCP&#10;from fastapi import FastAPI&#10;&#10;# 1. Generate MCP server from your API&#10;mcp = FastMCP.from_fastapi(app=app, name="E-commerce MCP")&#10;&#10;# 2. Create the MCP's ASGI app&#10;mcp_app = mcp.http_app(path='/mcp')&#10;&#10;# 3. Create a new FastAPI app that combines both sets of routes&#10;combined_app = FastAPI(&#10;    title="E-commerce API with MCP",&#10;    routes=[&#10;        *mcp_app.routes,  # MCP routes&#10;        *app.routes,      # Original API routes&#10;    ],&#10;    lifespan=mcp_app.lifespan,&#10;)&#10;&#10;# Now you have:&#10;# - Regular API: http://localhost:8000/products&#10;# - LLM-friendly MCP: http://localhost:8000/mcp&#10;# Both served from the same FastAPI application!</code></pre>

<p v-pre>这种方法允许您保持一个单一的代码库，同时同时为LLM客户端提供传统的REST端点和 MCP - 兼容端点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This approach lets you maintain a single codebase while offering both traditional REST endpoints and MCP-compatible endpoints for LLM clients.</p></details>

## 主要考虑因素

### 操作标识

<p v-pre>FastAPI 操作ID成为 MCP 组件名称，切到第一个双下划线( <code>__</code> ). 没有明文 <code>operation_id</code> , FastAPI 生成一个如 <code>get_user_users__user_id__get</code> ，成为工具名 <code>get_user_users</code> . 指定有意义的操作标识：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastAPI operation IDs become MCP component names, cut at the first double underscore (<code>__</code>). Without an explicit <code>operation_id</code>, FastAPI generates one such as <code>get_user_users__user_id__get</code>, which becomes the tool name <code>get_user_users</code>. Specify meaningful operation IDs:</p></details>

`python`

<pre v-pre><code># Good - explicit operation_id&#10;@app.get("/users/{user_id}", operation_id="get_user_by_id")&#10;def get_user(user_id: int):&#10;    return {"id": user_id}&#10;&#10;# Less ideal - auto-generated name&#10;@app.get("/users/{user_id}")&#10;def get_user(user_id: int):&#10;    return {"id": user_id}</code></pre>

### 生命周期管理

<p v-pre>当安装 MCP 服务器时，总是通过生命周期上下文：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When mounting MCP servers, always pass the lifespan context:</p></details>

`python`

<pre v-pre><code># Correct - lifespan passed, path="/" since we mount at /mcp&#10;mcp_app = mcp.http_app(path="/")&#10;app = FastAPI(lifespan=mcp_app.lifespan)&#10;app.mount("/mcp", mcp_app)  # MCP endpoint at /mcp&#10;&#10;# Incorrect - missing lifespan&#10;app = FastAPI()&#10;app.mount("/mcp", mcp.http_app(path="/"))  # Session manager won't initialize</code></pre>

<p v-pre>如果您正在路径前缀下安装一个认证的 MCP 服务器，请参看 Mounting 认证服务器，以考虑重要的 OAuth 路由因素。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you're mounting an authenticated MCP server under a path prefix, see Mounting Authenticated Servers for important OAuth routing considerations.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

### CORS 中件软件

<p v-pre>如果您的 FastAPI 应用使用 <code>CORSMiddleware</code> ，并且正在安装一个 OAuth -受保护的 FastMCP 服务器，则避免添加全应用程序的CORS中端软件。 FastMCP 和 MCP SDK已经处理过CORS的 OAuth 路由，分层的CORS中间软件可以引起冲突(如 <code>.well-known</code> 路由错误或OPSIONs请求404个错误).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your FastAPI app uses <code>CORSMiddleware</code> and you're mounting an OAuth-protected FastMCP server, avoid adding application-wide CORS middleware. FastMCP and the MCP SDK already handle CORS for OAuth routes, and layering CORS middleware can cause conflicts (such as 404 errors on <code>.well-known</code> routes or OPTIONS requests).</p></details>

<p v-pre>如果您需要 CORS在自己的 FastAPI 路由上，请使用子应用模式：挂载您的 API 和 FastMCP 作为单独的应用，每一个应用都有自己的中间软件，而不是在合并的应用程序中添加顶级 <code>CORSMiddleware</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you need CORS on your own FastAPI routes, use the sub-app pattern: mount your API and FastMCP as separate apps, each with their own middleware, rather than adding top-level <code>CORSMiddleware</code> to the combined application.</p></details>

### 组合生命板

<p v-pre>如果您的 FastAPI 应用程序已经有一个生命周期(用于数据库连接，启动任务等)，那么不能简单地用 MCP 生命周期来替换它。 使用 <code>combine_lifespans</code> 运行两个：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your FastAPI app already has a lifespan (for database connections, startup tasks, etc.), you can't simply replace it with the MCP lifespan. Use <code>combine_lifespans</code> to run both:</p></details>

`python`

<pre v-pre><code>from fastapi import FastAPI&#10;from fastmcp import FastMCP&#10;from fastmcp.utilities.lifespan import combine_lifespans&#10;from contextlib import asynccontextmanager&#10;&#10;# Your existing lifespan&#10;@asynccontextmanager&#10;async def app_lifespan(app: FastAPI):&#10;    print("Starting up the app...")&#10;    yield&#10;    print("Shutting down the app...")&#10;&#10;# Create MCP server&#10;mcp = FastMCP("Tools")&#10;mcp_app = mcp.http_app(path="/")&#10;&#10;# Combine both lifespans&#10;app = FastAPI(lifespan=combine_lifespans(app_lifespan, mcp_app.lifespan))&#10;app.mount("/mcp", mcp_app)  # MCP endpoint at /mcp</code></pre>

<p v-pre><code>combine_lifespans</code> 按顺序进入生命周期，逆序退出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>combine_lifespans</code> enters lifespans in order and exits in reverse order.</p></details>

### 性能提示

<p v-pre>1. 使用内膜传输进行测试 - Pass MCP 服务器直接发送给客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Use in-memory transport for testing - Pass MCP servers directly to clients</p></details>

<p v-pre>2. 设计目的建造 MCP 工具 -比自动转换复合API更好</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Design purpose-built MCP tools - Better than auto-converting complex APIs</p></details>

<p v-pre>3. 保持工具参数简单 - LLM 以焦点界面运行效果更好</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Keep tool parameters simple - LLMs perform better with focused interfaces</p></details>

<p v-pre>配置选项的更多细节，请参见 OpenAPI 整合指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more details on configuration options, see the OpenAPI Integration guide.</p></details>

[OpenAPI 集成](/mcp/fastmcp/integrations/openapi)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
