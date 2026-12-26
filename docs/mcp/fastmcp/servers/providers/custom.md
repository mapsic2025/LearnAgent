---
title: "自定义提供方"
editLink: false
prev: false
next: false
outline: 2
---

# 自定义提供方

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/providers/custom.mdx) · [中文站对照](https://fastmcp.cn/servers/providers/custom)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>建立来自任何数据源的源组件的提供者</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build providers that source components from any data source</p></details>

**引入版本**　3.0.0

<p v-pre>自定义提供者允许您从任何地方源代码组件 - 数据库，API，配置系统，或动态运行时逻辑。 如果可以写入 Python 代码来获取或生成一个组件，可以将其包在一个提供者中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Custom providers let you source components from anywhere - databases, APIs, configuration systems, or dynamic runtime logic. If you can write Python code to fetch or generate a component, you can wrap it in a provider.</p></details>

## 何时构建自定义

<p v-pre>内置提供者处理常见案件：装饰器( <code>LocalProvider</code> )，组成者( <code>FastMCPProvider</code> )，代理者( <code>ProxyProvider</code> ). 当组件来自其它地方时，构建自定义提供者：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The built-in providers handle common cases: decorators (<code>LocalProvider</code>), composition (<code>FastMCPProvider</code>), and proxying (<code>ProxyProvider</code>). Build a custom provider when your components come from somewhere else:</p></details>

<p v-pre>- 数据库支持的工具：管理员用户在数据库中定义工具，而您的服务器则动态地将其公开</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Database-backed tools: Admin users define tools in a database, and your server exposes them dynamically</p></details>

<p v-pre>- API支持的资源：根据要求从外部服务获取内容的资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- API-backed resources: Resources that fetch content from external services on demand</p></details>

<p v-pre>- 配置驱动组件：启动时从 YAML/JSON 配置文件装入组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Configuration-driven components: Components loaded from YAML/JSON config files at startup</p></details>

<p v-pre>-多租户系统：不同的用户根据权限看到不同的工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Multi-tenant systems: Different users see different tools based on their permissions</p></details>

<p v-pre>- 插件系统：第三方代码在运行时登记组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Plugin systems: Third-party code registers components at runtime</p></details>

## 供应商对中件

<p v-pre>提供者和中间软件都能够影响客户端所看到的组件，但它们在不同层面工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both providers and middleware can influence what components a client sees, but they work at different levels.</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

<p v-pre>提供者是源组件的对象。 很容易解释工具、资源、提示来自何方，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers are objects that source components. They make it easy to reason about where tools, resources, and prompts come from - a database, another server, an API.</p></details>

<p v-pre>中件拦截到个人请求。 适合特定请求的决定，如日志记录，限制费率，或认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware intercepts individual requests. It's well-suited for request-specific decisions like logging, rate limiting, or authentication.</p></details>

<p v-pre>*可以使用中间软件来根据请求上下文动态添加工具。 但是，拥有一个提供者源，所有可能的工具，然后使用中间软件或可见度控制来过滤每个请求都能看到的，这往往比较干净。 这种分离使得对组件是如何源头以及它们如何与其他服务器机械互动的推理更加容易。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You *could* use middleware to dynamically add tools based on request context. But it's often cleaner to have a provider source all possible tools, then use middleware or visibility controls to filter what each request can see. This separation makes it easier to reason about how components are sourced and how they interact with other server machinery.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

## 提供者接口

<p v-pre>一个提供者执行受保护的 <code>_list_*</code> 方法，返回可用的组件。 公共 <code>list_*</code> 方法处理自动变换 -您将覆盖下划线前缀的版本：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A provider implements protected <code>_list_*</code> methods that return available components. The public <code>list_*</code> methods handle transforms automatically - you override the underscore-prefixed versions:</p></details>

`python`

<pre v-pre><code>from collections.abc import Sequence&#10;from fastmcp.server.providers import Provider&#10;from fastmcp.tools import Tool&#10;from fastmcp.resources import Resource, ResourceTemplate&#10;from fastmcp.prompts import Prompt&#10;&#10;class MyProvider(Provider):&#10;    async def _list_tools(self) -&gt; Sequence[Tool]:&#10;        """Return all tools this provider offers."""&#10;        return []&#10;&#10;    async def _list_resources(self) -&gt; Sequence[Resource]:&#10;        """Return all resources this provider offers."""&#10;        return []&#10;&#10;    async def _list_resource_templates(self) -&gt; Sequence[ResourceTemplate]:&#10;        """Return all resource templates this provider offers."""&#10;        return []&#10;&#10;    async def _list_prompts(self) -&gt; Sequence[Prompt]:&#10;        """Return all prompts this provider offers."""&#10;        return []</code></pre>

<p v-pre>您只需要执行您提供的组件类型的方法。 基类默认返回空序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You only need to implement the methods for component types you provide. The base class returns empty sequences by default.</p></details>

<p v-pre><code>_get_*</code> 方法 ( <code>_get_tool</code> , <code>_get_resource</code> , <code>_get_resource_template</code> , <code>_get_prompt</code> )有默认执行，通过列表结果搜索并返回最高匹配版本。 只有在您能够比更新完整列表更高效地获取单个组件时，才能覆盖它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>_get_*</code> methods (<code>_get_tool</code>, <code>_get_resource</code>, <code>_get_resource_template</code>, <code>_get_prompt</code>) have default implementations that search through the list results and return the highest matching version. Override them only if you can fetch individual components more efficiently than iterating the full list.</p></details>

## 供应商返回

<p v-pre>提供者返回已准备好使用的组件对象。 当客户端调用工具时， FastMCP 调用工具的功能——你的提供者并不参与执行。 这意味着 <code>Tool</code> , <code>Resource</code> ，或 <code>Prompt</code> 你返回必须实际工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers return component objects that are ready to use. When a client calls a tool, FastMCP invokes the tool's function - your provider isn't involved in execution. This means the <code>Tool</code>, <code>Resource</code>, or <code>Prompt</code> you return must actually work.</p></details>

<p v-pre>创建组件的最简单方式是来自函数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The easiest way to create components is from functions:</p></details>

`python`

<pre v-pre><code>from fastmcp.tools import Tool&#10;&#10;def add(a: int, b: int) -&gt; int:&#10;    """Add two numbers."""&#10;    return a + b&#10;&#10;tool = Tool.from_function(add)</code></pre>

<p v-pre>该函数的类型提示成为输入的图案，docstring成为描述。 您可以覆盖这些：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The function's type hints become the input schema, and the docstring becomes the description. You can override these:</p></details>

`python`

<pre v-pre><code>tool = Tool.from_function(&#10;    add,&#10;    name="calculator_add",&#10;    description="Add two integers together"&#10;)</code></pre>

<p v-pre>类似 <code>from_function</code> 方法存在于 <code>Resource</code> 和 <code>Prompt</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Similar <code>from_function</code> methods exist for <code>Resource</code> and <code>Prompt</code>.</p></details>

## 注册供应商

<p v-pre>创建服务器时添加提供者。 这些例子使用 <code>MyProvider</code> 从上面：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add providers when creating the server. These examples use <code>MyProvider</code> from above:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer", providers=[MyProvider()])</code></pre>

<p v-pre>或者在创造之后添加：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or add them after creation:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_provider(MyProvider())</code></pre>

### 包扎扩展

**引入版本**　4.1.0

<p v-pre>如果组件依赖于一个 MCP 扩展，则将其与提供者捆绑通过 <code>required_extensions()</code> . 然后在接收服务器上添加提供者，包括当提供者通过聚合服务器或挂载服务器组成时，注册其协议支持。 扩展指南涵盖选择入选旗和调用者如何配置捆绑的扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your components depend on an MCP extension, bundle it with the provider through <code>required_extensions()</code>. Adding the provider then registers its protocol support on the receiving server, including when the provider is composed through aggregates or mounted servers. The extensions guide covers the opt-in flag and how callers configure bundled extensions.</p></details>

[服务器扩展](/mcp/fastmcp/servers/extensions)

## 简单提供者

<p v-pre>这里有一个最小的提供者，它服务工具从字典：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here's a minimal provider that serves tools from a dictionary:</p></details>

`python`

<pre v-pre><code>from collections.abc import Callable, Sequence&#10;from fastmcp import FastMCP&#10;from fastmcp.server.providers import Provider&#10;from fastmcp.tools import Tool&#10;&#10;class DictProvider(Provider):&#10;    def __init__(self, tools: dict[str, Callable]):&#10;        super().__init__()&#10;        self._tools = [&#10;            Tool.from_function(fn, name=name)&#10;            for name, fn in tools.items()&#10;        ]&#10;&#10;    async def _list_tools(self) -&gt; Sequence[Tool]:&#10;        return self._tools</code></pre>

<p v-pre>像这样用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use it like this:</p></details>

`python`

<pre v-pre><code>def add(a: int, b: int) -&gt; int:&#10;    """Add two numbers."""&#10;    return a + b&#10;&#10;def multiply(a: int, b: int) -&gt; int:&#10;    """Multiply two numbers."""&#10;    return a * b&#10;&#10;mcp = FastMCP("Calculator", providers=[&#10;    DictProvider({"add": add, "multiply": multiply})&#10;])</code></pre>

## 生命周期管理

<p v-pre>供应商在服务器启动时往往需要建立连接，在服务器停止时需要清理。 超越 <code>lifespan</code> 法。 在此草图中， <code>connect_database</code> 和 <code>_make_tool</code> 代表您的数据库驱动程序以及您的行对 <code>Tool</code> 转换：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers often need to set up connections when the server starts and clean them up when it stops. Override the <code>lifespan</code> method. In this sketch, <code>connect_database</code> and <code>_make_tool</code> stand in for your database driver and your row-to-<code>Tool</code> conversion:</p></details>

`python`

<pre v-pre><code>from contextlib import asynccontextmanager&#10;from collections.abc import AsyncIterator, Sequence&#10;&#10;from fastmcp.server.providers import Provider&#10;from fastmcp.tools import Tool&#10;&#10;class DatabaseProvider(Provider):&#10;    def __init__(self, db_url: str):&#10;        super().__init__()&#10;        self.db_url = db_url&#10;        self.db = None&#10;&#10;    @asynccontextmanager&#10;    async def lifespan(self) -&gt; AsyncIterator[None]:&#10;        self.db = await connect_database(self.db_url)&#10;        try:&#10;            yield&#10;        finally:&#10;            await self.db.close()&#10;&#10;    async def _list_tools(self) -&gt; Sequence[Tool]:&#10;        rows = await self.db.fetch("SELECT * FROM tools")&#10;        return [self._make_tool(row) for row in rows]</code></pre>

<p v-pre>FastMCP 在服务器启动和关闭期间，会拨打你的供应商的 <code>lifespan</code> . 服务器运行时，您的方法可以使用此连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP calls your provider's <code>lifespan</code> during server startup and shutdown. The connection is available to your methods while the server runs.</p></details>

## 完整示例：API 备份资源

<p v-pre>这里有一个完整的提供者，从外部的 REST API 获取资源：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here's a complete provider that fetches resources from an external REST API:</p></details>

`python`

<pre v-pre><code>from contextlib import asynccontextmanager&#10;from collections.abc import AsyncIterator, Sequence&#10;from fastmcp.server.providers import Provider&#10;from fastmcp.resources import Resource&#10;import httpx2&#10;&#10;class ApiResourceProvider(Provider):&#10;    """Provides resources backed by an external API."""&#10;&#10;    def __init__(self, base_url: str, api_key: str):&#10;        super().__init__()&#10;        self.base_url = base_url&#10;        self.api_key = api_key&#10;        self.client = None&#10;&#10;    @asynccontextmanager&#10;    async def lifespan(self) -&gt; AsyncIterator[None]:&#10;        self.client = httpx2.AsyncClient(&#10;            base_url=self.base_url,&#10;            headers={"Authorization": f"Bearer {self.api_key}"}&#10;        )&#10;        try:&#10;            yield&#10;        finally:&#10;            await self.client.aclose()&#10;&#10;    async def _list_resources(self) -&gt; Sequence[Resource]:&#10;        response = await self.client.get("/resources")&#10;        response.raise_for_status()&#10;        return [&#10;            self._make_resource(item)&#10;            for item in response.json()["items"]&#10;        ]&#10;&#10;    def _make_resource(self, data: dict) -&gt; Resource:&#10;        resource_id = data["id"]&#10;&#10;        async def read_content() -&gt; str:&#10;            response = await self.client.get(&#10;                f"/resources/{resource_id}/content"&#10;            )&#10;            return response.text&#10;&#10;        return Resource.from_function(&#10;            read_content,&#10;            uri=f"api://resources/{resource_id}",&#10;            name=data["name"],&#10;            description=data.get("description", ""),&#10;            mime_type=data.get("mime_type", "text/plain")&#10;        )</code></pre>

<p v-pre>登记它像其他提供者：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register it like any other provider:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("API Resources", providers=[&#10;    ApiResourceProvider("https://api.example.com", "my-api-key")&#10;])</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
