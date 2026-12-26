---
title: "生命周期"
editLink: false
prev: false
next: false
outline: 2
---

# 生命周期

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/lifespan.mdx) · [中文站对照](https://fastmcp.cn/servers/lifespan)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>服务器级别设置和拆卸，并带有可堆肥生命周期</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-level setup and teardown with composable lifespans</p></details>

**引入版本**　3.0.0

<p v-pre>生命号允许您在服务器启动时运行代码一次，并在服务器停止时清理。 与每场会务处理员不同的是，无论有多少客户连接，生命周期都精确运行一次。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lifespans let you run code once when the server starts and clean up when it stops. Unlike per-session handlers, lifespans run exactly once regardless of how many clients connect.</p></details>

## 基本用法

<p v-pre>使用 <code>@lifespan</code> 装饰器定义生命周期：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the <code>@lifespan</code> decorator to define a lifespan:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.lifespan import lifespan&#10;&#10;@lifespan&#10;async def app_lifespan(server):&#10;    # Setup: runs once when server starts&#10;    print("Starting up...")&#10;    try:&#10;        yield {"started_at": "2024-01-01"}&#10;    finally:&#10;        # Teardown: runs when server stops&#10;        print("Shutting down...")&#10;&#10;mcp = FastMCP("MyServer", lifespan=app_lifespan)</code></pre>

<p v-pre>命令你放弃的就是生命周期背景，从工具中可以访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The dict you yield becomes the lifespan context, accessible from tools.</p></details>

**说明**

<p v-pre>总是使用 <code>try/finally</code> 来进行清理代码，以确保即使服务器被取消，它也能运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Always use <code>try/finally</code> for cleanup code to ensure it runs even if the server is cancelled.</p></details>

## 访问 Lifespan背景

<p v-pre>通过工具访问生命周期背景 <code>ctx.lifespan_context</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access the lifespan context in tools via <code>ctx.lifespan_context</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;from fastmcp.server.lifespan import lifespan&#10;&#10;@lifespan&#10;async def app_lifespan(server):&#10;    # Initialize shared state&#10;    data = {"users": ["alice", "bob"]}&#10;    yield {"data": data}&#10;&#10;mcp = FastMCP("MyServer", lifespan=app_lifespan)&#10;&#10;@mcp.tool&#10;def list_users(ctx: Context) -&gt; list[str]:&#10;    data = ctx.lifespan_context["data"]&#10;    return data["users"]</code></pre>

## 编织生命周期

<p v-pre>与 <code>|</code> 操作员组成多个生命周期：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Compose multiple lifespans with the <code>|</code> operator:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.lifespan import lifespan&#10;&#10;@lifespan&#10;async def config_lifespan(server):&#10;    config = {"debug": True, "version": "1.0"}&#10;    yield {"config": config}&#10;&#10;@lifespan&#10;async def data_lifespan(server):&#10;    data = {"items": []}&#10;    yield {"data": data}&#10;&#10;# Compose with |&#10;mcp = FastMCP("MyServer", lifespan=config_lifespan | data_lifespan)</code></pre>

<p v-pre>由生命周期构成的生命周期：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Composed lifespans:</p></details>

<p v-pre>-按顺序输入(左到右)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Enter in order (left to right)</p></details>

<p v-pre>- 逆序退出(右至左)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Exit in reverse order (right to left)</p></details>

<p v-pre>- 合并上下文(后值将冲突上下文覆盖)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Merge their context dicts (later values overwrite earlier on conflict)</p></details>

## 向后兼容性

<p v-pre>现有 <code>@asynccontextmanager</code> 生命周期在直接传递到 FastMCP 时仍然有效：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Existing <code>@asynccontextmanager</code> lifespans still work when passed directly to FastMCP:</p></details>

`python`

<pre v-pre><code>from contextlib import asynccontextmanager&#10;from fastmcp import FastMCP&#10;&#10;@asynccontextmanager&#10;async def legacy_lifespan(server):&#10;    yield {"key": "value"}&#10;&#10;mcp = FastMCP("MyServer", lifespan=legacy_lifespan)</code></pre>

<p v-pre>要将一个 <code>@asynccontextmanager</code> 函数与 <code>@lifespan</code> 函数组成，请用 <code>ContextManagerLifespan</code> 来包扎：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To compose an <code>@asynccontextmanager</code> function with <code>@lifespan</code> functions, wrap it with <code>ContextManagerLifespan</code>:</p></details>

`python`

<pre v-pre><code>from contextlib import asynccontextmanager&#10;from fastmcp.server.lifespan import lifespan, ContextManagerLifespan&#10;&#10;@asynccontextmanager&#10;async def legacy_lifespan(server):&#10;    yield {"legacy": True}&#10;&#10;@lifespan&#10;async def new_lifespan(server):&#10;    yield {"new": True}&#10;&#10;# Wrap the legacy lifespan explicitly for composition&#10;combined = ContextManagerLifespan(legacy_lifespan) | new_lifespan</code></pre>

## 与 FastAPI (中文(简体) ).

<p v-pre>当将 FastMCP 安装到 FastAPI 时，使用 <code>combine_lifespans</code> 运行您的应用生命周期和 MCP 服务器的生命周期：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When mounting FastMCP into FastAPI, use <code>combine_lifespans</code> to run both your app's lifespan and the MCP server's lifespan:</p></details>

`python`

<pre v-pre><code>from contextlib import asynccontextmanager&#10;&#10;from fastapi import FastAPI&#10;from fastmcp import FastMCP&#10;from fastmcp.utilities.lifespan import combine_lifespans&#10;&#10;@asynccontextmanager&#10;async def app_lifespan(app):&#10;    print("FastAPI starting...")&#10;    yield&#10;    print("FastAPI shutting down...")&#10;&#10;mcp = FastMCP("Tools")&#10;mcp_app = mcp.http_app()&#10;&#10;app = FastAPI(lifespan=combine_lifespans(app_lifespan, mcp_app.lifespan))&#10;app.mount("/mcp", mcp_app)</code></pre>

<p v-pre>详见 FastAPI 整合指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the FastAPI integration guide for full details.</p></details>

[FastAPI 集成](/mcp/fastmcp/integrations/fastapi)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
