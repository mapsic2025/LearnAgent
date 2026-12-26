---
title: "fastmcp.server.providers.prefab_synthesis"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.prefab_synthesis

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-prefab_synthesis.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-prefab_synthesis)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>由有效配置共享的 Prefab 渲染器资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On-demand Prefab renderer resources shared by effective configuration.</p></details>

<p v-pre>工具带有占位符 UI 资源 URI. 列表将其重写为从Prefab版本，交付模式，以及有效资源元数据衍生出来的稳定的渲染器URI. 匹配工具共享资源;不同的CSP，权限，域，和边框偏好保持区别。 HTML 只在读取时加载。 遗留的每个工具的URI仍然可以读取，独立于后端工具身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools carry a placeholder UI resource URI. Listings rewrite it to a stable renderer URI derived from the Prefab version, delivery mode, and effective resource metadata. Matching tools share a resource; different CSP, permissions, domains, and border preferences stay distinct. HTML is loaded only on read. Legacy per-tool URIs remain readable independently of backend tool identity.</p></details>

## 函数

### `synthesize_prefab_resources`

`python`

<pre v-pre><code>synthesize_prefab_resources(server: FastMCP) -&gt; list[Resource]</code></pre>

<p v-pre>返回每个有效渲染器配置的懒惰资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return one lazy resource per effective renderer configuration.</p></details>

### `synthesize_prefab_resource_by_uri`

`python`

<pre v-pre><code>synthesize_prefab_resource_by_uri(server: FastMCP, uri: str) -&gt; Resource | None</code></pre>

<p v-pre>拦截一款Prefab渲染器URI，并按需合成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Intercept a Prefab renderer URI and synthesize on demand.</p></details>

### `rewrite_tool_meta_for_wire`

`python`

<pre v-pre><code>rewrite_tool_meta_for_wire(tool: Tool) -&gt; Tool</code></pre>

<p v-pre>与共享的 URI 和仅资源字段一起返回副本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return a copy with the shared URI and resource-only fields stripped.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
