import{_ as o,o as t,c as s,a2 as r}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"组件版本管理","description":"","frontmatter":{"title":"组件版本管理","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/versioning.md","filePath":"mcp/fastmcp/servers/versioning.md"}'),n={name:"mcp/fastmcp/servers/versioning.md"};function a(i,e,c,d,p,u){return t(),s("div",null,[...e[0]||(e[0]=[r(`<h1 id="组件版本管理" tabindex="-1">组件版本管理 <a class="header-anchor" href="#组件版本管理" aria-label="Permalink to &quot;组件版本管理&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/versioning.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/versioning" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>从一个单一代码库服务多个 API 版本</p><details class="mcp-en"><summary>英文对照</summary><p>Serve multiple API versions from a single codebase</p></details><p><strong>引入版本</strong>　3.0.0</p><p>组件版本让您保持同一工具的多个执行，资源，或者在一个标识符下提示。 您注册每个版本，并且 FastMCP 处理其余的：客户端默认看到最高的版本，但您可以过滤以准确暴露您想要的版本。</p><details class="mcp-en"><summary>英文对照</summary><p>Component versioning lets you maintain multiple implementations of the same tool, resource, or prompt under a single identifier. You register each version, and FastMCP handles the rest: clients see the highest version by default, but you can filter to expose exactly the versions you want.</p></details><p>主要的用法案例服务于不同的API版本，与一个代码库不同。 与其为v1和v2客户端维持单独的部署，不如对组件进行版本化，并使用 <code>VersionFilter</code> 来创建不同的API表面。</p><details class="mcp-en"><summary>英文对照</summary><p>The primary use case is serving different API versions from one codebase. Instead of maintaining separate deployments for v1 and v2 clients, you version your components and use <code>VersionFilter</code> to create distinct API surfaces.</p></details><h2 id="已版本的-api-表面" tabindex="-1">已版本的 API 表面 <a class="header-anchor" href="#已版本的-api-表面" aria-label="Permalink to &quot;已版本的 API 表面&quot;">​</a></h2><p>考虑一个需要同时支持v1和v2客户端的服务器。 v2 API 在现有工具中添加了新的参数，您希望两个版本能干净共存。 在共享提供者上定义您的组件，然后创建不同的版本过滤器的单独的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Consider a server that needs to support both v1 and v2 clients. The v2 API adds new parameters to existing tools, and you want both versions to coexist cleanly. Define your components on a shared provider, then create separate servers with different version filters.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.providers import LocalProvider
from fastmcp.server.transforms import VersionFilter

# Define versioned components on a shared provider
components = LocalProvider()

@components.tool(version=&quot;1.0&quot;)
def calculate(x: int, y: int) -&gt; int:
    &quot;&quot;&quot;Add two numbers.&quot;&quot;&quot;
    return x + y

@components.tool(version=&quot;2.0&quot;)
def calculate(x: int, y: int, z: int = 0) -&gt; int:
    &quot;&quot;&quot;Add two or three numbers.&quot;&quot;&quot;
    return x + y + z

# Create servers that share the provider with different filters
api_v1 = FastMCP(&quot;API v1&quot;, providers=[components])
api_v1.add_transform(VersionFilter(version_lt=&quot;2.0&quot;))

api_v2 = FastMCP(&quot;API v2&quot;, providers=[components])
api_v2.add_transform(VersionFilter(version_gte=&quot;2.0&quot;))</code></pre><p>连接到 <code>api_v1</code> 的客户端参见双引文 <code>calculate</code> . 连接到 <code>api_v2</code> 的客户端参见三辩版本。 两种服务器都具有相同的组件定义。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients connecting to <code>api_v1</code> see the two-argument <code>calculate</code>. Clients connecting to <code>api_v2</code> see the three-argument version. Both servers share the same component definitions.</p></details><p><code>VersionFilter</code> 接受两个仅包含关键字的参数，以镜像比较操作符： <code>version_gte</code> (大于或等于)和 <code>version_lt</code> (小于). 您可以使用其中之一或两者来定义您的版本范围。</p><details class="mcp-en"><summary>英文对照</summary><p><code>VersionFilter</code> accepts two keyword-only parameters that mirror comparison operators: <code>version_gte</code> (greater than or equal) and <code>version_lt</code> (less than). You can use either or both to define your version range.</p></details><p><code>python</code></p><pre><code># Versions &lt; 3.0 (v1.x and v2.x)
VersionFilter(version_lt=&quot;3.0&quot;)

