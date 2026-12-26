---
title: "fastmcp.server.mixins.extensions"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.mixins.extensions

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-mixins-extensions.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-mixins-extensions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>服务器拥有的扩展注册和供应商组成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-owned extension registration and provider composition.</p></details>

## 类

### `ExtensionsMixin`

<p v-pre>管理明确和由供应商捆绑的服务器扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Manage explicit and provider-bundled server extensions.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `add_extension`

`python`

<pre v-pre><code>add_extension(self: FastMCP, extension: ServerExtension) -&gt; None</code></pre>

<p v-pre>注册服务器扩展名 ( SEP - 2133).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register a server extension (SEP-2133).</p></details>

<p v-pre>扩展有助于能力、添加剂请求方法、工具调用拦截和可选生命周期。 此实例与此服务器绑定。 明确登记取代了由供应商捆绑的延伸，其标识相同，即使供应商是先加的。 使用相同标识符的两种明确注册是错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extensions contribute capabilities, additive request methods, tool-call interception, and optional lifespans. The instance is bound to this server. Explicit registration replaces a provider-bundled extension with the same identifier, even when providers were added first. Two explicit registrations with the same identifier are an error.</p></details>

<p v-pre>服务前登记 挂载的服务器会提供选择与 <code>auto_register = True</code> 一起使用的扩展的单独实例;其他扩展必须在您运行的服务器上注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register before serving. Mounted servers contribute separate instances of extensions that opt in with <code>auto_register = True</code>; other extensions must be registered on the server you run.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
