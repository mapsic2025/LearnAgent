---
title: "应用架构"
editLink: false
prev: false
next: false
outline: 2
---

# 应用架构

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/architecture.mdx) · [中文站对照](https://fastmcp.cn/apps/architecture)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 如何应用在罩下工作——从 Python 到像素。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>How FastMCP apps work under the hood — from Python to pixels.</p></details>

**引入版本**　3.2.0

<p v-pre>你不需要这个页面来构建应用程序。 用于某事没有按照预期的方式渲染，当UI工具调用没有到达您的服务器，或者当您正在写自定义的HTML应用并需要直接理解协议时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You don't need this page to build apps. It's for when something isn't rendering the way you expect, when UI tool calls aren't reaching your server, or when you're writing custom HTML apps and need to understand the protocol directly.</p></details>

[自定义 HTML 应用](/mcp/fastmcp/apps/low-level)

## 输油管

<p v-pre>An MCP app从 Python 移动到像素的五个阶段：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An MCP app moves through five stages from Python to pixels:</p></details>

`text`

<pre v-pre><code>Python components  →  JSON tree  →  structuredContent  →  Renderer iframe  →  Host UI</code></pre>

<p v-pre>你写Prefab组件。 FastMCP 将其序列化为JSON组件树，并在工具结果上作为 <code>structuredContent</code> 交付。 主机将Prefab的渲染器装入沙盒的iframe，推动JSON，渲染器涂装UI. 如果UI调用服务器工具，它通过同一个频道进行回声 <code>postMessage</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You write Prefab components. FastMCP serializes them to a JSON component tree and delivers it as <code>structuredContent</code> on the tool result. The host loads the Prefab renderer in a sandboxed iframe, pushes the JSON in, and the renderer paints the UI. If the UI calls server tools, it talks back through the same <code>postMessage</code> channel.</p></details>

<p v-pre>下面的路段走每个舞台。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The sections below walk each stage.</p></details>

## 工具注册

<p v-pre>当您用 <code>app=True</code> 或 <code>@app.ui()</code> 标记一个工具时， FastMCP 将协议所需要的元数据和渲染器资源线化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you mark a tool with <code>app=True</code> or <code>@app.ui()</code>, FastMCP wires up the metadata and renderer resource that the protocol requires.</p></details>

### `app=True` 参数

<p v-pre><code>app</code> on <code>@mcp.tool</code> 接受 <code>True</code> , a <code>AppConfig</code> ，或dict. 当您通过 <code>True</code> , FastMCP 明确标记该工具为Prefab UI工具，并邮票占位符 UI元数据，这样提供者可以稍后合成正确的渲染器资源。 省略时 <code>app</code> , FastMCP 只有在工具的返回类型是 Prefab 类型时( 自动应用)。 <code>PrefabApp</code> , <code>Component</code> ，或包含这些内容的工会。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>app</code> on <code>@mcp.tool</code> accepts <code>True</code>, an <code>AppConfig</code>, or a dict. When you pass <code>True</code>, FastMCP explicitly marks the tool as a Prefab UI tool and stamps placeholder UI metadata so the provider can synthesize the correct renderer resource later. When you omit <code>app</code>, FastMCP only applies this automatically if the tool's return type is a Prefab type (<code>PrefabApp</code>, <code>Component</code>, or unions containing them).</p></details>

<p v-pre>工具和渲染器通过元数据中的一个 <code>resourceUri</code> 字段链接。 内部，注册使用占位符URI <code>ui://prefab/renderer.html</code> ;当工具和资源被列出或读取时， FastMCP 将占位符重写为共享的URI，像 <code>ui://prefab/renderer/&lt;hash&gt;/renderer.html</code> 一样，并根据需要合成匹配的渲染器资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool and renderer are linked through a <code>resourceUri</code> field in the metadata. Internally, registration uses the placeholder URI <code>ui://prefab/renderer.html</code>; when tools and resources are listed or read, FastMCP rewrites that placeholder to a shared URI like <code>ui://prefab/renderer/&lt;hash&gt;/renderer.html</code> and synthesizes the matching renderer resource on demand.</p></details>

### FastMCPAPpp 注册

<p v-pre><code>FastMCPApp</code> 使用相同的机制但增加了两样东西。 首先，它标记每个工具——既 <code>@app.ui()</code> 入口，又 <code>@app.tool()</code> 后端——用 <code>meta["fastmcp"]["app"]</code> 设置为app的名称。 标记让服务器在路由 UI 调用时，识别一个工具属于哪个应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FastMCPApp</code> uses the same mechanism but adds two things. First, it tags every tool — both <code>@app.ui()</code> entry points and <code>@app.tool()</code> backends — with <code>meta["fastmcp"]["app"]</code> set to the app's name. That tag lets the server identify which app a tool belongs to when routing UI calls.</p></details>

<p v-pre>其次，它设定 <code>meta["ui"]["visibility"]</code> 来控制谁能看到每个工具。 条目默认为 <code>["model"]</code> (LLM-可见). 后端工具默认为 <code>["app"]</code> (仅UI). 主机使用此来过滤工具列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Second, it sets <code>meta["ui"]["visibility"]</code> to control who can see each tool. Entry points default to <code>["model"]</code> (LLM-visible). Backend tools default to <code>["app"]</code> (UI-only). Hosts use this to filter the tool list.</p></details>

<p v-pre>这个元数据不是一个安全边界： FastMCP 接受直接的 MCP 调用，不管申报的受众，都应用工具，但需经过认证和授权。 MCP 连接不能识别一个调用是来自模型还是来自UI. 见工具可见度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This metadata is not a security boundary: FastMCP accepts direct MCP calls to app tools regardless of the declared audience, subject to authentication and authorization. The MCP connection does not identify whether a call originated from the model or the UI. See Tool visibility.</p></details>

[自定义 HTML 应用](/mcp/fastmcp/apps/low-level)

## 序列化

<p v-pre>当一个Prefab工具运行时，它的返回值——一个 <code>PrefabApp</code> 或一个赤 <code>Component</code> ——成为了渲染器能够解释的JSON blob.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a Prefab tool runs, its return value — a <code>PrefabApp</code> or a bare <code>Component</code> — becomes a JSON blob the renderer can interpret.</p></details>

### `PrefabApp.to_json()`

<p v-pre>切入点为 <code>PrefabApp.to_json()</code> . 它走组件树，并产生一个带有 <code>$prefab</code> 协议版本的JSON对象， <code>view</code> (组件树)，在设定时， <code>state</code> (初始状态值), <code>defs</code> ，以及主题键。 FastMCP 然后在 <code>_meta</code> 下添加路由元数据，描述如下。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The entry point is <code>PrefabApp.to_json()</code>. It walks the component tree and produces a JSON object with a <code>$prefab</code> protocol version, <code>view</code> (the component tree), and, when set, <code>state</code> (initial state values), <code>defs</code>, and theme keys. FastMCP then adds routing metadata under <code>_meta</code>, described below.</p></details>

<p v-pre>FastMCP 通过一个 <code>tool_resolver</code> 回调到 <code>to_json()</code> . 解析器运行在树上的每 <code>CallTool</code> 动作上，并返回一个带工具名的 <code>ResolvedTool</code> :函数引用解析函数的注册名，字符串通过。 对于属于一个 <code>FastMCPApp</code> 的工具，这个名称随后被包在下面描述的确定性散列格式中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP passes a <code>tool_resolver</code> callback to <code>to_json()</code>. The resolver runs on every <code>CallTool</code> action in the tree and returns a <code>ResolvedTool</code> carrying the tool's name: a function reference resolves to the function's registered name, and a string passes through. For tools that belong to a <code>FastMCPApp</code>, that name is then wrapped in the deterministic hashed format described below.</p></details>

### 隐藏后端工具引用

<p v-pre>后端路由不依赖于通过每个工具调用发送应用程序名称。 当一 <code>FastMCPApp</code> 树包含 <code>CallTool(save_contact)</code> 时，解析器将其变成一个定型散列名称，如 <code>__&lt;hash&gt;_save_contact</code> ，其中散列是应用名称和后端工具名称的SHA-256文摘中的第一个12个六重字符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Backend routing does not depend on sending the app name through each tool call. When a <code>FastMCPApp</code> tree contains <code>CallTool(save_contact)</code>, the resolver turns it into a deterministic hashed name such as <code>__&lt;hash&gt;_save_contact</code>, where the hash is the first 12 hex characters of a SHA-256 digest of the app name and backend tool name.</p></details>

<p v-pre><code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> 图案是留给这些生成的地址的。 <code>FastMCPApp</code> 拒绝注册后端和匹配它的UI工具名称，因此解析器可以区分注册名称和地址。 此保留涉及工具调用中发送的名称;像 <code>tool:save@</code> 这样的组件密钥是单独的查询标识符。 其他双下分数名称，如 <code>__save</code> ，仍然有效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> pattern is reserved for these generated addresses. <code>FastMCPApp</code> rejects registered backend and UI tool names matching it, so the resolver can distinguish registered names from addresses. This reservation concerns the name sent in tool calls; a component key such as <code>tool:save@</code> is a separate lookup identifier. Other double-underscore names, such as <code>__save</code>, remain valid.</p></details>

<p v-pre>FastMCP 记录 <code>structuredContent</code> 下 <code>_meta.fastmcp.toolNames</code> 中每个散列引用。 在出道时，每个服务器都会重写它所列出的该工具下的名称的引用，如Late-briding工具名称中描述的。 任何服务器都无法重写到散列形式的渲染器，服务器通过散列的回放来传递一个 <code>tools/call</code> 名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP records each hashed reference in <code>structuredContent</code> under <code>_meta.fastmcp.toolNames</code>. On the way out, each server rewrites the reference to the name it lists that tool under, as described in Late-bound tool names. A reference no server could rewrite reaches the renderer in hashed form, and the server routes a <code>tools/call</code> with that name through the hashed lookup fallback.</p></details>

### 工具响应组装

<p v-pre>最终的工具结果有两部分： <code>content</code> (LLM的 <code>TextContent</code> 块列表)和 <code>structuredContent</code> (渲染器的JSON树). 默认情况下，Prefab工具作为文本内容发送 <code>"[Rendered Prefab UI]"</code> ——仅足够LLM知道某物被渲染。 如果你明确返回一个 <code>ToolResult</code> ，你控制两个半数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The final tool result has two parts: <code>content</code> (a list of <code>TextContent</code> blocks for the LLM) and <code>structuredContent</code> (the JSON tree for the renderer). By default, Prefab tools send <code>"[Rendered Prefab UI]"</code> as the text content — just enough for the LLM to know something was rendered. If you return a <code>ToolResult</code> explicitly, you control both halves.</p></details>

## 工具调用路由

<p v-pre>一个工具有两个行为非常不同的事物。 它的名字在设计上是不稳定的——命名空间变换它重新命名，所以 <code>save_contact</code> 在一种成分中变成 <code>contacts_save_contact</code> ，在另一种成分中变成其他的。 其身份是应用程序名称和注册工具名称的散列，注册时写过一次，从未更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool has two things that behave very differently. Its name is unstable by design — namespace transforms rename it, so <code>save_contact</code> becomes <code>contacts_save_contact</code> in one composition and something else in another. Its identity is a hash of the app name and the registered tool name, written once at registration and never changed.</p></details>

<p v-pre>在输入工具的调用中，一个UI被序列化，在服务器偶然拥有的构成中深处，因此它无法知道在载荷到达主机时它的后端工具将被称为什么。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A UI is serialized during the entry tool's call, deep inside whatever composition the server happens to have, so it cannot know what its backend tools will be called by the time the payload reaches a host.</p></details>

### 晚期工具名称

<p v-pre>载荷留下了以身份为对象的应用程序，每个 FastMCP 服务器在离开时重写这些引用，以将其列出为任何工具的。 服务器解风最内在的第一，所以最外端的服务器最后重写——它的名字是客户端唯一可以实际引用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The payload leaves the app addressed by identity, and every FastMCP server rewrites those references on the way out to whatever it lists that tool as. Servers unwind innermost-first, so the outermost server rewrites last — and its names are the only ones a client can actually invoke.</p></details>

<p v-pre>重写一个已设置的名称会破坏下层上方的标识，因此载荷在 <code>_meta.fastmcp.toolNames</code> 下携带一个名对名地图。 每层通过地图解析并更新。 动作对象保持精确的形状 <code>prefab_ui</code> 定义：只有 <code>tool</code> 的值改变，并且只有永远到另一个有效的工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Rewriting a name in place would destroy the identity for the next layer up, so the payload carries a name-to-identity map under <code>_meta.fastmcp.toolNames</code>. Each layer resolves through the map and updates it. The action objects keep the exact shape <code>prefab_ui</code> defines: only the value of <code>tool</code> changes, and only ever to another valid tool name.</p></details>

<p v-pre>结果是，一个渲染器接收到存在于主机正在查看的列表中的名称。 在三层名称下，按键调用 <code>c_b_a_save</code> ;在网关后，它调用任意网关列表。 没有任何中间人必须理解 FastMCP -特定公约。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The result is that a renderer receives names that exist in the listing the host is looking at. Under three layers of namespacing the button calls <code>c_b_a_save</code>; behind a gateway it calls whatever the gateway lists. No intermediary has to understand a FastMCP-specific convention.</p></details>

<p v-pre>此服务器无法解决的引用被单独处理而不是损坏。 这就是让应用软件在工具搜索和代码模式下工作，它用少数合成工具取代 <code>tools/list</code> :没有更好的名称可以绑定，因此参考文献保留身份地址，下面的倒置者携带。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A reference this server cannot resolve is left alone rather than corrupted. This is what keeps apps working behind tool search and code mode, which replace <code>tools/list</code> with a handful of synthetic tools: there is no better name to bind to, so the reference stays identity-addressed and the fallback below carries it.</p></details>

[工具搜索](/mcp/fastmcp/servers/transforms/tool-search)

### 每个服务器一个app副本

<p v-pre>应用程序名称必须是服务器内唯一。 编译同一应用程序两次打破其UI，没有命名空间或挂载安排使它工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An app name must be unique within a server. Composing the same app twice breaks its UI, and no namespace or mount arrangement makes it work.</p></details>

<p v-pre>原因是结构性的。 身份来源于应用程序名称和工具的注册名称，故意别无其他——这就是它能够幸存的重命名的原因。 一份app的两份因此产生了两个工具，声称一个单一的身份，列表中没有任何事实表明，一个给定的按钮属于哪个副本。 选择所需信息从未被记录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The reason is structural. Identity is derived from the app name and the tool's registered name, and deliberately nothing else — that is what makes it survive renaming. Two copies of one app therefore produce two tools claiming a single identity, and no fact anywhere in the listing says which copy a given button belongs to. The information needed to choose was never recorded.</p></details>

<p v-pre>FastMCP 拒绝绑定而不是选取副本，因此按钮停止工作，而不再悄悄地引用错误的租户工具。 需要消息命名原因：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP declines to bind rather than picking a copy, so buttons stop working instead of quietly invoking the wrong tenant's tool. Expect a message naming the cause:</p></details>

`text`

<pre v-pre><code>Ambiguous app tool 'save': 2 components share the identity '10c0803009ff'.&#10;The same app is composed more than once, so this call cannot be routed to a&#10;single tool.</code></pre>

<p v-pre>给每个复制自己的应用名称。 两个经营同一产品的租户想要 <code>FastMCPApp("contacts-acme")</code> 和 <code>FastMCPApp("contacts-globex")</code> ——而不是在不同的命名空间下有两个 <code>FastMCPApp("contacts")</code> 的例子，因为命名空间重命名工具和身份是免于通过设计来重命名的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Give each copy its own app name. Two tenants running the same product want <code>FastMCPApp("contacts-acme")</code> and <code>FastMCPApp("contacts-globex")</code> — not two instances of <code>FastMCPApp("contacts")</code> under different namespaces, since namespaces rename tools and identity is immune to renaming by design.</p></details>

### 草条的回望倒计时

<p v-pre>升级服务器，既自动更新地址生成，也自动更新。 若分别部署应用后端和代理网关，应同时升级两者以使用 <code>__</code> 地址格式。网关无法重写早期 <code>&lt;hash&gt;_&lt;local_name&gt;</code> 格式的身份地址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Upgrading a server updates both address generation and lookup automatically. If you deploy an app backend and a proxy gateway separately, upgrade both to use the <code>__</code> address format; gateways cannot rewrite identity addresses emitted in the earlier <code>&lt;hash&gt;_&lt;local_name&gt;</code> format.</p></details>

<p v-pre>身份表 <code>__&lt;hash&gt;_&lt;local_name&gt;</code> 仍可调用。 FastMCP 首先尝试普通工具解析;如果没有工具匹配，且名称有该形状，它就叫 <code>get_tool_by_hash(hash, local_name)</code> ，它通过与它上市名称相同的查询解决工具。 仅包含 <code>meta["ui"]["visibility"]</code> 的对散列名称的回答工具 <code>"app"</code> . 变形启用状态和授权完全适用于散列名称和它们适用于一个名称调用一样</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The identity-addressed form <code>__&lt;hash&gt;_&lt;local_name&gt;</code> remains callable. FastMCP first tries normal tool resolution; if no tool matches and the name has that shape, it calls <code>get_tool_by_hash(hash, local_name)</code>, which resolves the tool through the same lookup as its listed name. Only tools whose <code>meta["ui"]["visibility"]</code> includes <code>"app"</code> answer to a hashed name. Transforms, enabled state, and authorization apply to a hashed name exactly as they do to a name call.</p></details>

<p v-pre>当一个身份被一个以上的工具所声称——当同一个应用编成两个分支时发生——这个调用被拒绝而不是解决，因为选择任何一个都会默默地向错误分支方向走。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When one identity is claimed by more than one tool — which happens when the same app is composed into two branches — the call is refused rather than resolved, since picking either one would silently route into the wrong branch.</p></details>

<p v-pre>被掩埋的工具名称提供稳定的路由身份，而不是秘密或访问控制。 了解一个散列名称不会获得额外的授权，而将其隐藏在模型的工具列表中不会限制访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hashed tool names provide stable routing identities, not secrets or access controls. Knowing a hashed name grants no additional authorization, and hiding it from a model's tool list does not restrict access.</p></details>

### 提供方代表团

<p v-pre><code>get_tool_by_hash</code> 在 <code>Provider</code> 基类上定义。 供应商通过身份来覆盖 <code>_get_tool_by_hash</code> 找到一个工具，基类通过供应商的公众 <code>get_tool</code> 解决结果。 综合服务提供者同时在儿童服务提供者之间展开搜索。 包提供商(如 <code>FastMCPProvider</code> ，将一个嵌入的 <code>FastMCP</code> 服务器包) 代表给内服务器的散列搜索。 后端工具可以通过任何深度的构成来达到。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>get_tool_by_hash</code> is defined on the <code>Provider</code> base class. Providers override <code>_get_tool_by_hash</code> to find a tool by its identity, and the base class resolves the result through the provider's public <code>get_tool</code>. Aggregate providers fan out the lookup across child providers in parallel. Wrapped providers (like <code>FastMCPProvider</code>, which wraps a nested <code>FastMCP</code> server) delegate to the inner server's hashed lookup. Backend tools are reachable through any depth of composition.</p></details>

## 铸造器

<p v-pre>Prefab渲染器是一个自成一体的JavaScript应用程序，它解释JSON组件树，并使其成为反射UI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Prefab renderer is a self-contained JavaScript application that interprets the JSON component tree and renders it as a React UI.</p></details>

### 渲染资源

<p v-pre>具有匹配渲染器配置的工具共享一个资源在 <code>ui://prefab/renderer/&lt;hash&gt;/renderer.html</code> ，与MIME类型 <code>text/html;profile=mcp-app</code> . 身份包括已安装的Prefab版本，交付模式，以及有效的资源元数据。 不同的CSP，权限，域或边框偏好产生单独的资源。 明确资源URI的超载性不变，以前公布的每个工具URI仍然可以读取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools with matching renderer configurations share one resource at <code>ui://prefab/renderer/&lt;hash&gt;/renderer.html</code>, with MIME type <code>text/html;profile=mcp-app</code>. The identity includes the installed Prefab version, delivery mode, and effective resource metadata. Different CSP, permissions, domains, or border preferences produce separate resources. Explicit resource URI overrides are left unchanged, and previously advertised per-tool URIs remain readable.</p></details>

<p v-pre>列表工具和资源不会加载渲染器 HTML. FastMCP 当一个主机读取资源时生成页面。 默认的交付模式返回一个从CDN装入版本固定资产的HTML小页面; <code>PREFAB_BUNDLED_RENDERER=1</code> 代替它服务于自成一体的页面。 共享的 URI让主机识别等效的资源，不管它们是否选择缓存它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Listing tools and resources does not load the renderer HTML. FastMCP generates the page when a host reads the resource. The default delivery mode returns a small HTML page that loads version-pinned assets from a CDN; <code>PREFAB_BUNDLED_RENDERER=1</code> serves a self-contained page instead. Shared URIs let hosts recognize equivalent resources, whether or not they choose to cache them.</p></details>

<p v-pre>该资源还携带CSP元数据(通过 <code>get_renderer_csp()</code> )，宣布CDN域为渲染器需要。 主机使用此程序配置 Iframe 的内容安全政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The resource also carries CSP metadata (via <code>get_renderer_csp()</code>) declaring the CDN domains the renderer needs. Hosts use this to configure the iframe's Content Security Policy.</p></details>

### `postMessage` 通讯

<p v-pre>制片人住在一个沙盒的iframe中，使用 <code>postMessage</code> 与主机进行交流。 协议遵循 MCP Apps 扩展谱：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The renderer lives in a sandboxed iframe and communicates with the host using <code>postMessage</code>. The protocol follows the MCP Apps extension spec:</p></details>

[MCP Apps extension](https://modelcontextprotocol.io/docs/extensions/apps)

<p v-pre>主机将工具结果(与 <code>structuredContent</code> )推入iframe. 渲染器剖析组件树，初始化状态，并让UI. 当用户交互——提交一个表单，点击一个按钮——且交互触发一个 <code>CallTool</code> 动作时，渲染器通过 <code>postMessage</code> 向主机发送一个 <code>tools/call</code> 请求。 主机将其转发为常规 MCP <code>tools/call</code> 请求服务器，在动作中使用工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The host pushes the tool result (with <code>structuredContent</code>) into the iframe. The renderer parses the component tree, initializes state, and renders the UI. When the user interacts — submitting a form, clicking a button — and the interaction triggers a <code>CallTool</code> action, the renderer sends a <code>tools/call</code> request to the host via <code>postMessage</code>. The host forwards it as a regular MCP <code>tools/call</code> request to the server, using the tool name in the action.</p></details>

<p v-pre>反应回流方式相同：服务器 →主机 → iframe通过 <code>postMessage</code> ，渲染器随结果更新状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The response flows back the same way: server → host → iframe via <code>postMessage</code>, and the renderer updates state with the result.</p></details>

### AppBridge

<p v-pre><code>@modelcontextprotocol/ext-apps</code> JavaScript SDK提供 <code>postMessage</code> 握手的两端： <code>App</code> 级运行于iframe内部， <code>AppBridge</code> 级运行于主机内。 他们一起处理连接谈判，工具结果交付，服务器工具调用，以及主机上下文(安全区域集，主题偏好). Prefab 渲染器在内部使用 <code>App</code> ;您只在构建自定义的 HTML 应用程序时直接触摸它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>@modelcontextprotocol/ext-apps</code> JavaScript SDK provides both ends of the <code>postMessage</code> handshake: the <code>App</code> class runs inside the iframe, and the <code>AppBridge</code> class runs in the host. Together they handle connection negotiation, tool result delivery, server tool calls, and host context (safe area insets, theme preferences). The Prefab renderer uses <code>App</code> internally; you only touch it directly when building custom HTML apps.</p></details>

[自定义 HTML 应用](/mcp/fastmcp/apps/low-level)

## dev 服务器

<p v-pre><code>fastmcp dev apps</code> 模拟主机侧面局部行为，没有真实的 MCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp dev apps</code> simulates the host-side behavior locally without a real MCP client.</p></details>

### 代理架构

<p v-pre>两个HTTP服务器。 MCP 服务器运行于端口8000 与 Streamable HTTP 传输。 dev UI运行于端口8080，服务于一个列出您的应用工具的拾取页面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two HTTP servers. Your MCP server runs on port 8000 with the Streamable HTTP transport. The dev UI runs on port 8080 and serves a picker page that lists your app tools.</p></details>

<p v-pre>dev服务器上一个逆向代理 <code>/mcp</code> 向您的 MCP 服务器转发请求。 这很重要，因为dev UI和你的 MCP 服务器在不同端口上聆听：主机页面的 MCP 客户端将每个请求发送，包括渲染器的工具调用在 <code>postMessage</code> 上转发到 <code>/mcp</code> ，由代理端通过。 没有代理，这些请求将具有交叉来源，浏览器将封杀它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A reverse proxy at <code>/mcp</code> on the dev server forwards requests to your MCP server. This matters because the dev UI and your MCP server listen on different ports: the host page's MCP client sends every request, including the renderer's tool calls relayed over <code>postMessage</code>, to <code>/mcp</code> on its own origin, and the proxy passes them on. Without the proxy, those requests would be cross-origin and the browser would block them.</p></details>

### 发射的流

<p v-pre>当您选择一个工具并单击启动时，dev UI会存储工具名称和参数并打开新的标签。 该标签通过代理连接到您的服务器，创建 AppBridge，并加载工具的渲染器资源。 一旦渲染器初始化，制表符会调用工具，并将结果推向渲染器。 从这里开始，它符合一个真正的主机所提供的：渲染器显示UI，以及任何 <code>CallTool</code> 动作路径通过代理返回到您的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you select a tool and click launch, the dev UI stores the tool name and arguments and opens a new tab. That tab connects to your server through the proxy, creates an AppBridge, and loads the tool's renderer resource. Once the renderer initializes, the tab calls the tool and pushes the result into the renderer. From here on it matches what a real host provides: the renderer displays the UI, and any <code>CallTool</code> actions route back through the proxy to your server.</p></details>

<p v-pre>自动重载默认情况下，所以更改您的服务器代码重新启动 MCP 服务器。 dev UI持续运行——重启工具以看到变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auto-reload is on by default, so changes to your server code restart the MCP server automatically. The dev UI keeps running — relaunch the tool to see changes.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
