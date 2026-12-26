import{_ as a,o as t,c as s,a2 as n}from"./chunks/framework.B3-UceDD.js";const f=JSON.parse('{"title":"生命周期","description":"","frontmatter":{"title":"生命周期","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/lifespan.md","filePath":"mcp/fastmcp/servers/lifespan.md"}'),o={name:"mcp/fastmcp/servers/lifespan.md"};function p(r,e,i,c,l,m){return t(),s("div",null,[...e[0]||(e[0]=[n(`<h1 id="生命周期" tabindex="-1">生命周期 <a class="header-anchor" href="#生命周期" aria-label="Permalink to &quot;生命周期&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/lifespan.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/lifespan" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>服务器级别设置和拆卸，并带有可堆肥生命周期</p><details class="mcp-en"><summary>英文对照</summary><p>Server-level setup and teardown with composable lifespans</p></details><p><strong>引入版本</strong>　3.0.0</p><p>生命号允许您在服务器启动时运行代码一次，并在服务器停止时清理。 与每场会务处理员不同的是，无论有多少客户连接，生命周期都精确运行一次。</p><details class="mcp-en"><summary>英文对照</summary><p>Lifespans let you run code once when the server starts and clean up when it stops. Unlike per-session handlers, lifespans run exactly once regardless of how many clients connect.</p></details><h2 id="基本用法" tabindex="-1">基本用法 <a class="header-anchor" href="#基本用法" aria-label="Permalink to &quot;基本用法&quot;">​</a></h2><p>使用 <code>@lifespan</code> 装饰器定义生命周期：</p><details class="mcp-en"><summary>英文对照</summary><p>Use the <code>@lifespan</code> decorator to define a lifespan:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.lifespan import lifespan

@lifespan
async def app_lifespan(server):
    # Setup: runs once when server starts
    print(&quot;Starting up...&quot;)
    try:
        yield {&quot;started_at&quot;: &quot;2024-01-01&quot;}
    finally:
        # Teardown: runs when server stops
        print(&quot;Shutting down...&quot;)

mcp = FastMCP(&quot;MyServer&quot;, lifespan=app_lifespan)</code></pre><p>命令你放弃的就是生命周期背景，从工具中可以访问。</p><details class="mcp-en"><summary>英文对照</summary><p>The dict you yield becomes the lifespan context, accessible from tools.</p></details><p><strong>说明</strong></p><p>总是使用 <code>try/finally</code> 来进行清理代码，以确保即使服务器被取消，它也能运行。</p><details class="mcp-en"><summary>英文对照</summary><p>Always use <code>try/finally</code> for cleanup code to ensure it runs even if the server is cancelled.</p></details><h2 id="访问-lifespan背景" tabindex="-1">访问 Lifespan背景 <a class="header-anchor" href="#访问-lifespan背景" aria-label="Permalink to &quot;访问 Lifespan背景&quot;">​</a></h2><p>通过工具访问生命周期背景 <code>ctx.lifespan_context</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Access the lifespan context in tools via <code>ctx.lifespan_context</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP, Context
from fastmcp.server.lifespan import lifespan

@lifespan
async def app_lifespan(server):
    # Initialize shared state
    data = {&quot;users&quot;: [&quot;alice&quot;, &quot;bob&quot;]}
    yield {&quot;data&quot;: data}

mcp = FastMCP(&quot;MyServer&quot;, lifespan=app_lifespan)

@mcp.tool
def list_users(ctx: Context) -&gt; list[str]:
    data = ctx.lifespan_context[&quot;data&quot;]
    return data[&quot;users&quot;]</code></pre><h2 id="编织生命周期" tabindex="-1">编织生命周期 <a class="header-anchor" href="#编织生命周期" aria-label="Permalink to &quot;编织生命周期&quot;">​</a></h2><p>与 <code>|</code> 操作员组成多个生命周期：</p><details class="mcp-en"><summary>英文对照</summary><p>Compose multiple lifespans with the <code>|</code> operator:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.lifespan import lifespan

@lifespan
async def config_lifespan(server):
    config = {&quot;debug&quot;: True, &quot;version&quot;: &quot;1.0&quot;}
    yield {&quot;config&quot;: config}

@lifespan
async def data_lifespan(server):
    data = {&quot;items&quot;: []}
    yield {&quot;data&quot;: data}

# Compose with |
mcp = FastMCP(&quot;MyServer&quot;, lifespan=config_lifespan | data_lifespan)</code></pre><p>由生命周期构成的生命周期：</p><details class="mcp-en"><summary>英文对照</summary><p>Composed lifespans:</p></details><p>-按顺序输入(左到右)</p><details class="mcp-en"><summary>英文对照</summary><p>- Enter in order (left to right)</p></details><p>- 逆序退出(右至左)</p><details class="mcp-en"><summary>英文对照</summary><p>- Exit in reverse order (right to left)</p></details><p>- 合并上下文(后值将冲突上下文覆盖)</p><details class="mcp-en"><summary>英文对照</summary><p>- Merge their context dicts (later values overwrite earlier on conflict)</p></details><h2 id="向后兼容性" tabindex="-1">向后兼容性 <a class="header-anchor" href="#向后兼容性" aria-label="Permalink to &quot;向后兼容性&quot;">​</a></h2><p>现有 <code>@asynccontextmanager</code> 生命周期在直接传递到 FastMCP 时仍然有效：</p><details class="mcp-en"><summary>英文对照</summary><p>Existing <code>@asynccontextmanager</code> lifespans still work when passed directly to FastMCP:</p></details><p><code>python</code></p><pre><code>from contextlib import asynccontextmanager
from fastmcp import FastMCP

@asynccontextmanager
async def legacy_lifespan(server):
    yield {&quot;key&quot;: &quot;value&quot;}

mcp = FastMCP(&quot;MyServer&quot;, lifespan=legacy_lifespan)</code></pre><p>要将一个 <code>@asynccontextmanager</code> 函数与 <code>@lifespan</code> 函数组成，请用 <code>ContextManagerLifespan</code> 来包扎：</p><details class="mcp-en"><summary>英文对照</summary><p>To compose an <code>@asynccontextmanager</code> function with <code>@lifespan</code> functions, wrap it with <code>ContextManagerLifespan</code>:</p></details><p><code>python</code></p><pre><code>from contextlib import asynccontextmanager
from fastmcp.server.lifespan import lifespan, ContextManagerLifespan

@asynccontextmanager
async def legacy_lifespan(server):
    yield {&quot;legacy&quot;: True}

@lifespan
async def new_lifespan(server):
    yield {&quot;new&quot;: True}

# Wrap the legacy lifespan explicitly for composition
combined = ContextManagerLifespan(legacy_lifespan) | new_lifespan</code></pre><h2 id="与-fastapi-中文-简体" tabindex="-1">与 FastAPI (中文(简体) ). <a class="header-anchor" href="#与-fastapi-中文-简体" aria-label="Permalink to &quot;与 FastAPI (中文(简体) ).&quot;">​</a></h2><p>当将 FastMCP 安装到 FastAPI 时，使用 <code>combine_lifespans</code> 运行您的应用生命周期和 MCP 服务器的生命周期：</p><details class="mcp-en"><summary>英文对照</summary><p>When mounting FastMCP into FastAPI, use <code>combine_lifespans</code> to run both your app&#39;s lifespan and the MCP server&#39;s lifespan:</p></details><p><code>python</code></p><pre><code>from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastmcp import FastMCP
from fastmcp.utilities.lifespan import combine_lifespans

@asynccontextmanager
async def app_lifespan(app):
    print(&quot;FastAPI starting...&quot;)
    yield
    print(&quot;FastAPI shutting down...&quot;)

mcp = FastMCP(&quot;Tools&quot;)
mcp_app = mcp.http_app()

app = FastAPI(lifespan=combine_lifespans(app_lifespan, mcp_app.lifespan))
app.mount(&quot;/mcp&quot;, mcp_app)</code></pre><p>详见 FastAPI 整合指南。</p><details class="mcp-en"><summary>英文对照</summary><p>See the FastAPI integration guide for full details.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/fastapi.html">FastAPI 集成</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,55)])])}const u=a(o,[["render",p]]);export{f as __pageData,u as default};
