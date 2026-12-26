---
title: "fastmcp.server.providers.fastmcp_provider"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.fastmcp_provider

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-fastmcp_provider.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-fastmcp_provider)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCPProvider用于包装 FastMCP 服务器作为供应商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCPProvider for wrapping FastMCP servers as providers.</p></details>

<p v-pre>这个模块提供了 <code>FastMCPProvider</code> 类，它包装一个 FastMCP 服务器，并通过提供方接口暴露其组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides the <code>FastMCPProvider</code> class that wraps a FastMCP server and exposes its components through the Provider interface.</p></details>

<p v-pre>它还提供FastMCPProvider*组件类，将执行委托给包的服务器的中间软件，确保组件执行时中软件运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>It also provides FastMCPProvider* component classes that delegate execution to the wrapped server's middleware, ensuring middleware runs when components are executed.</p></details>

## 类

### `FastMCPProviderTool`

<p v-pre>将执行权限下放到一个包的服务器中间软件的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool that delegates execution to a wrapped server's middleware.</p></details>

<p v-pre>当被调用 <code>run()</code> 时，这个工具引用了包服务器的 <code>call_tool()</code> 方法，确保服务器的中件链被执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>run()</code> is called, this tool invokes the wrapped server's <code>call_tool()</code> method, ensuring the server's middleware chain is executed.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `wrap`

`python`

<pre v-pre><code>wrap(cls, server: Any, tool: Tool) -&gt; FastMCPProviderTool</code></pre>

<p v-pre>将执行权限下放到服务器的中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap a Tool to delegate execution to the server's middleware.</p></details>

#### `run`

`python`

<pre v-pre><code>run(self, arguments: dict[str, Any]) -&gt; ToolResult</code></pre>

<p v-pre>儿童服务器调用工具的代表( T)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Delegate to the child server's call_tool().</p></details>

<p v-pre>当工具在变形工具转发函数或其他上下文中使用时，就叫它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is called when the tool is used within a TransformedTool forwarding function or other contexts.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

### `FastMCPProviderResource`

<p v-pre>向包件服务器读取的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource that delegates reading to a wrapped server's read_resource().</p></details>

<p v-pre>当调用 <code>read()</code> 时，此资源引用了包服务器的 <code>read_resource()</code> 方法，确保服务器的中件链被执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>read()</code> is called, this resource invokes the wrapped server's <code>read_resource()</code> method, ensuring the server's middleware chain is executed.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `wrap`

`python`

<pre v-pre><code>wrap(cls, server: Any, resource: Resource) -&gt; FastMCPProviderResource</code></pre>

<p v-pre>将资源包成授权读取到服务器的中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap a Resource to delegate reading to the server's middleware.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

### `FastMCPProviderPrompt`

<p v-pre>提示代表向包件服务器渲染_ prompt ()。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompt that delegates rendering to a wrapped server's render_prompt().</p></details>

<p v-pre>当调用 <code>render()</code> 时，这个提示引用了包服务器的 <code>render_prompt()</code> 方法，确保服务器的中件链被执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>render()</code> is called, this prompt invokes the wrapped server's <code>render_prompt()</code> method, ensuring the server's middleware chain is executed.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `wrap`

`python`

<pre v-pre><code>wrap(cls, server: Any, prompt: Prompt) -&gt; FastMCPProviderPrompt</code></pre>

<p v-pre>将一个提示包到服务器的中间软件中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap a Prompt to delegate rendering to the server's middleware.</p></details>

#### `render`

`python`

<pre v-pre><code>render(self, arguments: dict[str, Any] | None = None) -&gt; PromptResult</code></pre>

<p v-pre>儿童服务器渲染代理_ prompt ()。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Delegate to the child server's render_prompt().</p></details>

<p v-pre>当在变换的上下文或其他上下文中使用提示时，就叫这个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is called when the prompt is used within a transformed context or other contexts.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

### `FastMCPProviderResourceTemplate`

<p v-pre>创建 FastMCPProvider 资源的资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource template that creates FastMCPProviderResources.</p></details>

<p v-pre>当调用 <code>create_resource()</code> 时，这个模板会创建FastMCPProviderResource，在读取时会引用包的服务器的中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>create_resource()</code> is called, this template creates a FastMCPProviderResource that will invoke the wrapped server's middleware when read.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `wrap`

`python`

<pre v-pre><code>wrap(cls, server: Any, template: ResourceTemplate) -&gt; FastMCPProviderResourceTemplate</code></pre>

