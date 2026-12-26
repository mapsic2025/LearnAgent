---
title: "fastmcp.client.dependencies"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.dependencies

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-dependencies.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-dependencies)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>客户端依赖性帮助者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client-side dependency helpers.</p></details>

## 函数

### `get_http_headers`

`python`

<pre v-pre><code>get_http_headers(include_all: bool = False, include: set[str] | None = None) -&gt; dict[str, str]</code></pre>

<p v-pre>在有资源可用时，从环境服务器请求中返回 HTTP 头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return HTTP headers from an ambient server request, when available.</p></details>

<p v-pre>独立的客户端软件包没有服务器请求上下文。 当完整 FastMCP 包安装完毕后，授权其执行-了解请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The standalone client package has no server request context. When the full FastMCP package is installed, delegate to its request-aware implementation.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
