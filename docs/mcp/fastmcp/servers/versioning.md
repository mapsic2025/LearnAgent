---
title: "组件版本管理"
editLink: false
prev: false
next: false
outline: 2
---

# 组件版本管理

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/versioning.mdx) · [中文站对照](https://fastmcp.cn/servers/versioning)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从一个单一代码库服务多个 API 版本</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Serve multiple API versions from a single codebase</p></details>

**引入版本**　3.0.0

<p v-pre>组件版本让您保持同一工具的多个执行，资源，或者在一个标识符下提示。 您注册每个版本，并且 FastMCP 处理其余的：客户端默认看到最高的版本，但您可以过滤以准确暴露您想要的版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Component versioning lets you maintain multiple implementations of the same tool, resource, or prompt under a single identifier. You register each version, and FastMCP handles the rest: clients see the highest version by default, but you can filter to expose exactly the versions you want.</p></details>

<p v-pre>主要的用法案例服务于不同的API版本，与一个代码库不同。 与其为v1和v2客户端维持单独的部署，不如对组件进行版本化，并使用 <code>VersionFilter</code> 来创建不同的API表面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The primary use case is serving different API versions from one codebase. Instead of maintaining separate deployments for v1 and v2 clients, you version your components and use <code>VersionFilter</code> to create distinct API surfaces.</p></details>

## 已版本的 API 表面

<p v-pre>考虑一个需要同时支持v1和v2客户端的服务器。 v2 API 在现有工具中添加了新的参数，您希望两个版本能干净共存。 在共享提供者上定义您的组件，然后创建不同的版本过滤器的单独的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Consider a server that needs to support both v1 and v2 clients. The v2 API adds new parameters to existing tools, and you want both versions to coexist cleanly. Define your components on a shared provider, then create separate servers with different version filters.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers import LocalProvider&#10;from fastmcp.server.transforms import VersionFilter&#10;&#10;# Define versioned components on a shared provider&#10;components = LocalProvider()&#10;&#10;@components.tool(version="1.0")&#10;def calculate(x: int, y: int) -&gt; int:&#10;    """Add two numbers."""&#10;    return x + y&#10;&#10;@components.tool(version="2.0")&#10;def calculate(x: int, y: int, z: int = 0) -&gt; int:&#10;    """Add two or three numbers."""&#10;    return x + y + z&#10;&#10;# Create servers that share the provider with different filters&#10;api_v1 = FastMCP("API v1", providers=[components])&#10;api_v1.add_transform(VersionFilter(version_lt="2.0"))&#10;&#10;api_v2 = FastMCP("API v2", providers=[components])&#10;api_v2.add_transform(VersionFilter(version_gte="2.0"))</code></pre>

<p v-pre>连接到 <code>api_v1</code> 的客户端参见双引文 <code>calculate</code> . 连接到 <code>api_v2</code> 的客户端参见三辩版本。 两种服务器都具有相同的组件定义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients connecting to <code>api_v1</code> see the two-argument <code>calculate</code>. Clients connecting to <code>api_v2</code> see the three-argument version. Both servers share the same component definitions.</p></details>

<p v-pre><code>VersionFilter</code> 接受两个仅包含关键字的参数，以镜像比较操作符： <code>version_gte</code> (大于或等于)和 <code>version_lt</code> (小于). 您可以使用其中之一或两者来定义您的版本范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>VersionFilter</code> accepts two keyword-only parameters that mirror comparison operators: <code>version_gte</code> (greater than or equal) and <code>version_lt</code> (less than). You can use either or both to define your version range.</p></details>

`python`

<pre v-pre><code># Versions &lt; 3.0 (v1.x and v2.x)&#10;VersionFilter(version_lt="3.0")&#10;&#10;# Versions &gt;= 2.0 (v2.x and later)&#10;VersionFilter(version_gte="2.0")&#10;&#10;# Versions in range [2.0, 3.0) (only v2.x)&#10;VersionFilter(version_gte="2.0", version_lt="3.0")</code></pre>

**说明**

<p v-pre>未转换组件默认可免去版本过滤。 设定 <code>include_unversioned=False</code> 以排除它们。 默认情况下将它们包含在内，可以确保向一个包含混合版本和未版本组件的服务器添加版本过滤不会意外隐藏未版本的组件。 为防止混淆， FastMCP 禁止将同名的版本和未变版组件混合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unversioned components are exempt from version filtering by default. Set <code>include_unversioned=False</code> to exclude them. Including them by default ensures that adding version filtering to a server with mixed versioned and unversioned components doesn't accidentally hide the unversioned ones. To prevent confusion, FastMCP forbids mixing versioned and unversioned components with the same name.</p></details>

### 过滤挂载的服务器

<p v-pre>当您挂载了儿童服务器，并且对父母应用了 <code>VersionFilter</code> 时，过滤器也适用于挂载服务器的组件。 挂载服务器不需要知道母机的版本限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you mount child servers and apply a <code>VersionFilter</code> to the parent, the filter applies to components from mounted servers as well. Mounted servers don't need to know about the parent's version constraints.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms import VersionFilter&#10;&#10;# Child server with versioned components&#10;child = FastMCP("Child")&#10;&#10;@child.tool(version="1.0")&#10;def process(data: str) -&gt; str:&#10;    return data.upper()&#10;&#10;@child.tool(version="2.0")&#10;def process(data: str, mode: str = "default") -&gt; str:&#10;    return data.upper() if mode == "default" else data.lower()&#10;&#10;# Parent server mounts child and applies version filter&#10;parent = FastMCP("Parent")&#10;parent.mount(child, namespace="child")&#10;parent.add_transform(VersionFilter(version_lt="2.0"))&#10;&#10;# Clients see only child_process v1.0</code></pre>

<p v-pre>母 <code>VersionFilter</code> 在它们被命名空间后看到组件，但过滤器基于版本而不论命名空间。 这样您就可以在整个服务器等级中一致应用版本政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The parent's <code>VersionFilter</code> sees components after they've been namespaced, but filters based on version regardless of namespace. This lets you apply version policies consistently across your entire server hierarchy.</p></details>

## 正在声明版本

<p v-pre>在任意组件装饰器中添加一个 <code>version</code> 参数。 FastMCP 以标识符(工具和提示的名称，资源URI的名称)将版本作为字符串和组组件存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a <code>version</code> parameter to any component decorator. FastMCP stores versions as strings and groups components by their identifier (name for tools and prompts, URI for resources).</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP()&#10;&#10;@mcp.tool(version="1.0")&#10;def process(data: str) -&gt; str:&#10;    """Original processing."""&#10;    return data.upper()&#10;&#10;@mcp.tool(version="2.0")&#10;def process(data: str, mode: str = "default") -&gt; str:&#10;    """Enhanced processing with mode selection."""&#10;    if mode == "reverse":&#10;        return data[::-1].upper()&#10;    return data.upper()</code></pre>

<p v-pre>两个版本都注册。 服务器侧 <code>list_tools()</code> 返回每个注册版本，而 MCP 客户端列表操作通过标识符解码，并用描述可用版本的元数据公开最高版本。 当一个客户端引用 <code>process</code> 而不指定一个版本时，2.0版本执行。 资源和提示也一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both versions are registered. Server-side <code>list_tools()</code> returns every registered version, while MCP client list operations deduplicate by identifier and expose the highest version with metadata describing the available versions. When a client invokes <code>process</code> without specifying a version, version 2.0 executes. The same pattern applies to resources and prompts.</p></details>

### 版本 vs未转换组件

<p v-pre>对于任何给定的组件名称，您必须选择一种方法：要么是版本全部执行，要么是版本全部执行。 混合版本和未转换的同名组件在注册时引起错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For any given component name, you must choose one approach: either version all implementations or version none of them. Mixing versioned and unversioned components with the same name raises an error at registration time.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP()&#10;&#10;@mcp.tool&#10;def calculate(x: int, y: int) -&gt; int:&#10;    """Unversioned tool."""&#10;    return x + y&#10;&#10;@mcp.tool(version="2.0")  # Raises ValueError&#10;def calculate(x: int, y: int, z: int = 0) -&gt; int:&#10;    """Cannot mix versioned with unversioned."""&#10;    return x + y + z</code></pre>

<p v-pre>错误消息解释冲突："无法添加版本工具'计算'(version='2.0'):一个带有此名称的未转换工具已经存在。 要么是版本的所有组件，要么是没有".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The error message explains the conflict: "Cannot add versioned tool 'calculate' (version='2.0'): an unversioned tool with this name already exists. Either version all components or none."</p></details>

<p v-pre>这个限制有助于保持版本过滤行为可以预测。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This restriction helps keep version filtering behavior predictable.</p></details>

<p v-pre>资源和提示也遵循同样的模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources and prompts follow the same pattern.</p></details>

`python`

<pre v-pre><code>@mcp.resource("config://app", version="1.0")&#10;def config_v1() -&gt; str:&#10;    return '{"format": "legacy"}'&#10;&#10;@mcp.resource("config://app", version="2.0")&#10;def config_v2() -&gt; str:&#10;    return '{"format": "modern", "schema": "v2"}'&#10;&#10;@mcp.prompt(version="1.0")&#10;def summarize(text: str) -&gt; str:&#10;    return f"Summarize: {text}"&#10;&#10;@mcp.prompt(version="2.0")&#10;def summarize(text: str, style: str = "concise") -&gt; str:&#10;    return f"Summarize in a {style} style: {text}"</code></pre>

### 版本发现

<p v-pre>当客户端列出组件时，每个版本组件都包含所有可用版本的元数据。 这样客户端在决定使用哪个版本之前就可以发现哪些版本存在。 <code>meta.fastmcp.versions</code> 字段列出客户端可见的每个版本，从最高到最低排序。 被一个 <code>VersionFilter</code> 隐藏的版本没有出现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When clients list components, each versioned component includes metadata about all available versions. This lets clients discover what versions exist before deciding which to use. The <code>meta.fastmcp.versions</code> field lists every version visible to the client, sorted from highest to lowest. Versions hidden by a <code>VersionFilter</code> don't appear.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;async with Client(server) as client:&#10;    tools = await client.list_tools()&#10;&#10;    for tool in tools:&#10;        if tool.meta:&#10;            fastmcp_meta = tool.meta.get("fastmcp", {})&#10;            # Current version being returned (highest by default)&#10;            print(f"Version: {fastmcp_meta.get('version')}")&#10;            # All available versions for this component&#10;            print(f"Available: {fastmcp_meta.get('versions')}")</code></pre>

<p v-pre>对于一个带有 <code>"1.0"</code> 和 <code>"2.0"</code> 版本的工具，列出返回 <code>2.0</code> 执行，其中 <code>meta.fastmcp.version</code> 设置为 <code>"2.0"</code> 和 <code>meta.fastmcp.versions</code> 设置为 <code>["2.0", "1.0"]</code> . 未转换组件完全省略这些字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a tool with versions <code>"1.0"</code> and <code>"2.0"</code>, listing returns the <code>2.0</code> implementation with <code>meta.fastmcp.version</code> set to <code>"2.0"</code> and <code>meta.fastmcp.versions</code> set to <code>["2.0", "1.0"]</code>. Unversioned components omit these fields entirely.</p></details>

<p v-pre>这种发现机制使客户端能够就哪个版本提出要求作出知情的决定，在较新的版本引入突破性更改时支持优雅的退化，或在开发者工具中显示版本信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This discovery mechanism enables clients to make informed decisions about which version to request, support graceful degradation when newer versions introduce breaking changes, or display version information in developer tools.</p></details>

## 请求特定版本

<p v-pre>默认情况下，客户端接收并引用每个组件的最高版本。 当需要特定版本时， FastMCP 提供两种方法： FastMCP 客户端用于 Python 应用程序的API，以及任何 MCP - 兼容客户端的 MCP 协议机制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, clients receive and invoke the highest version of each component. When you need a specific version, FastMCP provides two approaches: the FastMCP client API for Python applications, and the MCP protocol mechanism for any MCP-compatible client.</p></details>

### FastMCP 客户端

<p v-pre>FastMCP 客户端的 <code>call_tool</code> , <code>read_resource</code> ，以及 <code>get_prompt</code> 方法接受一个可选的 <code>version</code> 参数。 指定时，服务器执行的是准确的版本而不是最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP client's <code>call_tool</code>, <code>read_resource</code>, and <code>get_prompt</code> methods accept an optional <code>version</code> parameter. When specified, the server executes that exact version instead of the highest.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;async with Client(server) as client:&#10;    # Call the highest version (default behavior)&#10;    result = await client.call_tool("calculate", {"x": 1, "y": 2})&#10;&#10;    # Call a specific version&#10;    result_v1 = await client.call_tool("calculate", {"x": 1, "y": 2}, version="1.0")&#10;&#10;    # Read a specific resource version&#10;    data = await client.read_resource("config://app", version="1.0")&#10;&#10;    # Get a specific prompt version&#10;    prompt = await client.get_prompt("summarize", {"text": "..."}, version="1.0")</code></pre>

<p v-pre>如果一个组件被版本化，而请求的版本不存在，服务器会提出一个 <code>NotFoundError</code> ，客户端调用失败(对于工具， <code>call_tool</code> 会提出一个 <code>ToolError</code> ). 你得到的正是你所要求的版本，从来没有一个不同的版本相同的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If a component is versioned and the requested version doesn't exist, the server raises a <code>NotFoundError</code> and the client call fails (for tools, <code>call_tool</code> raises a <code>ToolError</code>). You get exactly the version you asked for, never a different version of the same component.</p></details>

<p v-pre>未转换的组件是例外：它们匹配任何请求的版本，同样的方式可以免去版本过滤。 针对一个服务器的客户端 <code>version="1.0"</code> ，其 <code>calculate</code> 工具没有版本运行该工具。 在一个服务器中，一个名字不能同时被版本和未版本，因此这只能让被绑定的客户端针对没有采用版本的组件工作。 跨挂载服务器执行规则：如果一个父端有版本 <code>calculate</code> ，一个挂载的服务器没有命名空间有未转换 <code>calculate</code> ，则请求一个版本的母端没有运行挂载，未转换的版本。 给挂载的服务器一个命名空间，或者两种版本，以严格保存被封存的请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unversioned components are the exception: they match any requested version, the same way they are exempt from version filtering. A client that pins <code>version="1.0"</code> against a server whose <code>calculate</code> tool has no version runs that tool. Within one server a name can't be both versioned and unversioned, so this only keeps pinned clients working against components that haven't adopted versioning. Across mounted servers the rule isn't enforced: if a parent has a versioned <code>calculate</code> and a server mounted without a namespace has an unversioned <code>calculate</code>, a request for a version the parent doesn't have runs the mounted, unversioned one. Give mounted servers a namespace, or version both, to keep pinned requests strict.</p></details>

### MCP 议定书

<p v-pre>对于通用 MCP 客户端没有内置版本支持，通过请求参数 <code>_meta</code> 字段通过该版本。 FastMCP 服务器在处理前从 <code>_meta.fastmcp.version</code> 中提取版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For generic MCP clients that don't have built-in version support, pass the version through the request params <code>_meta</code> field. FastMCP servers extract the version from <code>_meta.fastmcp.version</code> before processing.</p></details>

`json Tool Call Request Params`

<pre v-pre><code>{&#10;  "name": "calculate",&#10;  "arguments": {&#10;    "x": 1,&#10;    "y": 2&#10;  },&#10;  "_meta": {&#10;    "fastmcp": {&#10;      "version": "1.0"&#10;    }&#10;  }&#10;}</code></pre>

`json Prompt Request Params`

<pre v-pre><code>{&#10;  "name": "summarize",&#10;  "arguments": {&#10;    "text": "Summarize this document..."&#10;  },&#10;  "_meta": {&#10;    "fastmcp": {&#10;      "version": "1.0"&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre><code>_meta</code> 字段是 MCP 请求参数的一部分，而不是参数，所以你的组件执行从来没有看到它。 这个惯例允许版本选择在任何 MCP 客户端之间工作，而不需要协议更改。 FastMCP 客户端在通过 <code>version</code> 参数时自动处理此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>_meta</code> field is part of the MCP request params, not arguments, so your component implementation never sees it. This convention allows version selection to work across any MCP client without requiring protocol changes. The FastMCP client handles this automatically when you pass the <code>version</code> parameter.</p></details>

## 版本比较

<p v-pre>FastMCP 比较版本以确定当多个版本共享标识符时哪些是"最高". 比较行为取决于版本格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP compares versions to determine which is "highest" when multiple versions share an identifier. The comparison behavior depends on the version format.</p></details>

<p v-pre>对于PEP 440版本(如 <code>"1.0"</code> , <code>"2.1.3"</code> , <code>"1.0a1"</code> ), FastMCP 使用语义比较法，将数字片段与数字进行比较。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For PEP 440 versions (like <code>"1.0"</code>, <code>"2.1.3"</code>, <code>"1.0a1"</code>), FastMCP uses semantic comparison where numeric segments are compared as numbers.</p></details>

[PEP 440](https://peps.python.org/pep-0440/)

`python`

<pre v-pre><code># PEP 440 versions compare semantically&#10;"1" &lt; "2" &lt; "10"           # Numeric order (not "1" &lt; "10" &lt; "2")&#10;"1.9" &lt; "1.10"             # Numeric order (not "1.10" &lt; "1.9")&#10;"1.0a1" &lt; "1.0b1" &lt; "1.0"  # Pre-releases sort before releases</code></pre>

<p v-pre>对于其他格式(日期，自定义方案), FastMCP 回到词汇字符串比较。 这对ISO日期和其他自然可分类的格式来说是很好的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For other formats (dates, custom schemes), FastMCP falls back to lexicographic string comparison. This works well for ISO dates and other naturally sortable formats.</p></details>

`python`

<pre v-pre><code># Non-PEP 440 versions compare as strings&#10;"2025-01-15" &lt; "2025-02-01"  # ISO dates sort correctly&#10;"alpha" &lt; "beta"             # Alphabetical order</code></pre>

<p v-pre><code>v</code> 前缀在比较前被剥除，因此 <code>"v1.0"</code> 和 <code>"1.0"</code> 在排序上被作为等价处理。 当一个标识符混合格式时，每个PEP 440版本种类低于每个非PEP 440版本，因此 <code>"2025-01-15"</code> 算作高于 <code>"10.0"</code> . 选择每个组成部分的一个方案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>v</code> prefix is stripped before comparison, so <code>"v1.0"</code> and <code>"1.0"</code> are treated as equal for sorting purposes. When one identifier mixes formats, every PEP 440 version sorts below every non-PEP 440 version, so <code>"2025-01-15"</code> counts as higher than <code>"10.0"</code>. Pick one scheme per component.</p></details>

## 获取特定版本

<p v-pre>服务器侧码可以检索特定版本，而不仅仅是最高版本。 在迁移过程中，当您需要比较版本之间的行为或访问遗留执行时，这样做是有用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-side code can retrieve specific versions rather than just the highest. This is useful during migrations when you need to compare behavior between versions or access legacy implementations.</p></details>

<p v-pre><code>get_tool</code> , <code>get_resource</code> ，和 <code>get_prompt</code> 方法接受一个可选的 <code>version</code> 参数。 需要1 <code>VersionSpec</code> 从 <code>fastmcp.utilities.versions</code> . 没有它，他们返回最高版本。 与 <code>VersionSpec(eq="1.0")</code> ，他们返回的正是这个版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>get_tool</code>, <code>get_resource</code>, and <code>get_prompt</code> methods accept an optional <code>version</code> parameter. It takes a <code>VersionSpec</code> from <code>fastmcp.utilities.versions</code>. Without it, they return the highest version. With <code>VersionSpec(eq="1.0")</code>, they return exactly that version.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.utilities.versions import VersionSpec&#10;&#10;mcp = FastMCP()&#10;&#10;@mcp.tool(version="1.0")&#10;def add(x: int, y: int) -&gt; int:&#10;    return x + y&#10;&#10;@mcp.tool(version="2.0")&#10;def add(x: int, y: int) -&gt; int:&#10;    return x + y + 100  # Different behavior&#10;&#10;async def main():&#10;    # Get highest version (default)&#10;    tool = await mcp.get_tool("add")&#10;    print(tool.version)  # "2.0"&#10;&#10;    # Get specific version&#10;    tool_v1 = await mcp.get_tool("add", version=VersionSpec(eq="1.0"))&#10;    print(tool_v1.version)  # "1.0"</code></pre>

<p v-pre>如果所请求的版本不存在，这些方法返回 <code>None</code> 而不是引起错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the requested version doesn't exist, these methods return <code>None</code> instead of raising an error.</p></details>

## 删除版本

<p v-pre><code>remove_tool</code> , <code>remove_resource</code> ，以及 <code>remove_prompt</code> 服务器本地供应商的方法接受一个可选的 <code>version</code> 参数，控制什么被移除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>remove_tool</code>, <code>remove_resource</code>, and <code>remove_prompt</code> methods on the server's local provider accept an optional <code>version</code> parameter that controls what gets removed.</p></details>

[本地提供方](/mcp/fastmcp/servers/providers/local)

`python`

<pre v-pre><code># Remove ALL versions of a component&#10;mcp.local_provider.remove_tool("calculate")&#10;&#10;# Remove only a specific version&#10;mcp.local_provider.remove_tool("calculate", version="1.0")</code></pre>

<p v-pre>移除特定版本时，其他版本仍保留注册。 当删除时，不指定一个版本，所有版本都会被删除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you remove a specific version, other versions remain registered. When you remove without specifying a version, all versions are removed.</p></details>

## 移徙工作流动

<p v-pre>版本支持在更新组件行为时逐渐迁移。 你可以在旧版本的同时部署新版本，验证新行为正确，然后清理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Versioning supports gradual migration when updating component behavior. You can deploy new versions alongside old ones, verify the new behavior works correctly, then clean up.</p></details>

<p v-pre>当将一个未编辑的组件迁移到使用版本时，首先指定您现有的执行初始版本。 然后，在它旁边添加新版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When migrating an existing unversioned component to use versioning, start by assigning an initial version to your existing implementation. Then add the new version alongside it.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP()&#10;&#10;@mcp.tool(version="1.0")&#10;def process_data(text: str) -&gt; str:&#10;    """Original implementation, now versioned."""&#10;    return text.upper()&#10;&#10;@mcp.tool(version="2.0")&#10;def process_data(text: str, options: dict | None = None) -&gt; str:&#10;    """Updated implementation with new options parameter."""&#10;    options = options or {}&#10;    if options.get("reverse"):&#10;        return text[::-1].upper()&#10;    return text.upper()</code></pre>

<p v-pre>客户端自动查看2.0版本(最高). 在过渡期间，你的服务器代码仍然可以通过 <code>get_tool("process_data", version=VersionSpec(eq="1.0"))</code> 访问原始执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients automatically see version 2.0 (the highest). During the transition, your server code can still access the original implementation via <code>get_tool("process_data", version=VersionSpec(eq="1.0"))</code>.</p></details>

<p v-pre>一旦迁移完成，就删除旧版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once the migration is complete, remove the old version.</p></details>

`python`

<pre v-pre><code>mcp.local_provider.remove_tool("process_data", version="1.0")</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