<p v-pre>环绕资源模板创建 FastMCPProvider Requires。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap a ResourceTemplate to create FastMCPProviderResources.</p></details>

#### `create_resource`

`python`

<pre v-pre><code>create_resource(self, uri: str, params: dict[str, Any]) -&gt; Resource</code></pre>

<p v-pre>为给定的URI创建 FastMCPProvider 资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a FastMCPProviderResource for the given URI.</p></details>

<p v-pre><code>uri</code> 是外部/变形的URI(例如，带有命名空间前缀). 我们用 <code>_original_uri_template</code> 和 <code>params</code> 来构建嵌入式服务器所理解的内部URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>uri</code> is the external/transformed URI (e.g., with namespace prefix). We use <code>_original_uri_template</code> with <code>params</code> to construct the internal URI that the nested server understands.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

### `FastMCPProvider`

<p v-pre>包装一个 FastMCP 服务器的提供商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider that wraps a FastMCP server.</p></details>

<p v-pre>此提供者可以将一个 FastMCP 服务器安装到另一个服务器上，暴露挂载服务器的工具、资源，并通过母服务器提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider enables mounting one FastMCP server onto another, exposing the mounted server's tools, resources, and prompts through the parent server.</p></details>

<p v-pre>这个提供者返回的组件被包在FastMCPProvider*类中，这些类将执行委托给包的服务器的中件链。 这保证了组件执行时的中件运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Components returned by this provider are wrapped in FastMCPProvider* classes that delegate execution to the wrapped server's middleware chain. This ensures middleware runs when components are executed.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `required_extensions`

`python`

<pre v-pre><code>required_extensions(self) -&gt; Sequence[ServerExtension]</code></pre>

<p v-pre>公开挂载服务器的捆绑和自动注册扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expose the mounted server's bundled and auto-registerable extensions.</p></details>

#### `get_app_tool`

`python`

<pre v-pre><code>get_app_tool(self, app_name: str, tool_name: str) -&gt; Tool | None</code></pre>

<p v-pre>代理到嵌入服务器的获取_app_工具，包装中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Delegate to nested server's get_app_tool, wrapping for middleware.</p></details>

#### `get_tasks`

`python`

<pre v-pre><code>get_tasks(self) -&gt; Sequence[FastMCPComponent]</code></pre>

<p v-pre>从挂载服务器返回符合任务要求的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return task-eligible components from the mounted server.</p></details>

<p v-pre>返回孩子的ACTUAL组件(没有包)，从而他们的实际功能会注册到 Docket . 获得应用了儿童服务器变换的组件，然后应用此提供者变换以正确注册密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns the child's ACTUAL components (not wrapped) so their actual functions get registered with Docket. Gets components with child server's transforms applied, then applies this provider's transforms for correct registration keys.</p></details>

#### `lifespan`

`python`

<pre v-pre><code>lifespan(self) -&gt; AsyncGenerator[None, None]</code></pre>

<p v-pre>启动挂载服务器的生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start the mounted server's lifespan.</p></details>

<p v-pre>sets <code>_lifespan_root_active=True</code> 向包服务器的 <code>_docket_lifespan</code> 表示它运行在同一个运行时树上的现有根以下，然后代表到其全 <code>_lifespan_manager</code> . root's Docket / Worker / 共享Context通过ContextVars ( <code>_current_docket</code> 等) 重新使用;挂载服务器的用户生命周期， <code>_lifespan_result</code> 缓存，以及自己的子提供者(已取消的挂载)都正常运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sets <code>_lifespan_root_active=True</code> to signal to the wrapped server's <code>_docket_lifespan</code> that it is running below an existing root in the same runtime tree, then delegates to its full <code>_lifespan_manager</code>. The root's Docket / Worker / SharedContext are reused through ContextVars (<code>_current_docket</code> etc.); the mounted server's user lifespan, <code>_lifespan_result</code> cache, and its own sub-providers (nested mounts) all run normally.</p></details>

<p v-pre>旗面一经 <code>_lifespan_manager</code> 完成进入即重新设置，所以不会漏入调用者的合成范围。 在同一任务(例如兄弟姐妹通过 <code>AsyncExitStack</code> )的稍后输入的无关服务器正确看到没有活动根并启动自己的基础设施。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The flag is reset as soon as <code>_lifespan_manager</code> finishes entering, so it doesn't leak into the caller's async scope. Unrelated servers entered later in the same task (e.g. siblings via <code>AsyncExitStack</code>) correctly see no active root and start their own infrastructure.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
