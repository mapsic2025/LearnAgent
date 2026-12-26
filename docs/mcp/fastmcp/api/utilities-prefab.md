---
title: "fastmcp.utilities.prefab"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.prefab

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-prefab.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-prefab)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>懒惰助攻 FastMCP 可选的Prefab UI集成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lazy helpers for FastMCP's optional Prefab UI integration.</p></details>

## 函数

### `prefab_available`

`python`

<pre v-pre><code>prefab_available() -&gt; bool</code></pre>

<p v-pre>返回是否安装了 Prefab UI而不导入它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return whether Prefab UI is installed without importing it.</p></details>

### `is_prefab_type`

`python`

<pre v-pre><code>is_prefab_type(candidate: Any) -&gt; bool</code></pre>

<p v-pre>返回类型是Prefab app还是组件类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return whether a type is a Prefab app or component type.</p></details>

### `is_prefab_app`

`python`

<pre v-pre><code>is_prefab_app(value: Any) -&gt; bool</code></pre>

<p v-pre>返回一个值是否是一个 Prefab 应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return whether a value is a Prefab app.</p></details>

### `is_prefab_component`

`python`

<pre v-pre><code>is_prefab_component(value: Any) -&gt; bool</code></pre>

<p v-pre>返回一个值是否为 Prefab 组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return whether a value is a Prefab component.</p></details>

### `prefab_app_from_component`

`python`

<pre v-pre><code>prefab_app_from_component(component: Any) -&gt; Any</code></pre>

<p v-pre>将 Prefab 组件包在一个 Prefab app 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap a Prefab component in a Prefab app.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
