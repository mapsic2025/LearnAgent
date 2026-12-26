---
title: "fastmcp.server.providers.openapi.provider"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.openapi.provider

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-openapi-provider.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-openapi-provider)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OpenAPIProvider用于创建 MCP 组件，来自 OpenAPI 规范。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OpenAPIProvider for creating MCP components from OpenAPI specifications.</p></details>

## 类

### `OpenAPIProvider`

<p v-pre>从 OpenAPI 规范创建 MCP 组件的提供方。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider that creates MCP components from an OpenAPI specification.</p></details>

<p v-pre>组件在初始化过程中通过解析 OpenAPI spec来热心地创建。 每个组件都会让HTTP调用到描述的API端点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Components are created eagerly during initialization by parsing the OpenAPI spec. Each component makes HTTP calls to the described API endpoints.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `lifespan`

`python`

<pre v-pre><code>lifespan(self) -&gt; AsyncGenerator[None, None]</code></pre>

<p v-pre>管理自动创建的 httpx 客户端的生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Manage the lifecycle of the auto-created httpx client.</p></details>

<p v-pre>关闭的 httpx 客户端无法重新打开，因此在第一个用户端获得新的默认客户端后，每一个生命周期期都会重新打开。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A closed httpx client cannot be reopened, so each lifespan after the first gets a fresh default client.</p></details>

#### `get_tasks`

`python`

<pre v-pre><code>get_tasks(self) -&gt; Sequence[FastMCPComponent]</code></pre>

<p v-pre>返回空列表 - OpenAPI 组件不支持任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return empty list - OpenAPI components don't support tasks.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