# Versions &gt;= 2.0 (v2.x and later)
VersionFilter(version_gte=&quot;2.0&quot;)

# Versions in range [2.0, 3.0) (only v2.x)
VersionFilter(version_gte=&quot;2.0&quot;, version_lt=&quot;3.0&quot;)</code></pre><p><strong>说明</strong></p><p>未转换组件默认可免去版本过滤。 设定 <code>include_unversioned=False</code> 以排除它们。 默认情况下将它们包含在内，可以确保向一个包含混合版本和未版本组件的服务器添加版本过滤不会意外隐藏未版本的组件。 为防止混淆， FastMCP 禁止将同名的版本和未变版组件混合。</p><details class="mcp-en"><summary>英文对照</summary><p>Unversioned components are exempt from version filtering by default. Set <code>include_unversioned=False</code> to exclude them. Including them by default ensures that adding version filtering to a server with mixed versioned and unversioned components doesn&#39;t accidentally hide the unversioned ones. To prevent confusion, FastMCP forbids mixing versioned and unversioned components with the same name.</p></details><h3 id="过滤挂载的服务器" tabindex="-1">过滤挂载的服务器 <a class="header-anchor" href="#过滤挂载的服务器" aria-label="Permalink to &quot;过滤挂载的服务器&quot;">​</a></h3><p>当您挂载了儿童服务器，并且对父母应用了 <code>VersionFilter</code> 时，过滤器也适用于挂载服务器的组件。 挂载服务器不需要知道母机的版本限制。</p><details class="mcp-en"><summary>英文对照</summary><p>When you mount child servers and apply a <code>VersionFilter</code> to the parent, the filter applies to components from mounted servers as well. Mounted servers don&#39;t need to know about the parent&#39;s version constraints.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.transforms import VersionFilter

# Child server with versioned components
child = FastMCP(&quot;Child&quot;)

@child.tool(version=&quot;1.0&quot;)
def process(data: str) -&gt; str:
    return data.upper()

@child.tool(version=&quot;2.0&quot;)
def process(data: str, mode: str = &quot;default&quot;) -&gt; str:
    return data.upper() if mode == &quot;default&quot; else data.lower()

# Parent server mounts child and applies version filter
parent = FastMCP(&quot;Parent&quot;)
parent.mount(child, namespace=&quot;child&quot;)
parent.add_transform(VersionFilter(version_lt=&quot;2.0&quot;))

# Clients see only child_process v1.0</code></pre><p>母 <code>VersionFilter</code> 在它们被命名空间后看到组件，但过滤器基于版本而不论命名空间。 这样您就可以在整个服务器等级中一致应用版本政策。</p><details class="mcp-en"><summary>英文对照</summary><p>The parent&#39;s <code>VersionFilter</code> sees components after they&#39;ve been namespaced, but filters based on version regardless of namespace. This lets you apply version policies consistently across your entire server hierarchy.</p></details><h2 id="正在声明版本" tabindex="-1">正在声明版本 <a class="header-anchor" href="#正在声明版本" aria-label="Permalink to &quot;正在声明版本&quot;">​</a></h2><p>在任意组件装饰器中添加一个 <code>version</code> 参数。 FastMCP 以标识符(工具和提示的名称，资源URI的名称)将版本作为字符串和组组件存储。</p><details class="mcp-en"><summary>英文对照</summary><p>Add a <code>version</code> parameter to any component decorator. FastMCP stores versions as strings and groups components by their identifier (name for tools and prompts, URI for resources).</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP()

@mcp.tool(version=&quot;1.0&quot;)
def process(data: str) -&gt; str:
    &quot;&quot;&quot;Original processing.&quot;&quot;&quot;
    return data.upper()

