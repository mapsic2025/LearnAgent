---
title: "fastmcp.server.mixins.lifespan"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.mixins.lifespan

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-mixins-lifespan.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-mixins-lifespan)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>lifespan基础设施用于 FastMCP Server.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lifespan infrastructure for FastMCP Server.</p></details>

## 类

### `LifespanMixin`

<p v-pre>Mixin为 FastMCP 提供生命周期基础设施。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin providing lifespan infrastructure for FastMCP.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `docket`

`python`

<pre v-pre><code>docket(self: FastMCP) -&gt; Docket | None</code></pre>

<p v-pre>Docket 该服务器拥有的实例，如果任务扩展为活动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Docket instance owned by this server, if the tasks extension is active.</p></details>

<p v-pre>返回 Docket 任务扩展初始化为运行时树的根，或当任务后端没有运行时无。 挂载的子服务通过 <code>_current_docket</code> 上下文变量继承并共享根服务的 Docket，没有独立实例。即便子任务在根服务的 Docket 上运行，访问子服务的 <code>.docket</code> 也会返回 None。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns the Docket that the tasks extension initialized as the root of a runtime tree, or None when no task backend is running. Mounted children do not own their own Docket — they share the root's via <code>_current_docket</code> ContextVar inheritance — so accessing <code>.docket</code> on a mounted child returns None even while its tasks run on the root's Docket.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
