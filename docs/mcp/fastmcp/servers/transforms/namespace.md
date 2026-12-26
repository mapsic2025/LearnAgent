---
title: "命名空间转换"
editLink: false
prev: false
next: false
outline: 2
---

# 命名空间转换

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/transforms/namespace.mdx) · [中文站对照](https://fastmcp.cn/servers/transforms/namespace)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>前缀组件名称以预防冲突</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prefix component names to prevent conflicts</p></details>

**引入版本**　3.0.0

<p v-pre><code>Namespace</code> 变换前缀所有组件名称，在编组多个服务器时可防止冲突。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Namespace</code> transform prefixes all component names, preventing conflicts when composing multiple servers.</p></details>

<p v-pre>工具和提示接收到一个下划线分隔的前缀。 资源与模板配有 <code>scheme://</code> URI获得路径区块前缀。 無 <code>://</code> URIs，如 <code>urn:example:config</code> ，在上市和阅读上均保持不变。 它们可以碰撞到命名空间;平等的标识符遵循正常的提供者解析命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools and prompts receive an underscore-separated prefix. Resources and templates with <code>scheme://</code> URIs receive a path-segment prefix. URIs without <code>://</code>, such as <code>urn:example:config</code>, remain unchanged for both listing and reading. They can collide across namespaces; equal identifiers follow the normal provider resolution order.</p></details>

[组合服务器](/mcp/fastmcp/servers/composition)

<table v-pre><tbody><tr><th>构成部分</th><th>原样</th><th>与 <code>Namespace("api")</code> (中文(简体) ).</th></tr><tr><td>工具</td><td><code>my_tool</code></td><td><code>api_my_tool</code></td></tr><tr><td>提示模板</td><td><code>my_prompt</code></td><td><code>api_my_prompt</code></td></tr><tr><td>资源</td><td><code>data://info</code></td><td><code>data://api/info</code></td></tr><tr><td>模板</td><td><code>data://&#123;id&#125;</code></td><td><code>data://api/&#123;id&#125;</code></td></tr></tbody></table>

<p v-pre>资源链接，一个命名空间工具或提示返回获得相同的URI前缀，所以客户端可以通过返回它的服务器读取返回的链接。 安装在服务器上的工具或提示 <code>namespace="api"</code> 返回一个 <code>ResourceLink</code> 改为 <code>data://info</code> 连接客户端 <code>data://api/info</code> . 每个 <code>scheme://</code> 链接都以这种方式重写，包括服务器不服务的URL，因此一个命名空间工具的或proo的链接到 <code>https://example.com/x</code> 变为 <code>https://api/example.com/x</code> . 如果外部 URL 无法不修改到客户端，则返回该外部 URL作为文本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource links that a namespaced tool or prompt returns get the same URI prefix, so a client can read a returned link through the server that returned it. A tool or prompt on a server mounted with <code>namespace="api"</code> that returns a <code>ResourceLink</code> to <code>data://info</code> reaches the client as a link to <code>data://api/info</code>. Every <code>scheme://</code> link is rewritten this way, including URLs the server doesn't serve, so a namespaced tool's or prompt's link to <code>https://example.com/x</code> becomes <code>https://api/example.com/x</code>. Return an external URL as text if it must reach the client unchanged.</p></details>

<p v-pre>最常见的用途是通过 <code>mount()</code> 方法的 <code>namespace</code> 参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The most common use is through the <code>mount()</code> method's <code>namespace</code> parameter.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;weather = FastMCP("Weather")&#10;calendar = FastMCP("Calendar")&#10;&#10;@weather.tool&#10;def get_data() -&gt; str:&#10;    return "Weather data"&#10;&#10;@calendar.tool&#10;def get_data() -&gt; str:&#10;    return "Calendar data"&#10;&#10;# Without namespacing, these would conflict&#10;main = FastMCP("Main")&#10;main.mount(weather, namespace="weather")&#10;main.mount(calendar, namespace="calendar")&#10;&#10;# Clients see: weather_get_data, calendar_get_data</code></pre>

<p v-pre>也可以直接使用 <code>Namespace</code> 变换应用命名间隔。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also apply namespacing directly using the <code>Namespace</code> transform.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms import Namespace&#10;&#10;mcp = FastMCP("Server")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;# Namespace all components&#10;mcp.add_transform(Namespace("api"))&#10;&#10;# Tool is now: api_greet</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