@mcp.tool(version=&quot;2.0&quot;)
def process(data: str, mode: str = &quot;default&quot;) -&gt; str:
    &quot;&quot;&quot;Enhanced processing with mode selection.&quot;&quot;&quot;
    if mode == &quot;reverse&quot;:
        return data[::-1].upper()
    return data.upper()</code></pre><p>两个版本都注册。 服务器侧 <code>list_tools()</code> 返回每个注册版本，而 MCP 客户端列表操作通过标识符解码，并用描述可用版本的元数据公开最高版本。 当一个客户端引用 <code>process</code> 而不指定一个版本时，2.0版本执行。 资源和提示也一样。</p><details class="mcp-en"><summary>英文对照</summary><p>Both versions are registered. Server-side <code>list_tools()</code> returns every registered version, while MCP client list operations deduplicate by identifier and expose the highest version with metadata describing the available versions. When a client invokes <code>process</code> without specifying a version, version 2.0 executes. The same pattern applies to resources and prompts.</p></details><h3 id="版本-vs未转换组件" tabindex="-1">版本 vs未转换组件 <a class="header-anchor" href="#版本-vs未转换组件" aria-label="Permalink to &quot;版本 vs未转换组件&quot;">​</a></h3><p>对于任何给定的组件名称，您必须选择一种方法：要么是版本全部执行，要么是版本全部执行。 混合版本和未转换的同名组件在注册时引起错误。</p><details class="mcp-en"><summary>英文对照</summary><p>For any given component name, you must choose one approach: either version all implementations or version none of them. Mixing versioned and unversioned components with the same name raises an error at registration time.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP()

@mcp.tool
def calculate(x: int, y: int) -&gt; int:
    &quot;&quot;&quot;Unversioned tool.&quot;&quot;&quot;
    return x + y

@mcp.tool(version=&quot;2.0&quot;)  # Raises ValueError
def calculate(x: int, y: int, z: int = 0) -&gt; int:
    &quot;&quot;&quot;Cannot mix versioned with unversioned.&quot;&quot;&quot;
    return x + y + z</code></pre><p>错误消息解释冲突：&quot;无法添加版本工具&#39;计算&#39;(version=&#39;2.0&#39;):一个带有此名称的未转换工具已经存在。 要么是版本的所有组件，要么是没有&quot;.</p><details class="mcp-en"><summary>英文对照</summary><p>The error message explains the conflict: &quot;Cannot add versioned tool &#39;calculate&#39; (version=&#39;2.0&#39;): an unversioned tool with this name already exists. Either version all components or none.&quot;</p></details><p>这个限制有助于保持版本过滤行为可以预测。</p><details class="mcp-en"><summary>英文对照</summary><p>This restriction helps keep version filtering behavior predictable.</p></details><p>资源和提示也遵循同样的模式。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources and prompts follow the same pattern.</p></details><p><code>python</code></p><pre><code>@mcp.resource(&quot;config://app&quot;, version=&quot;1.0&quot;)
def config_v1() -&gt; str:
    return &#39;{&quot;format&quot;: &quot;legacy&quot;}&#39;

