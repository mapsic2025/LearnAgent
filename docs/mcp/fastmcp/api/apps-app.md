---
title: "fastmcp.apps.app"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.apps.app

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-apps-app.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-apps-app)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCPApp—一个代表可堆肥的提供商 MCP 应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCPApp — a Provider that represents a composable MCP application.</p></details>

<p v-pre>FastMCPAPP将入口点工具(模型称这些)与后端工具(UI通过CallTool将这些工具称为)一起绑定。 后端工具被标记为 <code>meta["fastmcp"]["app"]</code> ，因此即使变换(namespace，能见度等)已经更名或隐藏它们时，也可以通过提供者链找到它们——服务器设置了上下文 var，它告诉 <code>Provider.get_tool</code> 返回到直接寻找可应用可见工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCPApp binds entry-point tools (model calls these) together with backend tools (the UI calls these via CallTool). Backend tools are tagged with <code>meta["fastmcp"]["app"]</code> so they can be found through the provider chain even when transforms (namespace, visibility, etc.) have renamed or hidden them — the server sets a context var that tells <code>Provider.get_tool</code> to fall back to a direct lookup for app-visible tools.</p></details>

<p v-pre>用法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Usage::</p></details>

<p v-pre>从 fastmcp 导入 FastMCP , FastMCPAP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP, FastMCPApp</p></details>

<p v-pre>app = FastMCPApp ("Dashboard") 应用软件：软件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>app = FastMCPApp("Dashboard")</p></details>

<p v-pre>@app.ui() def show_dashboard() -&gt; Component: return Column(...)</p>

<p v-pre>@app.tool() def save_contact(name: str, email: str) -&gt; str: return name</p>

<p v-pre>服务器 = FastMCP (“ 格式”) 服务器。add_ professor( app)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>server = FastMCP("Platform") server.add_provider(app)</p></details>

## 类

### `FastMCPApp`

<p v-pre>代表 MCP 应用程序的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Provider that represents an MCP application.</p></details>

<p v-pre>将输入点工具( <code>@app.ui</code> )，后端工具( <code>@app.tool</code> )，以及Prefab渲染器资源组合在一起。 后端工具被标记为 <code>meta["fastmcp"]["app"]</code> ，因此 <code>Provider.get_tool</code> 即使在应用了变换时也能用原名找到它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Binds together entry-point tools (<code>@app.ui</code>), backend tools (<code>@app.tool</code>), and the Prefab renderer resource. Backend tools are tagged with <code>meta["fastmcp"]["app"]</code> so <code>Provider.get_tool</code> can find them by original name even when transforms have been applied.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `tool`

`python`

<pre v-pre><code>tool(self, name_or_fn: F) -&gt; F</code></pre>

`python`

<pre v-pre><code>tool(self, name_or_fn: str | None = None) -&gt; Callable[[F], F]</code></pre>

`python`

<pre v-pre><code>tool(self, name_or_fn: str | AnyFunction | None = None) -&gt; Any</code></pre>

<p v-pre>注册一个 UI通过 CallTool 调用的后端工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register a backend tool that the UI calls via CallTool.</p></details>

<p v-pre>后端工具默认为 <code>visibility=["app"]</code> . Pass <code>model=True</code> 也让工具暴露在模型上( <code>visibility=["app", "model"]</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Backend tools default to <code>visibility=["app"]</code>. Pass <code>model=True</code> to also expose the tool to the model (<code>visibility=["app", "model"]</code>).</p></details>

<p v-pre>匹配 <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> 的名称被保留给生成的工具地址，并在注册时加高 <code>ValueError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Names matching <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> are reserved for generated tool addresses and raise <code>ValueError</code> at registration.</p></details>

<p v-pre>支持多调用模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports multiple calling patterns::</p></details>

<p v-pre>@app.tool def save(name: str): ...</p>

<p v-pre>@app.tool() def save(name: str): ...</p>

<p v-pre>@app.tool("custom_name") def save(name: str): ...</p>

#### `ui`

`python`

<pre v-pre><code>ui(self, name_or_fn: F) -&gt; F</code></pre>

`python`

<pre v-pre><code>ui(self, name_or_fn: str | None = None) -&gt; Callable[[F], F]</code></pre>

`python`

<pre v-pre><code>ui(self, name_or_fn: str | AnyFunction | None = None) -&gt; Any</code></pre>

<p v-pre>注册一个模型所调用的UI条目点工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register a UI entry-point tool that the model calls.</p></details>

<p v-pre>入口工具默认为 <code>visibility=["model"]</code> ，并自动电线Prefab渲染器资源和CSP. 它们带有应用名标记，因此结构化内容包含 <code>_meta.fastmcp.app</code>。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Entry-point tools default to <code>visibility=["model"]</code> and auto-wire the Prefab renderer resource and CSP. They are tagged with the app name so structured content includes <code>_meta.fastmcp.app</code>.</p></details>

<p v-pre>匹配 <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> 的名称被保留给生成的工具地址，并在注册时加高 <code>ValueError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Names matching <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> are reserved for generated tool addresses and raise <code>ValueError</code> at registration.</p></details>

<p v-pre>支持多调用模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports multiple calling patterns::</p></details>

<p v-pre>@app.ui def dashboard() -&gt; Component: ...</p>

<p v-pre>@app.ui() def dashboard() -&gt; Component: ...</p>

<p v-pre>@app.ui("my_dashboard") def dashboard() -&gt; Component: ...</p>

#### `add_tool`

`python`

<pre v-pre><code>add_tool(self, tool: Tool | Callable[..., Any]) -&gt; Tool</code></pre>

<p v-pre>程序上为这个应用程序添加一个工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a tool to this app programmatically.</p></details>

<p v-pre>该工具被标记为这个应用的名称用于路由。 匹配 <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> 的名称被保留给生成的工具地址，并在注册时加高 <code>ValueError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool is tagged with this app's name for routing. Names matching <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> are reserved for generated tool addresses and raise <code>ValueError</code> at registration.</p></details>

#### `lifespan`

`python`

<pre v-pre><code>lifespan(self) -&gt; AsyncGenerator[None, None]</code></pre>

#### `run`

`python`

<pre v-pre><code>run(self, transport: Literal['stdio', 'http', 'sse', 'streamable-http'] | None = None, **kwargs: Any) -&gt; None</code></pre>

<p v-pre>创建一个临时的 FastMCP 服务器，并独立运行这个app.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a temporary FastMCP server and run this app standalone.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
