---
title: "fastmcp.server.lifespan"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.lifespan

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-lifespan.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-lifespan)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 服务器的可编译生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Composable lifespans for FastMCP servers.</p></details>

<p v-pre>这个模块提供了 <code>@lifespan</code> 的装饰，用于创建可混编服务器生命周期，可以使用 <code>|</code> 操作符进行组合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a <code>@lifespan</code> decorator for creating composable server lifespans that can be combined using the <code>|</code> operator.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.lifespan import lifespan&#10;&#10;@lifespan&#10;async def db_lifespan(server):&#10;    conn = await connect_db()&#10;    yield {"db": conn}&#10;    await conn.close()&#10;&#10;@lifespan&#10;async def cache_lifespan(server):&#10;    cache = await connect_cache()&#10;    yield {"cache": cache}&#10;    await cache.close()&#10;&#10;mcp = FastMCP("server", lifespan=db_lifespan | cache_lifespan)</code></pre>

<p v-pre>以现有的 <code>@asynccontextmanager</code> 生命周期来组成，明确包装：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To compose with existing <code>@asynccontextmanager</code> lifespans, wrap them explicitly:</p></details>

`python`

<pre v-pre><code>from contextlib import asynccontextmanager&#10;from fastmcp.server.lifespan import lifespan, ContextManagerLifespan&#10;&#10;@asynccontextmanager&#10;async def legacy_lifespan(server):&#10;    yield {"legacy": True}&#10;&#10;@lifespan&#10;async def new_lifespan(server):&#10;    yield {"new": True}&#10;&#10;# Wrap the legacy lifespan explicitly&#10;combined = ContextManagerLifespan(legacy_lifespan) | new_lifespan</code></pre>

## 函数

### `lifespan`

`python`

<pre v-pre><code>lifespan(fn: LifespanFn) -&gt; Lifespan</code></pre>

<p v-pre>装饰器来创造一个可堆肥的生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorator to create a composable lifespan.</p></details>

<p v-pre>在一个Aync生成器函数上使用这个装饰器，使其与其他使用 <code>|</code> 运算符的生命周期相容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this decorator on an async generator function to make it composable with other lifespans using the <code>|</code> operator.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>fn</code> :一个ASync生成器函数，它需要一个 FastMCP 服务器，并生成一个用于生命周期上下文的dict.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fn</code>: An async generator function that takes a FastMCP server and yields a dict for the lifespan context.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 一种可调和的Lifespan包装机。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A composable Lifespan wrapper.</p></details>

## 类

### `Lifespan`

<p v-pre>混凝土生命周期包装器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Composable lifespan wrapper.</p></details>

<p v-pre>包装一个合成生成器函数，并通过 <code>|</code> 操作员实现组成。 包的函数应产生一个成为生命周期背景的一部分的指令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wraps an async generator function and enables composition via the <code>|</code> operator. The wrapped function should yield a dict that becomes part of the lifespan context.</p></details>

### `ContextManagerLifespan`

<p v-pre>已包装的上下文管理器函数的生命周期宽包。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lifespan wrapper for already-wrapped context manager functions.</p></details>

<p v-pre>用于已用@asynccontextmanager 装饰的函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this for functions already decorated with @asynccontextmanager.</p></details>

### `ComposedLifespan`

<p v-pre>两个生命周期组成在一起。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two lifespans composed together.</p></details>

<p v-pre>先输入左生命周期，然后输入右生命周期。 以反序键退出。 结果浅浅地被集合成单一的教令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enters the left lifespan first, then the right. Exits in reverse order. Results are shallow-merged into a single dict.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
