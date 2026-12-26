---
title: "fastmcp.utilities.lifespan"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.lifespan

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-lifespan.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-lifespan)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>组合合成上下文管理器生命周期的生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lifespan utilities for combining async context manager lifespans.</p></details>

## 函数

### `combine_lifespans`

`python`

<pre v-pre><code>combine_lifespans(*lifespans: Callable[[AppT], AbstractAsyncContextManager[Mapping[str, Any] | None]]) -&gt; Callable[[AppT], AbstractAsyncContextManager[dict[str, Any]]]</code></pre>

<p v-pre>将多个生命周期期合并为一个生命周期期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Combine multiple lifespans into a single lifespan.</p></details>

<p v-pre>挂起时有用 FastMCP 输入 FastAPI 需要运行你的应用生命周期和 MCP 服务器的生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Useful when mounting FastMCP into FastAPI and you need to run both your app's lifespan and the MCP server's lifespan.</p></details>

<p v-pre>工作有 FastAPI -型生命周期(产无)和 FastMCP -型生命周期(产无)两种。 结果被合并;后期生命周期超过以前关于关键冲突的生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Works with both FastAPI-style lifespans (yield None) and FastMCP-style lifespans (yield dict). Results are merged; later lifespans override earlier ones on key conflicts.</p></details>

<p v-pre>生命段按顺序输入，按反序退出(LIFO).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lifespans are entered in order and exited in reverse order (LIFO).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>*lifespans</code> : Livespan 环境经理工厂合并。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>*lifespans</code>: Lifespan context manager factories to combine.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 生命周期环境管理综合工厂。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A combined lifespan context manager factory.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
