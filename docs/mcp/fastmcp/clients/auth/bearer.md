---
title: "Bearer 令牌认证"
editLink: false
prev: false
next: false
outline: 2
---

# Bearer 令牌认证

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/auth/bearer.mdx) · [中文站对照](https://fastmcp.cn/clients/auth/bearer)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>以熊鼠符认证您的客户端 FastMCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authenticate your FastMCP client with a Bearer token.</p></details>

**引入版本**　2.6.0

**提示**

<p v-pre>熊勒托肯认证仅与基于HTTP的传输相关。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Bearer Token authentication is only relevant for HTTP-based transports.</p></details>

<p v-pre>您可以配置您的客户端 FastMCP 通过提供有效的访问符来使用无记名认证。 这最适合服务账户，长寿API密钥，CI/CD，认证单独管理的应用程序，或者其他非交互认证方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can configure your FastMCP client to use bearer authentication by supplying a valid access token. This is most appropriate for service accounts, long-lived API keys, CI/CD, applications where authentication is managed separately, or other non-interactive authentication methods.</p></details>

<p v-pre>无记名证允许任何人使用。 它经常是JSON Web Token(JWT)，但它可以是服务器接受的任何不透明字符串。 客户端在HTTP请求的 <code>Authorization</code> 标题中发送，使用 <code>Bearer</code> 方案：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A bearer token grants access to whoever presents it. It is often a JSON Web Token (JWT), but it can be any opaque string the server accepts. The client sends it in the <code>Authorization</code> header of each HTTP request, using the <code>Bearer</code> scheme:</p></details>

`http`

<pre v-pre><code>Authorization: Bearer &lt;token&gt;</code></pre>

## 客户端使用

<p v-pre>最直接使用先前存在的Bearer符号的方法是将其作为串向 <code>fastmcp.Client</code> 或传输实例的 <code>auth</code> 参数提供。 FastMCP 将自动为 <code>Authorization</code> 头和无记名方案正确格式化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The most straightforward way to use a pre-existing Bearer token is to provide it as a string to the <code>auth</code> parameter of the <code>fastmcp.Client</code> or transport instance. FastMCP will automatically format it correctly for the <code>Authorization</code> header and bearer scheme.</p></details>

**提示**

<p v-pre>如果您使用字符串符号，则不包含 <code>Bearer</code> 前缀。 FastMCP 会给你加。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you're using a string token, do not include the <code>Bearer</code> prefix. FastMCP will add it for you.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;async with Client(&#10;    "https://your-server.fastmcp.app/mcp", &#10;    auth="&lt;your-token&gt;",&#10;) as client:&#10;    await client.list_tools()</code></pre>

<p v-pre>您也可以向传输实例提供熊鼠标志，例如 <code>StreamableHttpTransport</code> 或 <code>SSETransport</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also supply a Bearer token to a transport instance, such as <code>StreamableHttpTransport</code> or <code>SSETransport</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.transports import StreamableHttpTransport&#10;&#10;transport = StreamableHttpTransport(&#10;    "https://your-server.fastmcp.app/mcp", &#10;    auth="&lt;your-token&gt;",&#10;)&#10;&#10;async with Client(transport) as client:&#10;    await client.list_tools()</code></pre>

## `BearerAuth` 帮助者

<p v-pre>如果你更喜欢更明确，而不要依赖 FastMCP 来转换你的字符串符，你可以自己使用 <code>BearerAuth</code> 类，该类执行 <code>httpx2.Auth</code> 接口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you prefer to be more explicit and not rely on FastMCP to transform your string token, you can use the <code>BearerAuth</code> class yourself, which implements the <code>httpx2.Auth</code> interface.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import BearerAuth&#10;&#10;async with Client(&#10;    "https://your-server.fastmcp.app/mcp", &#10;    auth=BearerAuth(token="&lt;your-token&gt;"),&#10;) as client:&#10;    await client.list_tools()</code></pre>

## 自定义请求头

<p v-pre>如果 MCP 服务器期望有一个自定义头或符号方案，您可以通过在您的传输上设置，手动设置客户端的 <code>headers</code> ，而不是使用 <code>auth</code> 参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the MCP server expects a custom header or token scheme, you can manually set the client's <code>headers</code> instead of using the <code>auth</code> parameter by setting them on your transport:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.transports import StreamableHttpTransport&#10;&#10;async with Client(&#10;    transport=StreamableHttpTransport(&#10;        "https://your-server.fastmcp.app/mcp", &#10;        headers={"X-API-Key": "&lt;your-token&gt;"},&#10;    ),&#10;) as client:&#10;    await client.list_tools()</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
