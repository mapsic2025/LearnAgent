---
title: "客户端根目录"
editLink: false
prev: false
next: false
outline: 2
---

# 客户端根目录

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/roots.mdx) · [中文站对照](https://fastmcp.cn/clients/roots)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>告诉服务器您的客户端可以到达的本地路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tell servers which local paths your client can reach.</p></details>

**引入版本**　2.0.0

<p v-pre>当您需要告诉服务器客户端可访问的本地资源时使用此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when you need to tell servers what local resources the client has access to.</p></details>

<p v-pre>根是您客户端愿意公开的路径——项目目录，工作空间，文档存储。 服务器读取它们以扩展工作范围，所以一个搜索文件的工具搜索它指向的地方，一个没有根的服务器必须要求用户寻找路径。 根描述客户端可以到达的地方;服务器将它们作为工作边界。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A root is a path your client is willing to expose — a project directory, a workspace, a document store. Servers read them to scope their work, so a tool that searches files searches where you pointed it, and a server that gets no roots has to ask the user for paths instead. Roots describe where the client can reach; the server takes them as its working boundary.</p></details>

<p v-pre>注册一次与 <code>roots=</code> ，客户端回答不论服务器问。 握手时代服务器推A <code>roots/list</code> 要求缩短公开会话，并在中途宣读答复;现代( <code>2026-07-28</code> )服务器没有这样的通道，所以它返回一个根请求，并且 <code>fastmcp.Client</code> 同一登记结果予以履行，并重新发出附有答复的调用。 默认 <code>mode="auto"</code> 谈判服务器所讲的时代，所以下面的例子在其中任何一个都起作用——参见协议谈判如何作出选择，以及服务器如何发行现代形式的守护模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register them once with <code>roots=</code>, and the client answers however the server asks. A handshake-era server pushes a <code>roots/list</code> request down the open session and reads the reply mid-call; a modern (<code>2026-07-28</code>) server has no such channel, so it returns a roots request and <code>fastmcp.Client</code> fulfils it from the same registration and re-issues the call with the answer attached. The default <code>mode="auto"</code> negotiates whichever era the server speaks, so the examples below work on either — see protocol negotiation for how that choice is made, and the guard pattern for how a server issues the modern form.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client) · [向用户征询输入](/mcp/fastmcp/servers/elicitation)

## 静态根

<p v-pre>当前面的道路被人们知道时，把它们当作一个列表。 客户端持有它们作为连接的生命，每次服务器问起就手拿回相同的设定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the paths are known up front, pass them as a list. The client holds them for the life of the connection and hands back the same set every time a server asks.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    roots=["file:///path/to/root1", "file:///path/to/root2"]&#10;)</code></pre>

## 动态根

<p v-pre>当根根依赖于客户端在运行时学到的东西时，如用户打开的工作空间，则通过回调。 它运行在服务器在任一路径上询问的瞬间，并接收请求上下文，这样你就可以看到它正在回答的哪个请求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass a callback instead when the roots depend on something the client learns at runtime, such as the workspace the user has open. It runs at the moment a server asks, on either route, and receives the request context so you can see which request it is answering:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.roots import RequestContext&#10;&#10;async def roots_callback(context: RequestContext) -&gt; list[str]:&#10;    print(f"Server requested roots (Request ID: {context.request_id})")&#10;    return ["file:///path/to/root1", "file:///path/to/root2"]&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    roots=roots_callback&#10;)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
