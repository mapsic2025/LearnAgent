---
title: "fastmcp.apps.config"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.apps.config

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-apps-config.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-apps-config)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>MCP Apps 支持——扩展谈判和输入UI元数据模型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP Apps support — extension negotiation and typed UI metadata models.</p></details>

<p v-pre>为 MCP Apps 扩展(io.modelcontextprotocol/ui)提供常数和 Pydantic 模型，使支持交互式应用程序渲染的客户端能够携带UI元数据的工具和资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provides constants and Pydantic models for the MCP Apps extension (io.modelcontextprotocol/ui), enabling tools and resources to carry UI metadata for clients that support interactive app rendering.</p></details>

## 函数

### `app_config_to_meta_dict`

`python`

<pre v-pre><code>app_config_to_meta_dict(app: AppConfig | dict[str, Any]) -&gt; dict[str, Any]</code></pre>

<p v-pre>将 AppConfig 或 dict 转换为线条格式的 dict <code>meta["ui"]</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert an AppConfig or dict to the wire-format dict for <code>meta["ui"]</code>.</p></details>

### `is_model_visible`

`python`

<pre v-pre><code>is_model_visible(component: FastMCPComponent) -&gt; bool</code></pre>

<p v-pre>组件是否属于模型化发现和代理表面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether a component belongs on model-facing discovery and proxy surfaces.</p></details>

<p v-pre>这是观众过滤，不是授权。 Direct MCP 调用不使用这个上游，无法识别模型对应用调用者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is audience filtering, not authorization. Direct MCP calls do not use this predicate and cannot identify model versus app callers.</p></details>

<p v-pre>可见度是声明， MCP Apps spec将过滤器放在主机上——因此 <code>tools/list</code> 只携带应用工具，主机则不让他们使用模型。 师只管在服务器和模型之间站住一个主机的地方</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Visibility is a declaration, and the MCP Apps spec puts the filtering on the host — so <code>tools/list</code> carries app-only tools and the host keeps them from the model. That division only works where a host stands between the server and the model.</p></details>

<p v-pre>它不能为表面显示服务器驱动器本身。 搜索结果或代码-mode目录作为普通工具输出到达模型，一个调用工具代理在模型供应的命名上引用;下游没有任何东西可以过滤。 这些表面必须在这里应用声明。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>It does not hold for surfaces a server drives itself. A search result or a code-mode catalog reaches the model as ordinary tool output, and a call-tool proxy invokes on a name the model supplies; nothing downstream can filter either. Those surfaces have to apply the declaration here.</p></details>

<p v-pre>无 <code>visibility</code> 的组件可见：字段标记例外，Spec默认是两个受众。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A component with no <code>visibility</code> is visible: the field marks the exception, and the spec's default is both audiences.</p></details>

## 类

### `ResourceCSP`

<p v-pre>MCP App资源的内容安全政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Content Security Policy for MCP App resources.</p></details>

<p v-pre>声明允许该应用程序连接或加载资源外部来源。 主办方使用这些声明来构建沙盒化的iframe的 <code>Content-Security-Policy</code> 页眉。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Declares which external origins the app is allowed to connect to or load resources from. Hosts use these declarations to build the <code>Content-Security-Policy</code> header for the sandboxed iframe.</p></details>

### `ResourcePermissions`

<p v-pre>MCP App 资源 Iframe sandbox 权限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Iframe sandbox permissions for MCP App resources.</p></details>

<p v-pre>每个字段，设定时(通常为 <code>&#123;&#125;</code> )，请求主机给予沙盒化的iframe相应的许可政策特性。 MAY 主机尊重这些;应用程序应当使用JS特征检测作为倒置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each field, when set (typically to <code>&#123;&#125;</code>), requests that the host grant the corresponding Permission Policy feature to the sandboxed iframe. Hosts MAY honour these; apps should use JS feature detection as a fallback.</p></details>

### `AppConfig`

<p v-pre>MCP App工具与资源的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration for MCP App tools and resources.</p></details>

<p v-pre>控制一个工具或资源如何参与 MCP Apps 扩展。 在工具上， <code>resource_uri</code> 和 <code>visibility</code> 指定要渲染的UI资源以及工具出现的地方。 在资源方面，这些字段必须保持不设(资源本身是UI).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Controls how a tool or resource participates in the MCP Apps extension. On tools, <code>resource_uri</code> and <code>visibility</code> specify which UI resource to render and where the tool appears. On resources, those fields must be left unset (the resource itself is the UI).</p></details>

<p v-pre><code>visibility</code> 宣布预定受众;这不是安全边界。 直接 MCP 的调用仍然受到认证和授权，无论能见度如何。 服务器无法在同一连接上区分模型和应用程序调用者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>visibility</code> declares the intended audience; it is not a security boundary. Direct MCP calls remain subject to authentication and authorization, regardless of visibility. The server cannot distinguish model and app callers on the same connection.</p></details>

<p v-pre>所有字段都使用 <code>exclude_none</code> 序列化，因此在线条上只出现明确设置的值。 异形与 MCP Apps 线格式(驼峰Case)相匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All fields use <code>exclude_none</code> serialization so only explicitly-set values appear on the wire. Aliases match the MCP Apps wire format (camelCase).</p></details>

### `PrefabAppConfig`

<p v-pre>Prefab 工具的应用配置带有合理的默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>App configuration for Prefab tools with sensible defaults.</p></details>

<p v-pre>喜欢 <code>app=True</code> 但可定制。 自动电线 Prefab 渲染器 URI，并合并渲染器的 CSP，并附加您指定的任何附加域。 渲染器资源自动注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Like <code>app=True</code> but customizable. Auto-wires the Prefab renderer URI and merges the renderer's CSP with any additional domains you specify. The renderer resource is registered automatically.</p></details>

<p v-pre>示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example::</p></details>

<p v-pre>@mcp.tool(app=PrefabAppConfig()) # same as app=True</p>

<p v-pre>@mcp.tool(app=PrefabAppConfig( csp=ResourceCSP(frame_domains=["https://example.com"]), ))</p>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `model_post_init`

`python`

<pre v-pre><code>model_post_init(self, __context: Any) -&gt; None</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