@mcp.resource(&quot;config://app&quot;, version=&quot;2.0&quot;)
def config_v2() -&gt; str:
    return &#39;{&quot;format&quot;: &quot;modern&quot;, &quot;schema&quot;: &quot;v2&quot;}&#39;

@mcp.prompt(version=&quot;1.0&quot;)
def summarize(text: str) -&gt; str:
    return f&quot;Summarize: {text}&quot;

@mcp.prompt(version=&quot;2.0&quot;)
def summarize(text: str, style: str = &quot;concise&quot;) -&gt; str:
    return f&quot;Summarize in a {style} style: {text}&quot;</code></pre><h3 id="版本发现" tabindex="-1">版本发现 <a class="header-anchor" href="#版本发现" aria-label="Permalink to &quot;版本发现&quot;">​</a></h3><p>当客户端列出组件时，每个版本组件都包含所有可用版本的元数据。 这样客户端在决定使用哪个版本之前就可以发现哪些版本存在。 <code>meta.fastmcp.versions</code> 字段列出客户端可见的每个版本，从最高到最低排序。 被一个 <code>VersionFilter</code> 隐藏的版本没有出现。</p><details class="mcp-en"><summary>英文对照</summary><p>When clients list components, each versioned component includes metadata about all available versions. This lets clients discover what versions exist before deciding which to use. The <code>meta.fastmcp.versions</code> field lists every version visible to the client, sorted from highest to lowest. Versions hidden by a <code>VersionFilter</code> don&#39;t appear.</p></details><p><code>python</code></p><pre><code>from fastmcp import Client

async with Client(server) as client:
    tools = await client.list_tools()

    for tool in tools:
        if tool.meta:
            fastmcp_meta = tool.meta.get(&quot;fastmcp&quot;, {})
            # Current version being returned (highest by default)
            print(f&quot;Version: {fastmcp_meta.get(&#39;version&#39;)}&quot;)
            # All available versions for this component
            print(f&quot;Available: {fastmcp_meta.get(&#39;versions&#39;)}&quot;)</code></pre><p>对于一个带有 <code>&quot;1.0&quot;</code> 和 <code>&quot;2.0&quot;</code> 版本的工具，列出返回 <code>2.0</code> 执行，其中 <code>meta.fastmcp.version</code> 设置为 <code>&quot;2.0&quot;</code> 和 <code>meta.fastmcp.versions</code> 设置为 <code>[&quot;2.0&quot;, &quot;1.0&quot;]</code> . 未转换组件完全省略这些字段。</p><details class="mcp-en"><summary>英文对照</summary><p>For a tool with versions <code>&quot;1.0&quot;</code> and <code>&quot;2.0&quot;</code>, listing returns the <code>2.0</code> implementation with <code>meta.fastmcp.version</code> set to <code>&quot;2.0&quot;</code> and <code>meta.fastmcp.versions</code> set to <code>[&quot;2.0&quot;, &quot;1.0&quot;]</code>. Unversioned components omit these fields entirely.</p></details><p>这种发现机制使客户端能够就哪个版本提出要求作出知情的决定，在较新的版本引入突破性更改时支持优雅的退化，或在开发者工具中显示版本信息。</p><details class="mcp-en"><summary>英文对照</summary><p>This discovery mechanism enables clients to make informed decisions about which version to request, support graceful degradation when newer versions introduce breaking changes, or display version information in developer tools.</p></details><h2 id="请求特定版本" tabindex="-1">请求特定版本 <a class="header-anchor" href="#请求特定版本" aria-label="Permalink to &quot;请求特定版本&quot;">​</a></h2><p>默认情况下，客户端接收并引用每个组件的最高版本。 当需要特定版本时， FastMCP 提供两种方法： FastMCP 客户端用于 Python 应用程序的API，以及任何 MCP - 兼容客户端的 MCP 协议机制。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, clients receive and invoke the highest version of each component. When you need a specific version, FastMCP provides two approaches: the FastMCP client API for Python applications, and the MCP protocol mechanism for any MCP-compatible client.</p></details><h3 id="fastmcp-客户端" tabindex="-1">FastMCP 客户端 <a class="header-anchor" href="#fastmcp-客户端" aria-label="Permalink to &quot;FastMCP 客户端&quot;">​</a></h3><p>FastMCP 客户端的 <code>call_tool</code> , <code>read_resource</code> ，以及 <code>get_prompt</code> 方法接受一个可选的 <code>version</code> 参数。 指定时，服务器执行的是准确的版本而不是最高版本。</p><details class="mcp-en"><summary>英文对照</summary><p>The FastMCP client&#39;s <code>call_tool</code>, <code>read_resource</code>, and <code>get_prompt</code> methods accept an optional <code>version</code> parameter. When specified, the server executes that exact version instead of the highest.</p></details><p><code>python</code></p><pre><code>from fastmcp import Client

async with Client(server) as client:
    # Call the highest version (default behavior)
    result = await client.call_tool(&quot;calculate&quot;, {&quot;x&quot;: 1, &quot;y&quot;: 2})

    # Call a specific version
    result_v1 = await client.call_tool(&quot;calculate&quot;, {&quot;x&quot;: 1, &quot;y&quot;: 2}, version=&quot;1.0&quot;)

    # Read a specific resource version
    data = await client.read_resource(&quot;config://app&quot;, version=&quot;1.0&quot;)

    # Get a specific prompt version
    prompt = await client.get_prompt(&quot;summarize&quot;, {&quot;text&quot;: &quot;...&quot;}, version=&quot;1.0&quot;)</code></pre><p>如果一个组件被版本化，而请求的版本不存在，服务器会提出一个 <code>NotFoundError</code> ，客户端调用失败(对于工具， <code>call_tool</code> 会提出一个 <code>ToolError</code> ). 你得到的正是你所要求的版本，从来没有一个不同的版本相同的组件。</p><details class="mcp-en"><summary>英文对照</summary><p>If a component is versioned and the requested version doesn&#39;t exist, the server raises a <code>NotFoundError</code> and the client call fails (for tools, <code>call_tool</code> raises a <code>ToolError</code>). You get exactly the version you asked for, never a different version of the same component.</p></details><p>未转换的组件是例外：它们匹配任何请求的版本，同样的方式可以免去版本过滤。 针对一个服务器的客户端 <code>version=&quot;1.0&quot;</code> ，其 <code>calculate</code> 工具没有版本运行该工具。 在一个服务器中，一个名字不能同时被版本和未版本，因此这只能让被绑定的客户端针对没有采用版本的组件工作。 跨挂载服务器执行规则：如果一个父端有版本 <code>calculate</code> ，一个挂载的服务器没有命名空间有未转换 <code>calculate</code> ，则请求一个版本的母端没有运行挂载，未转换的版本。 给挂载的服务器一个命名空间，或者两种版本，以严格保存被封存的请求。</p><details class="mcp-en"><summary>英文对照</summary><p>Unversioned components are the exception: they match any requested version, the same way they are exempt from version filtering. A client that pins <code>version=&quot;1.0&quot;</code> against a server whose <code>calculate</code> tool has no version runs that tool. Within one server a name can&#39;t be both versioned and unversioned, so this only keeps pinned clients working against components that haven&#39;t adopted versioning. Across mounted servers the rule isn&#39;t enforced: if a parent has a versioned <code>calculate</code> and a server mounted without a namespace has an unversioned <code>calculate</code>, a request for a version the parent doesn&#39;t have runs the mounted, unversioned one. Give mounted servers a namespace, or version both, to keep pinned requests strict.</p></details><h3 id="mcp-议定书" tabindex="-1">MCP 议定书 <a class="header-anchor" href="#mcp-议定书" aria-label="Permalink to &quot;MCP 议定书&quot;">​</a></h3><p>对于通用 MCP 客户端没有内置版本支持，通过请求参数 <code>_meta</code> 字段通过该版本。 FastMCP 服务器在处理前从 <code>_meta.fastmcp.version</code> 中提取版本。</p><details class="mcp-en"><summary>英文对照</summary><p>For generic MCP clients that don&#39;t have built-in version support, pass the version through the request params <code>_meta</code> field. FastMCP servers extract the version from <code>_meta.fastmcp.version</code> before processing.</p></details><p><code>json Tool Call Request Params</code></p><pre><code>{
  &quot;name&quot;: &quot;calculate&quot;,
  &quot;arguments&quot;: {
    &quot;x&quot;: 1,
    &quot;y&quot;: 2
  },
  &quot;_meta&quot;: {
    &quot;fastmcp&quot;: {
      &quot;version&quot;: &quot;1.0&quot;
    }
  }
}</code></pre><p><code>json Prompt Request Params</code></p><pre><code>{
  &quot;name&quot;: &quot;summarize&quot;,
  &quot;arguments&quot;: {
    &quot;text&quot;: &quot;Summarize this document...&quot;
  },
  &quot;_meta&quot;: {
    &quot;fastmcp&quot;: {
      &quot;version&quot;: &quot;1.0&quot;
    }
  }
}</code></pre><p><code>_meta</code> 字段是 MCP 请求参数的一部分，而不是参数，所以你的组件执行从来没有看到它。 这个惯例允许版本选择在任何 MCP 客户端之间工作，而不需要协议更改。 FastMCP 客户端在通过 <code>version</code> 参数时自动处理此功能。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>_meta</code> field is part of the MCP request params, not arguments, so your component implementation never sees it. This convention allows version selection to work across any MCP client without requiring protocol changes. The FastMCP client handles this automatically when you pass the <code>version</code> parameter.</p></details><h2 id="版本比较" tabindex="-1">版本比较 <a class="header-anchor" href="#版本比较" aria-label="Permalink to &quot;版本比较&quot;">​</a></h2><p>FastMCP 比较版本以确定当多个版本共享标识符时哪些是&quot;最高&quot;. 比较行为取决于版本格式。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP compares versions to determine which is &quot;highest&quot; when multiple versions share an identifier. The comparison behavior depends on the version format.</p></details><p>对于PEP 440版本(如 <code>&quot;1.0&quot;</code> , <code>&quot;2.1.3&quot;</code> , <code>&quot;1.0a1&quot;</code> ), FastMCP 使用语义比较法，将数字片段与数字进行比较。</p><details class="mcp-en"><summary>英文对照</summary><p>For PEP 440 versions (like <code>&quot;1.0&quot;</code>, <code>&quot;2.1.3&quot;</code>, <code>&quot;1.0a1&quot;</code>), FastMCP uses semantic comparison where numeric segments are compared as numbers.</p></details><p><a href="https://peps.python.org/pep-0440/" target="_blank" rel="noreferrer">PEP 440</a></p><p><code>python</code></p><pre><code># PEP 440 versions compare semantically
&quot;1&quot; &lt; &quot;2&quot; &lt; &quot;10&quot;           # Numeric order (not &quot;1&quot; &lt; &quot;10&quot; &lt; &quot;2&quot;)
&quot;1.9&quot; &lt; &quot;1.10&quot;             # Numeric order (not &quot;1.10&quot; &lt; &quot;1.9&quot;)
&quot;1.0a1&quot; &lt; &quot;1.0b1&quot; &lt; &quot;1.0&quot;  # Pre-releases sort before releases</code></pre><p>对于其他格式(日期，自定义方案), FastMCP 回到词汇字符串比较。 这对ISO日期和其他自然可分类的格式来说是很好的。</p><details class="mcp-en"><summary>英文对照</summary><p>For other formats (dates, custom schemes), FastMCP falls back to lexicographic string comparison. This works well for ISO dates and other naturally sortable formats.</p></details><p><code>python</code></p><pre><code># Non-PEP 440 versions compare as strings
&quot;2025-01-15&quot; &lt; &quot;2025-02-01&quot;  # ISO dates sort correctly
&quot;alpha&quot; &lt; &quot;beta&quot;             # Alphabetical order</code></pre><p><code>v</code> 前缀在比较前被剥除，因此 <code>&quot;v1.0&quot;</code> 和 <code>&quot;1.0&quot;</code> 在排序上被作为等价处理。 当一个标识符混合格式时，每个PEP 440版本种类低于每个非PEP 440版本，因此 <code>&quot;2025-01-15&quot;</code> 算作高于 <code>&quot;10.0&quot;</code> . 选择每个组成部分的一个方案。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>v</code> prefix is stripped before comparison, so <code>&quot;v1.0&quot;</code> and <code>&quot;1.0&quot;</code> are treated as equal for sorting purposes. When one identifier mixes formats, every PEP 440 version sorts below every non-PEP 440 version, so <code>&quot;2025-01-15&quot;</code> counts as higher than <code>&quot;10.0&quot;</code>. Pick one scheme per component.</p></details><h2 id="获取特定版本" tabindex="-1">获取特定版本 <a class="header-anchor" href="#获取特定版本" aria-label="Permalink to &quot;获取特定版本&quot;">​</a></h2><p>服务器侧码可以检索特定版本，而不仅仅是最高版本。 在迁移过程中，当您需要比较版本之间的行为或访问遗留执行时，这样做是有用的。</p><details class="mcp-en"><summary>英文对照</summary><p>Server-side code can retrieve specific versions rather than just the highest. This is useful during migrations when you need to compare behavior between versions or access legacy implementations.</p></details><p><code>get_tool</code> , <code>get_resource</code> ，和 <code>get_prompt</code> 方法接受一个可选的 <code>version</code> 参数。 需要1 <code>VersionSpec</code> 从 <code>fastmcp.utilities.versions</code> . 没有它，他们返回最高版本。 与 <code>VersionSpec(eq=&quot;1.0&quot;)</code> ，他们返回的正是这个版本。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>get_tool</code>, <code>get_resource</code>, and <code>get_prompt</code> methods accept an optional <code>version</code> parameter. It takes a <code>VersionSpec</code> from <code>fastmcp.utilities.versions</code>. Without it, they return the highest version. With <code>VersionSpec(eq=&quot;1.0&quot;)</code>, they return exactly that version.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.utilities.versions import VersionSpec

mcp = FastMCP()

@mcp.tool(version=&quot;1.0&quot;)
def add(x: int, y: int) -&gt; int:
    return x + y

@mcp.tool(version=&quot;2.0&quot;)
def add(x: int, y: int) -&gt; int:
    return x + y + 100  # Different behavior

async def main():
    # Get highest version (default)
    tool = await mcp.get_tool(&quot;add&quot;)
    print(tool.version)  # &quot;2.0&quot;

    # Get specific version
    tool_v1 = await mcp.get_tool(&quot;add&quot;, version=VersionSpec(eq=&quot;1.0&quot;))
    print(tool_v1.version)  # &quot;1.0&quot;</code></pre><p>如果所请求的版本不存在，这些方法返回 <code>None</code> 而不是引起错误。</p><details class="mcp-en"><summary>英文对照</summary><p>If the requested version doesn&#39;t exist, these methods return <code>None</code> instead of raising an error.</p></details><h2 id="删除版本" tabindex="-1">删除版本 <a class="header-anchor" href="#删除版本" aria-label="Permalink to &quot;删除版本&quot;">​</a></h2><p><code>remove_tool</code> , <code>remove_resource</code> ，以及 <code>remove_prompt</code> 服务器本地供应商的方法接受一个可选的 <code>version</code> 参数，控制什么被移除。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>remove_tool</code>, <code>remove_resource</code>, and <code>remove_prompt</code> methods on the server&#39;s local provider accept an optional <code>version</code> parameter that controls what gets removed.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/providers/local.html">本地提供方</a></p><p><code>python</code></p><pre><code># Remove ALL versions of a component
mcp.local_provider.remove_tool(&quot;calculate&quot;)

# Remove only a specific version
mcp.local_provider.remove_tool(&quot;calculate&quot;, version=&quot;1.0&quot;)</code></pre><p>移除特定版本时，其他版本仍保留注册。 当删除时，不指定一个版本，所有版本都会被删除。</p><details class="mcp-en"><summary>英文对照</summary><p>When you remove a specific version, other versions remain registered. When you remove without specifying a version, all versions are removed.</p></details><h2 id="移徙工作流动" tabindex="-1">移徙工作流动 <a class="header-anchor" href="#移徙工作流动" aria-label="Permalink to &quot;移徙工作流动&quot;">​</a></h2><p>版本支持在更新组件行为时逐渐迁移。 你可以在旧版本的同时部署新版本，验证新行为正确，然后清理。</p><details class="mcp-en"><summary>英文对照</summary><p>Versioning supports gradual migration when updating component behavior. You can deploy new versions alongside old ones, verify the new behavior works correctly, then clean up.</p></details><p>当将一个未编辑的组件迁移到使用版本时，首先指定您现有的执行初始版本。 然后，在它旁边添加新版本。</p><details class="mcp-en"><summary>英文对照</summary><p>When migrating an existing unversioned component to use versioning, start by assigning an initial version to your existing implementation. Then add the new version alongside it.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP()

@mcp.tool(version=&quot;1.0&quot;)
def process_data(text: str) -&gt; str:
    &quot;&quot;&quot;Original implementation, now versioned.&quot;&quot;&quot;
    return text.upper()

@mcp.tool(version=&quot;2.0&quot;)
def process_data(text: str, options: dict | None = None) -&gt; str:
    &quot;&quot;&quot;Updated implementation with new options parameter.&quot;&quot;&quot;
    options = options or {}
    if options.get(&quot;reverse&quot;):
        return text[::-1].upper()
    return text.upper()</code></pre><p>客户端自动查看2.0版本(最高). 在过渡期间，你的服务器代码仍然可以通过 <code>get_tool(&quot;process_data&quot;, version=VersionSpec(eq=&quot;1.0&quot;))</code> 访问原始执行。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients automatically see version 2.0 (the highest). During the transition, your server code can still access the original implementation via <code>get_tool(&quot;process_data&quot;, version=VersionSpec(eq=&quot;1.0&quot;))</code>.</p></details><p>一旦迁移完成，就删除旧版本。</p><details class="mcp-en"><summary>英文对照</summary><p>Once the migration is complete, remove the old version.</p></details><p><code>python</code></p><pre><code>mcp.local_provider.remove_tool(&quot;process_data&quot;, version=&quot;1.0&quot;)</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,127)])])}const q=o(n,[["render",a]]);export{m as __pageData,q as default};
