---
title: "fastmcp.decorators"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.decorators

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-decorators.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-decorators)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>共享装饰设施 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Shared decorator utilities for FastMCP.</p></details>

## 函数

### `resolve_task_config`

`python`

<pre v-pre><code>resolve_task_config(task: bool | TaskConfig | None) -&gt; bool | TaskConfig</code></pre>

<p v-pre>解析任务配置，默认为无到虚空。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve task config, defaulting None to False.</p></details>

### `get_fastmcp_meta`

`python`

<pre v-pre><code>get_fastmcp_meta(fn: Any) -&gt; Any | None</code></pre>

<p v-pre>提取 FastMCP 从函数中提取元数据，处理绑定方法和包件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract FastMCP metadata from a function, handling bound methods and wrappers.</p></details>

## 类

### `HasFastMCPMeta`

<p v-pre>配有 FastMCP 元数据的调用器协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for callables decorated with FastMCP metadata.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
