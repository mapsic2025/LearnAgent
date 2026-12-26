---
title: "资源与资源模板"
editLink: false
prev: false
next: false
outline: 2
---

# 资源与资源模板

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/resources.mdx) · [中文站对照](https://fastmcp.cn/servers/resources)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>向您的客户端披露数据源和动态内容生成器 MCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expose data sources and dynamic content generators to your MCP client.</p></details>

<p v-pre>资源代表一个 MCP 客户端能够读取的数据或文件，资源模板通过允许客户端根据URI中通过的参数请求动态生成的资源来扩展这一概念。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources represent data or files that an MCP client can read, and resource templates extend this concept by allowing clients to request dynamically generated resources based on parameters passed in the URI.</p></details>

<p v-pre>FastMCP 简化了对静态和动态资源的定义，主要使用 <code>@mcp.resource</code> 装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP simplifies defining both static and dynamic resources, primarily using the <code>@mcp.resource</code> decorator.</p></details>

## 什么是资源?

<p v-pre>资源为LLM或客户端应用程序提供只读访问数据。 当客户端请求资源URI时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources provide read-only access to data for the LLM or client application. When a client requests a resource URI:</p></details>

<p v-pre>1. FastMCP 找到相应的资源定义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. FastMCP finds the corresponding resource definition.</p></details>

<p v-pre>2. 如果它是动态的(由函数定义)，则该函数会被执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. If it's dynamic (defined by a function), the function is executed.</p></details>

<p v-pre>3. 内容(文本，JSON，二进制数据)被退回给客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. The content (text, JSON, binary data) is returned to the client.</p></details>

<p v-pre>这使得LLM可以访问文件，数据库内容，配置，或者动态生成与对话相关的信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This allows LLMs to access files, database content, configuration, or dynamically generated information relevant to the conversation.</p></details>

## 资源

### `@resource` 装饰器

<p v-pre>定义资源的最常见方法是装饰一个 Python 函数。 装饰需要资源独特的URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The most common way to define a resource is by decorating a Python function. The decorator requires the resource's unique URI.</p></details>

`python`

<pre v-pre><code>import json&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;# Basic dynamic resource returning a string&#10;@mcp.resource("resource://greeting")&#10;def get_greeting() -&gt; str:&#10;    """Provides a simple greeting message."""&#10;    return "Hello from FastMCP Resources!"&#10;&#10;# Resource returning JSON data&#10;@mcp.resource("data://config")&#10;def get_config() -&gt; str:&#10;    """Provides application configuration as JSON."""&#10;    return json.dumps({&#10;        "theme": "dark",&#10;        "version": "1.2.0",&#10;        "features": ["tools", "resources"],&#10;    })</code></pre>

<p v-pre>关键概念：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Key Concepts:</p></details>

<p v-pre>* URI:第一个引证 <code>@resource</code> 是使用唯一URI(例如 <code>"resource://greeting"</code> ])客户端来请求此数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* URI: The first argument to <code>@resource</code> is the unique URI (e.g., <code>"resource://greeting"</code>) clients use to request this data.</p></details>

<p v-pre>* Lazy Loading:装饰功能( <code>get_greeting</code> , <code>get_config</code> )只有在客户端通过 <code>resources/read</code> 特别请求资源URI时才执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Lazy Loading: The decorated function (<code>get_greeting</code>, <code>get_config</code>) is only executed when a client specifically requests that resource URI via <code>resources/read</code>.</p></details>

<p v-pre>* 推导元数据：默认：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Inferred Metadata: By default:</p></details>

<p v-pre>*资源名称：取自函数名称 ( <code>get_greeting</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Resource Name: Taken from the function name (<code>get_greeting</code>).</p></details>

<p v-pre>* 资源说明：取自函数的剂量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Resource Description: Taken from the function's docstring.</p></details>

#### 装饰参数

<p v-pre>您可以在 <code>@mcp.resource</code> 装饰符中使用参数自定义资源属性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can customize the resource's properties using arguments in the <code>@mcp.resource</code> decorator:</p></details>

`python`

<pre v-pre><code>import json&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;# Example specifying metadata&#10;@mcp.resource(&#10;    uri="data://app-status",      # Explicit URI (required)&#10;    name="ApplicationStatus",     # Custom name&#10;    description="Provides the current status of the application.", # Custom description&#10;    mime_type="application/json", # Explicit MIME type&#10;    tags={"monitoring", "status"}, # Categorization tags&#10;    meta={"version": "2.1", "team": "infrastructure"}  # Custom metadata&#10;)&#10;def get_application_status() -&gt; str:&#10;    """Internal function description (ignored if description is provided above)."""&#10;    return json.dumps({"status": "ok", "uptime": 12345, "version": "2.1"})</code></pre>

#### @resource Decorator Arguments

<p v-pre><code>ParamField body="uri" type="str" required</code></p>

<p v-pre>资源独有的标识符</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The unique identifier for the resource</p></details>

<p v-pre><code>ParamField body="name" type="str | None"</code></p>

<p v-pre>人可读名。 如果未提供，默认为函数名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A human-readable name. If not provided, defaults to function name</p></details>

<p v-pre><code>ParamField body="title" type="str | None"</code></p>

<p v-pre>资源或模板的可读显示标题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A human-readable display title for the resource or template</p></details>

<p v-pre><code>ParamField body="description" type="str | None"</code></p>

<p v-pre>资源解释。 如果未提供，默认要做字串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Explanation of the resource. If not provided, defaults to docstring</p></details>

<p v-pre><code>ParamField body="mime_type" type="str | None"</code></p>

<p v-pre>指定内容类型。 FastMCP 常推断出类似 <code>text/plain</code> 或 <code>application/json</code> 的默认，但明确性更适合非文本类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Specifies the content type. FastMCP often infers a default like <code>text/plain</code> or <code>application/json</code>, but explicit is better for non-text types</p></details>

<p v-pre><code>ParamField body="tags" type="set[str] | None"</code></p>

<p v-pre>用于对资源进行分类的一组字符串。 这些可以被服务器使用，在某些情况下，也可以被客户端用来过滤或分组可用的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A set of strings used to categorize the resource. These can be used by the server and, in some cases, by clients to filter or group available resources.</p></details>

<p v-pre><code>ParamField body="icons" type="list[Icon] | None"</code></p>

**引入版本**　2.13.0

<p v-pre>此资源或模板的图标表达式的可选列表。 详细示例见图标</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional list of icon representations for this resource or template. See Icons for detailed examples</p></details>

[图标](/mcp/fastmcp/servers/icons)

<p v-pre><code>ParamField body="annotations" type="Annotations | dict | None"</code></p>

<p v-pre>一种可选 <code>Annotations</code> 对象或词典，它告诉客户如何使用资源。 见说明。 内容的用意是：用户，助手，或者两者兼有。 资源有多重要，从 <code>0.0</code> (可选)到 <code>1.0</code> (有效需要). 当资源最后一次被修改时，作为ISO 8601倍戳。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An optional <code>Annotations</code> object or dictionary that tells clients how to use the resource. See Annotations. Who the content is intended for: the user, the assistant, or both. How important the resource is, from <code>0.0</code> (optional) to <code>1.0</code> (effectively required). When the resource was last modified, as an ISO 8601 timestamp.</p></details>

<p v-pre><code>ParamField body="meta" type="dict[str, Any] | None"</code></p>

**引入版本**　2.11.0

<p v-pre>资源可选元信息。 此数据作为客户端-侧资源对象的 <code>meta</code> 字段传递给 MCP 客户端，可用于自定义元数据，版本，或其他特定应用程序目的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional meta information about the resource. This data is passed through to the MCP client as the <code>meta</code> field of the client-side resource object and can be used for custom metadata, versioning, or other application-specific purposes.</p></details>

<p v-pre><code>ParamField body="version" type="str | int | None"</code></p>

**引入版本**　3.0.0

<p v-pre>此资源的可选版本标识符。 详情见版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional version identifier for this resource. See Versioning for details.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

<p v-pre><code>ParamField body="auth" type="AuthCheck | list[AuthCheck] | None"</code></p>

<p v-pre>授权检查调用者必须经过查看和阅读资源。 详情见授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization checks the caller must pass to see and read the resource. See Authorization for details.</p></details>

[授权](/mcp/fastmcp/servers/authorization)

<p v-pre><code>ParamField body="security" type="ResourceSecurity | None"</code></p>

**引入版本**　4.0.0

<p v-pre>资源模板参数筛选。 服务器的默认 <code>resource_security</code> ; <code>None</code> 关闭放映。 详情请参见Path Security.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameter screening for resource templates. Defaults to the server's <code>resource_security</code>; <code>None</code> turns screening off. See Path Security for details.</p></details>

#### 使用方法

<p v-pre>对于装饰实例或类方法，使用独立的 <code>@resource</code> 装饰器，并注册约束方法。 见工具：对图案采用方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For decorating instance or class methods, use the standalone <code>@resource</code> decorator and register the bound method. See Tools: Using with Methods for the pattern.</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

### 返回值

<p v-pre>资源函数可以返回这些支持的形状：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource functions can return these supported shapes:</p></details>

<p v-pre>- <code>str</code> :以 <code>TextResourceContents</code> (默认情况下与 <code>mime_type="text/plain"</code> )发文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>str</code>: Sent as <code>TextResourceContents</code> (with <code>mime_type="text/plain"</code> by default).</p></details>

<p v-pre>- <code>bytes</code> : Base64编码后发送为 <code>BlobResourceContents</code> . 您应该指定一个合适的 <code>mime_type</code> (例如， <code>"image/png"</code> , <code>"application/octet-stream"</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>bytes</code>: Base64 encoded and sent as <code>BlobResourceContents</code>. You should specify an appropriate <code>mime_type</code> (e.g., <code>"image/png"</code>, <code>"application/octet-stream"</code>).</p></details>

<p v-pre>- JSON-内在值 ( <code>dict</code> , <code>list</code> , <code>tuple</code> ，数字，布尔值，或 <code>None</code> ): 序列化为JSON文本，保留资源已申报的MIME类型——除非设置一个类型，否则为 <code>text/plain</code> . 每当客户端依赖内容类型来解析载荷时，都会在装饰器上通过 <code>mime_type="application/json"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JSON-native values (<code>dict</code>, <code>list</code>, <code>tuple</code>, numbers, booleans, or <code>None</code>): Serialized to JSON text, keeping the resource's declared MIME type — which is <code>text/plain</code> unless you set one. Pass <code>mime_type="application/json"</code> on the decorator whenever clients rely on the content type to parse the payload.</p></details>

<p v-pre>- <code>list[ResourceContent]</code> :包含每个项目MIME类型和元数据的多个内容项目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>list[ResourceContent]</code>: Multiple content items with per-item MIME types and metadata.</p></details>

<p v-pre>- <code>ResourceResult</code> :对内容，MIME类型，以及结果级元数据进行完全控制。 见下文资源结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ResourceResult</code>: Full control over contents, MIME types, and result-level metadata. See ResourceResult below.</p></details>

**说明**

<p v-pre>对于不是JSON-native的自定义类，返回一个 <code>ResourceResult</code> ，或者在 <code>ResourceContent</code> 列表中包置值，因此序列化和MIME类型是明确的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For custom classes that are not JSON-native, return a <code>ResourceResult</code> or wrap values in a <code>ResourceContent</code> list so serialization and MIME types are explicit.</p></details>

#### ResourceResult

**引入版本**　3.0.0

<p v-pre><code>ResourceResult</code> 给予你对资源响应的明确控制：多个内容项目，每个项目MIME类型，以及项目和结果层次的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ResourceResult</code> gives you explicit control over resource responses: multiple content items, per-item MIME types, and metadata at both the item and result level.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.resources import ResourceResult, ResourceContent&#10;&#10;mcp = FastMCP()&#10;&#10;@mcp.resource("data://users")&#10;def get_users() -&gt; ResourceResult:&#10;    return ResourceResult(&#10;        contents=[&#10;            ResourceContent(content='[{"id": 1}]', mime_type="application/json"),&#10;            ResourceContent(content="# Users\n...", mime_type="text/markdown"),&#10;        ],&#10;        meta={"total": 1}&#10;    )</code></pre>

<p v-pre><code>ResourceContent</code> 接受三个字段：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ResourceContent</code> accepts three fields:</p></details>

<p v-pre><code>content</code> - 实际资源内容。 可以是 <code>str</code> (文本内容)或 <code>bytes</code> (二进制内容). 这是将返回客户端的数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>content</code> - The actual resource content. Can be <code>str</code> (text content) or <code>bytes</code> (binary content). This is the data that will be returned to the client.</p></details>

<p v-pre><code>mime_type</code> - 内容的可选 MIME 类型。 字符串内容默认为 <code>"text/plain"</code> ，二进制内容默认为 <code>"application/octet-stream"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>mime_type</code> - Optional MIME type for the content. Defaults to <code>"text/plain"</code> for string content and <code>"application/octet-stream"</code> for binary content.</p></details>

<p v-pre><code>meta</code> - 将包含在 MCP 响应的 <code>meta</code> 字段中的可选元数据词典。 用于运行时元数据，如内容安全政策头，缓存提示，或其他客户端特定数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>meta</code> - Optional metadata dictionary that will be included in the MCP response's <code>meta</code> field. Use this for runtime metadata like Content Security Policy headers, caching hints, or other client-specific data.</p></details>

<p v-pre>对于简单的案例，可以直接通过 <code>str</code> 或 <code>bytes</code> 到 <code>ResourceResult</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For simple cases, you can pass <code>str</code> or <code>bytes</code> directly to <code>ResourceResult</code>:</p></details>

`python`

<pre v-pre><code>return ResourceResult("plain text")           # auto-converts to ResourceContent&#10;return ResourceResult(b"\x00\x01\x02")         # binary content</code></pre>

#### ResourceResult

<p v-pre><code>ParamField body="contents" type="str | bytes | list[ResourceContent]" required</code></p>

<p v-pre>内容要返回。 字符串和字节被包在一个单 <code>ResourceContent</code> . 使用列表 <code>ResourceContent</code> 用于多个项目或自定义的 MIME 类型。 结果级元数据，包含在 MCP 响应的 <code>_meta</code> 字段。 可选的每读缓存新鲜度提示，以毫秒计 ( <code>ttl_ms</code> ). 覆盖任何服务器全域 <code>cache_ttl</code> (以秒计). 设定 <code>ttl_ms=0</code> 标记了回应对客户立即的停滞。 这是客户端新鲜度提示，不影响服务器侧 <code>ResponseCachingMiddleware</code> . 即使服务器没有配置 <code>cache_ttl</code> ，也会起作用。 可选的每读缓存范围( <code>"public"</code> 或 <code>"private"</code> ). 说明缓存回复是可在授权背景之间共享( <code>"public"</code> )，还是仅在相同背景范围内共享( <code>"private"</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Content to return. Strings and bytes are wrapped in a single <code>ResourceContent</code>. Use a list of <code>ResourceContent</code> for multiple items or custom MIME types. Result-level metadata, included in the MCP response's <code>_meta</code> field. Optional per-read cache freshness hint in milliseconds (<code>ttl_ms</code>). Overrides any server-wide <code>cache_ttl</code> (which is in seconds). Setting <code>ttl_ms=0</code> marks the response as immediately stale for clients. This is a client freshness hint only and does not affect server-side <code>ResponseCachingMiddleware</code>. Works even if the server has no <code>cache_ttl</code> configured. Optional per-read cache scope (<code>"public"</code> or <code>"private"</code>). Dictates whether a cached response may be shared across authorization contexts (<code>"public"</code>) or only within the same context (<code>"private"</code>).</p></details>

#### ResourceContent

<p v-pre><code>ParamField body="content" type="Any" required</code></p>

<p v-pre>内容数据。 字符串和字节直接通过。 其他类型(dit, list, BaseModel)自动JSON-序列化。 MIME类型。 字符串默认为 <code>text/plain</code> ，字节为 <code>application/octet-stream</code> ，序列对象为 <code>application/json</code> . 此具体内容的项目级元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The content data. Strings and bytes pass through directly. Other types (dict, list, BaseModel) are automatically JSON-serialized. MIME type. Defaults to <code>text/plain</code> for strings, <code>application/octet-stream</code> for bytes, <code>application/json</code> for serialized objects. Item-level metadata for this specific content.</p></details>

### 组件可见度

**引入版本**　3.0.0

<p v-pre>您可以控制哪些资源是使用服务器级启用控制为客户端启用的。 残废资源在 <code>list_resources</code> 中不出现，无法读取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can control which resources are enabled for clients using server-level enabled control. Disabled resources don't appear in <code>list_resources</code> and can't be read.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.resource("data://public", tags={"public"})&#10;def get_public(): return "public"&#10;&#10;@mcp.resource("data://secret", tags={"internal"})&#10;def get_secret(): return "secret"&#10;&#10;# Disable specific resources by key&#10;mcp.disable(names={"data://secret"})&#10;&#10;# Disable resources by tag&#10;mcp.disable(tags={"internal"})&#10;&#10;# Or use allowlist mode - only enable resources with specific tags&#10;mcp.enable(tags={"public"}, only=True)</code></pre>

<p v-pre>参见全可见度控制API的可见度，包括密钥格式，基于标记的过滤，以及提供者级别的控制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Visibility for the complete visibility control API including key formats, tag-based filtering, and provider-level control.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

### 访问 MCP 背景

**引入版本**　2.2.5

<p v-pre>资源和资源模板可以通过 <code>Context</code> 对象获取额外的 MCP 信息和特性。 要访问它，请在资源函数中添加一个参数，其类型注释为 <code>Context</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources and resource templates can access additional MCP information and features through the <code>Context</code> object. To access it, add a parameter to your resource function with a type annotation of <code>Context</code>:</p></details>

`python`

<pre v-pre><code>import json&#10;from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;@mcp.resource("resource://system-status")&#10;async def get_system_status(ctx: Context) -&gt; str:&#10;    """Provides system status information."""&#10;    return json.dumps({&#10;        "status": "operational",&#10;        "request_id": ctx.request_id&#10;    })&#10;&#10;@mcp.resource("resource://{name}/details")&#10;async def get_details(name: str, ctx: Context) -&gt; str:&#10;    """Get details for a specific name."""&#10;    return json.dumps({&#10;        "name": name,&#10;        "accessed_at": ctx.request_id&#10;    })</code></pre>

<p v-pre>关于背景对象及其全部能力的完整文档，请参见背景文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For full documentation on the Context object and all its capabilities, see the Context documentation.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

### 同步资源

<p v-pre>FastMCP 既支持 <code>async def</code> ，也支持正 <code>def</code> 资源功能。 同步函数在线程池中自动运行，以避免阻断事件环路。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports both <code>async def</code> and regular <code>def</code> resource functions. Synchronous functions automatically run in a threadpool to avoid blocking the event loop.</p></details>

<p v-pre>对于I/O-BO操作，协同功能效率更高：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For I/O-bound operations, async functions are more efficient:</p></details>

`python`

<pre v-pre><code>import aiofiles&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;@mcp.resource("file:///app/data/important_log.txt", mime_type="text/plain")&#10;async def read_important_log() -&gt; str:&#10;    """Reads content from a specific log file asynchronously."""&#10;    try:&#10;        async with aiofiles.open("/app/data/important_log.txt", mode="r") as f:&#10;            content = await f.read()&#10;        return content&#10;    except FileNotFoundError:&#10;        return "Log file not found."</code></pre>

### 资源类

<p v-pre>虽然 <code>@mcp.resource</code> 对于动态内容来说是理想的，但可以直接使用 <code>mcp.add_resource()</code> 和混凝土 <code>Resource</code> 子类来注册预先定义的资源(如静态文件或简单文本).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>While <code>@mcp.resource</code> is ideal for dynamic content, you can directly register pre-defined resources (like static files or simple text) using <code>mcp.add_resource()</code> and concrete <code>Resource</code> subclasses.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import FastMCP&#10;from fastmcp.resources import DirectoryResource, FileResource, HttpResource, TextResource&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;# 1. Exposing a static file directly&#10;readme_path = Path("./README.md").resolve()&#10;if readme_path.exists():&#10;    # Use a file:// URI scheme&#10;    readme_resource = FileResource(&#10;        uri=f"file://{readme_path.as_posix()}",&#10;        path=readme_path, # Path to the actual file&#10;        name="README File",&#10;        description="The project's README.",&#10;        mime_type="text/markdown",&#10;        tags={"documentation"}&#10;    )&#10;    mcp.add_resource(readme_resource)&#10;&#10;# 2. Exposing simple, predefined text&#10;notice_resource = TextResource(&#10;    uri="resource://notice",&#10;    name="Important Notice",&#10;    text="System maintenance scheduled for Sunday.",&#10;    tags={"notification"}&#10;)&#10;mcp.add_resource(notice_resource)&#10;&#10;# 3. Exposing a directory listing&#10;data_dir_path = Path("./app_data").resolve()&#10;if data_dir_path.is_dir():&#10;    data_listing_resource = DirectoryResource(&#10;        uri="resource://data-files",&#10;        path=data_dir_path, # Path to the directory&#10;        name="Data Directory Listing",&#10;        description="Lists files available in the data directory.",&#10;        recursive=False # Set to True to list subdirectories&#10;    )&#10;    mcp.add_resource(data_listing_resource) # Returns JSON list of files&#10;&#10;# 4. Serving a web page fetched by the server&#10;page_resource = HttpResource(&#10;    uri="docs://service-public/f23533",&#10;    url="https://entreprendre.service-public.gouv.fr/vosdroits/F23533",&#10;    name="Service Public F23533",&#10;    mime_type="text/html",&#10;)&#10;mcp.add_resource(page_resource)</code></pre>

<p v-pre><code>HttpResource</code> 有两个地址。 <code>uri</code> 是资源列表中看到的客户端身份， <code>url</code> 是服务器在客户端读取时获取的。 保持它们不同： MCP 规范保留 <code>https://</code> 客户端可以自行获取的内容的URI，因此在获取的URL上广告，作为 <code>uri</code> 告诉客户端他们不需要你的服务器。 类似 <code>docs://</code> 的定制方案可以明确内容通过服务器来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>HttpResource</code> has two addresses. <code>uri</code> is the identity clients see in the resource list, and <code>url</code> is what the server fetches when a client reads it. Keep them different: the MCP specification reserves <code>https://</code> URIs for content the client can fetch on its own, so advertising the fetched URL as the <code>uri</code> tells clients they don't need your server for it. A custom scheme like <code>docs://</code> makes it clear the content comes through the server.</p></details>

<p v-pre>共同资源类：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Common Resource Classes:</p></details>

<p v-pre>- <code>TextResource</code> :用于简单的字符串内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>TextResource</code>: For simple string content.</p></details>

<p v-pre>- <code>BinaryResource</code> :用于原始 <code>bytes</code> 内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>BinaryResource</code>: For raw <code>bytes</code> content.</p></details>

<p v-pre>- <code>FileResource</code> :从本地文件路径读取内容。 处理文本/二进制模式，编码，以及懒惰的阅读。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>FileResource</code>: Reads content from a local file path. Handles text/binary modes, encoding, and lazy reading.</p></details>

<p v-pre>- <code>HttpResource</code> :当客户端读取时从服务器一侧的HTTP(S)URL获取内容(需要 <code>httpx2</code> ). 宣告 <code>text/*</code> ,JSON,XML, <code>+json</code> ，和 <code>+xml</code> 媒体类型使用HTTP响应字符集返回文本。 默认为 <code>application/json</code> . 其他已声明的媒体类型，包括 <code>image/png</code> 和 <code>application/pdf</code> ，返回包含下载的字节的 MCP blob.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>HttpResource</code>: Fetches content from an HTTP(S) URL on the server side when a client reads it (requires <code>httpx2</code>). Declared <code>text/*</code>, JSON, XML, <code>+json</code>, and <code>+xml</code> media types return text using the HTTP response charset. The default is <code>application/json</code>. Other declared media types, including <code>image/png</code> and <code>application/pdf</code>, return an MCP blob containing the downloaded bytes.</p></details>

<p v-pre>- <code>DirectoryResource</code> :将文件列在本地目录(returns JSON)中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>DirectoryResource</code>: Lists files in a local directory (returns JSON).</p></details>

<p v-pre>- ( <code>FunctionResource</code> : <code>@mcp.resource</code> 使用的内类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- (<code>FunctionResource</code>: Internal class used by <code>@mcp.resource</code>).</p></details>

<p v-pre>当内容是静态的或直接从文件/URL源出时使用这些，绕过一个专用 Python 函数的需要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use these when the content is static or sourced directly from a file/URL, bypassing the need for a dedicated Python function.</p></details>

### 通知

**引入版本**　2.9.1

<p v-pre>在服务器或提供者一级添加，删除，启用或禁用资源不会通知连接客户端。 客户在下次列出资源时看到变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Adding, removing, enabling, or disabling resources at the server or provider level does not notify connected clients. Clients see the change the next time they list resources.</p></details>

<p v-pre>要告诉每个客户端聆听资源变化，包括从后台任务中得知，请拨 <code>await mcp.notify_resources_changed()</code> . 它的工作原理类似 <code>notify_tools_changed()</code> ，并且通过 <code>2026-07-28</code> 协议到达客户端。 <code>notify_resource_updated(uri)</code> 对单一资源也做同样的事情，触及那些听那URI的客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To tell every client listening for resource changes, including from a background task, call <code>await mcp.notify_resources_changed()</code>. It works like <code>notify_tools_changed()</code> and reaches clients on the <code>2026-07-28</code> protocol. <code>notify_resource_updated(uri)</code> does the same for a single resource, reaching clients that listen to that URI.</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

<p v-pre>对于握手时代的客户端，处理请求的工具可以通过发送 <code>notifications/resources/list_changed</code> 本身来告诉调用会话。 通知只送达该届会议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For handshake-era clients, the tool handling a request can tell the calling session by sending <code>notifications/resources/list_changed</code> itself. The notification reaches only that session.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.context import Context&#10;from mcp_types import ResourceListChangedNotification&#10;&#10;mcp = FastMCP("Server")&#10;&#10;@mcp.tool&#10;async def unlock_extras(ctx: Context) -&gt; str:&#10;    def stats() -&gt; str:&#10;        return "42"&#10;&#10;    mcp.resource("data://stats")(stats)&#10;    await ctx.send_notification(ResourceListChangedNotification())&#10;    return "Extras unlocked"</code></pre>

<p v-pre>使用 <code>ctx.enable_components()</code> 和 <code>ctx.disable_components()</code> 自动发送这些通知而更改会话的可见度。 见客户通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session visibility changes made with <code>ctx.enable_components()</code> and <code>ctx.disable_components()</code> send these notifications automatically. See Client Notifications.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

<p v-pre>客户端可以使用消息处理器处理这些通知，以自动刷新其资源列表或更新其界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients can handle these notifications using a message handler to automatically refresh their resource lists or update their interfaces.</p></details>

[通知](/mcp/fastmcp/clients/notifications)

### 说明

**引入版本**　2.11.0

<p v-pre>说明告诉客户端应用程序如何使用资源的内容：它是为了谁，它有多重要，它有多新鲜。 他们随资源上市而旅行，因此客户端可以决定显示什么，或者在上下文中包含什么，而不首先阅读资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Annotations tell client applications how to use a resource's content: who it is for, how much it matters, and how fresh it is. They travel with the resource listing, so clients can decide what to show or include in context without reading the resource first.</p></details>

<p v-pre>带有 <code>annotations</code> 参数 <code>@mcp.resource</code> 的传阅注释，作为词典或 <code>Annotations</code> 对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass annotations with the <code>annotations</code> parameter of <code>@mcp.resource</code>, as a dictionary or an <code>Annotations</code> object:</p></details>

`python`

<pre v-pre><code>import json&#10;&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;&#10;@mcp.resource(&#10;    "data://config",&#10;    annotations={&#10;        "audience": ["assistant"],&#10;        "priority": 0.9,&#10;        "lastModified": "2025-01-12T15:00:58Z",&#10;    },&#10;)&#10;def get_config() -&gt; str:&#10;    """Get application configuration."""&#10;    return json.dumps({"version": "1.0", "debug": False})</code></pre>

<p v-pre>MCP 规范定义了这些资源说明：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP specification defines these resource annotations:</p></details>

<table v-pre><tbody><tr><th>注释</th><th>类型</th><th>用途</th></tr><tr><td><code>audience</code></td><td><code>"user"</code> / <code>"assistant"</code> 列表</td><td>内容是给谁的</td></tr><tr><td><code>priority</code></td><td>从0到1</td><td>资源有多重要; <code>1</code> 意味着有效需要， <code>0</code> 完全可选</td></tr><tr><td><code>lastModified</code></td><td>ISO 8601 字符串</td><td>上次修改资源时</td></tr></tbody></table>

<p v-pre>清单外的密钥被删除。 说明是咨询：它们帮助客户介绍资源并确定资源的优先次序，但并不单独执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keys outside this list are dropped. Annotations are advisory: they help clients present and prioritize resources but enforce nothing on their own.</p></details>

## 资源模板

<p v-pre>资源模板允许客户端请求其内容取决于嵌入在URI中的参数的资源。 使用相同的 <code>@mcp.resource</code> 装饰符定义模板，但在URI字符串中包含 <code>&#123;parameter_name&#125;</code> 占位符，并在函数签名中添加相应的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource Templates allow clients to request resources whose content depends on parameters embedded in the URI. Define a template using the same <code>@mcp.resource</code> decorator, but include <code>&#123;parameter_name&#125;</code> placeholders in the URI string and add corresponding arguments to your function signature.</p></details>

<p v-pre>资源模板与经常资源共享大多数配置选项(名称，描述，mime_type,tags，说明)，但添加定义映射到函数参数的URI参数的能力。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource templates share most configuration options with regular resources (name, description, mime_type, tags, annotations), but add the ability to define URI parameters that map to function parameters.</p></details>

<p v-pre>资源模板为每组独特的参数生成新的资源，这意味着资源可以根据需求动态生成。 例如，如果资源模板 <code>"user://profile/&#123;name&#125;"</code> 被注册， MCP 客户端可以请求 <code>"user://profile/ford"</code> 或 <code>"user://profile/marvin"</code> 将这两个用户配置中的任何一个作为资源检索，而不必单独登记每个资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource templates generate a new resource for each unique set of parameters, which means that resources can be dynamically created on-demand. For example, if the resource template <code>"user://profile/&#123;name&#125;"</code> is registered, MCP clients could request <code>"user://profile/ford"</code> or <code>"user://profile/marvin"</code> to retrieve either of those two user profiles as resources, without having to register each resource individually.</p></details>

**提示**

<p v-pre>带有 <code>*args</code> 的函数不作为资源模板支持。 然而，与工具和提示不同，资源模板确实支持 <code>kwargs</code> ，因为URI模板定义了具体参数名称，这些参数将被作为关键词参数收集并传递。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Functions with <code>*args</code> are not supported as resource templates. However, unlike tools and prompts, resource templates do support <code>kwargs</code> because the URI template defines specific parameter names that will be collected and passed as keyword arguments.</p></details>

<p v-pre>以下是一个完整的例子，说明如何定义两个资源模板：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here is a complete example that shows how to define two resource templates:</p></details>

`python`

<pre v-pre><code>import json&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;# Template URI includes {city} placeholder&#10;@mcp.resource("weather://{city}/current")&#10;def get_weather(city: str) -&gt; str:&#10;    """Provides weather information for a specific city."""&#10;    return json.dumps({&#10;        "city": city.capitalize(),&#10;        "temperature": 22,&#10;        "condition": "Sunny",&#10;        "unit": "celsius"&#10;    })&#10;&#10;# Template with multiple parameters and annotations&#10;@mcp.resource(&#10;    "repos://{owner}/{repo}/info",&#10;    annotations={"audience": ["assistant"], "priority": 0.5},&#10;)&#10;def get_repo_info(owner: str, repo: str) -&gt; str:&#10;    """Retrieves information about a GitHub repository."""&#10;    return json.dumps({&#10;        "owner": owner,&#10;        "name": repo,&#10;        "full_name": f"{owner}/{repo}",&#10;        "stars": 120,&#10;        "forks": 48&#10;    })</code></pre>

<p v-pre>使用这两个模板，客户端可以请求多种资源：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With these two templates defined, clients can request a variety of resources:</p></details>

<p v-pre>- <code>weather://london/current</code> 伦敦的返回天气</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>weather://london/current</code> → Returns weather for London</p></details>

<p v-pre>- <code>weather://paris/current</code> 巴黎的返回天气</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>weather://paris/current</code> → Returns weather for Paris</p></details>

<p v-pre>- <code>repos://PrefectHQ/fastmcp/info</code> —— 返回有关省总部/快车库的信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>repos://PrefectHQ/fastmcp/info</code> → Returns info about the PrefectHQ/fastmcp repository</p></details>

<p v-pre>- <code>repos://prefecthq/prefect/info</code> —— 有关省长/省长存放处的回文资料</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>repos://prefecthq/prefect/info</code> → Returns info about the prefecthq/prefect repository</p></details>

### RFC 6570 URI 模板

<p v-pre>FastMCP 执行 RFC 6570 资源模板的URI模板，提供了定义参数化的URI的标准化方法。 这包括支持简单的扩展，通配符路径参数，以及形式式的查询参数与延续。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP implements RFC 6570 URI Templates for resource templates, providing a standardized way to define parameterized URIs. This includes support for simple expansion, wildcard path parameters, and form-style query parameters with continuation.</p></details>

[RFC 6570 URI Templates](https://datatracker.ietf.org/doc/html/rfc6570)

#### 通关卡参数

**引入版本**　2.2.4

<p v-pre>资源模板支持能够匹配多个路径段的通配符参数。 标准参数 ( <code>&#123;param&#125;</code> )在解码前匹配单个的URI段，并且不会在请求的URI中跨越字面的"/"边界。 Wildcard参数 ( <code>&#123;param*&#125;</code> )可以捕捉包括鞭打在内的多个段。 Wildcards捕捉所有后续路径段*up直到* URI 模板中定义的部分(无论是字面还是其他参数). 这使得您可以在一个单一的URI模板中拥有多个通配符参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource templates support wildcard parameters that can match multiple path segments. Standard parameters (<code>&#123;param&#125;</code>) match a single URI segment before decoding and do not cross literal "/" boundaries in the request URI. Wildcard parameters (<code>&#123;param*&#125;</code>) can capture multiple segments including slashes. Wildcards capture all subsequent path segments *up until* the defined part of the URI template (whether literal or another parameter). This allows you to have multiple wildcard parameters in a single URI template.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;&#10;# Standard parameter only matches one segment&#10;@mcp.resource("files://{filename}")&#10;def get_file(filename: str) -&gt; str:&#10;    """Retrieves a file by name."""&#10;    # Will only match files://&lt;single-segment&gt;&#10;    return f"File content for: {filename}"&#10;&#10;&#10;# Wildcard parameter can match multiple segments&#10;@mcp.resource("path://{filepath*}")&#10;def get_path_content(filepath: str) -&gt; str:&#10;    """Retrieves content at a specific path."""&#10;    # Can match path://docs/server/resources.mdx&#10;    return f"Content at path: {filepath}"&#10;&#10;&#10;# Mixing standard and wildcard parameters&#10;@mcp.resource("repo://{owner}/{path*}/template.py")&#10;def get_template_file(owner: str, path: str) -&gt; dict:&#10;    """Retrieves a file from a specific repository and path, but&#10;    only if the resource ends with `template.py`"""&#10;    # Can match repo://PrefectHQ/fastmcp/src/resources/template.py&#10;    return {&#10;        "owner": owner,&#10;        "path": path + "/template.py",&#10;        "content": f"File at {path}/template.py in {owner}'s repository"&#10;    }</code></pre>

<p v-pre>通配符参数在：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wildcard parameters are useful when:</p></details>

<p v-pre>- 使用文件路径或分级数据</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Working with file paths or hierarchical data</p></details>

<p v-pre>- 创建需要捕捉可变长度路径段的API</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Creating APIs that need to capture variable-length path segments</p></details>

<p v-pre>- 构建类似于REST API的URL模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Building URL-like patterns similar to REST APIs</p></details>

<p v-pre>注意，与正则参数一样，每个通配符参数在函数签名中仍必须是一个命名参数，所有需要的函数参数必须在URI模板中出现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note that like regular parameters, each wildcard parameter must still be a named parameter in your function signature, and all required function parameters must appear in the URI template.</p></details>

#### 路径安全

**引入版本**　4.0.0

<p v-pre>从请求URI中提取模板参数，并在功能收到之前解码，因此像 <code>../</code> 这样的路径-逆变载荷或绝对路径可以到达一个建立文件系统路径或上游URL的处理器。 FastMCP 在处理器运行前筛选每个模板化资源参数值，这种筛选默认是进行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Template parameters are extracted from the request URI and decoded before your function receives them, so a path-traversal payload like <code>../</code> or an absolute path can reach a handler that builds filesystem paths or upstream URLs. FastMCP screens every templated resource's parameter values before the handler runs, and this screening is on by default.</p></details>

<p v-pre>默认情况下，如果一个参数值 <code>..</code> 路径段会逃脱该值自身的起始深度，如果它看起来像一个绝对路径，或者它包含一个无效的字节，则该参数值会被否决。 被否决的读取会向客户端显示一个干净的"资源找不到"错误，并在调试级别记录原因，因此失败的参数和政策从未在线上透露。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, a parameter value is rejected if its <code>..</code> path segments would escape the value's own starting depth, if it looks like an absolute path, or if it contains a null byte. A rejected read surfaces a clean "resource not found" error to the client and logs the reason at debug level, so the failing parameter and policy are never revealed on the wire.</p></details>

<p v-pre>横切检查基于组件，并跟踪净深度： <code>..</code> 只有在数值起步点上方爬升时才算计您。 <code>../secret</code> ，一个赤 <code>..</code> ，和 <code>a/../../b</code> 被拒绝; <code>foo/../bar</code> 是允许的，因为它永远不离开起始目录，以及仅仅包含*包含*点的值—— <code>HEAD~3..HEAD</code> , <code>v1..v2</code> , <code>file.tar.gz</code> ，像 <code>.env</code> 一样的点文件——全部通过。 筛选运行在解码值上，因此 <code>..%2F</code> 被捕获与字面相同 <code>../</code> . 此定义相对的逃脱; 将* final* 路径锁定在根目录中仍然是您的处理者的任务(例如 <code>safe_join</code> )，因为只有处理者知道该值的结合内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The traversal check is component-based and tracks net depth: <code>..</code> only counts against you when it climbs above where the value starts. <code>../secret</code>, a bare <code>..</code>, and <code>a/../../b</code> are rejected; <code>foo/../bar</code> is allowed because it never leaves the starting directory, and values that merely *contain* dots — <code>HEAD~3..HEAD</code>, <code>v1..v2</code>, <code>file.tar.gz</code>, dotfiles like <code>.env</code> — all pass. Screening runs on the decoded value, so <code>..%2F</code> is caught the same as a literal <code>../</code>. This bounds relative escapes; anchoring the *final* path inside a root directory is still your handler's job (for example with <code>safe_join</code>), since only the handler knows what the value is joined to.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DocsServer")&#10;&#10;DOCS_ROOT = Path("/srv/docs")&#10;&#10;&#10;@mcp.resource("docs://{path*}")&#10;def read_doc(path: str) -&gt; str:&#10;    # A request for docs://../secret is rejected before this runs.&#10;    return (DOCS_ROOT / path).read_text(encoding="utf-8")</code></pre>

##### 免责参数

<p v-pre>一些参数合法地携带着看起来像曲折的值——一个git ref，一个版本范围，一个不透明的符号。 以姓名豁免他们 <code>ResourceSecurity</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some parameters legitimately carry values that look like traversal — a git ref, a version range, an opaque token. Exempt them by name with <code>ResourceSecurity</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.resources import ResourceSecurity&#10;&#10;mcp = FastMCP(name="DocsServer")&#10;&#10;&#10;@mcp.resource(&#10;    "git://diff/{ref}",&#10;    security=ResourceSecurity(exempt_params={"ref"}),&#10;)&#10;def git_diff(ref: str) -&gt; str:&#10;    # ref="HEAD~3..HEAD" is allowed&#10;    ...</code></pre>

##### 残疾筛选

<p v-pre>传球 <code>security=None</code> 关闭单个组件的筛选：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass <code>security=None</code> to turn screening off for a single component:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DocsServer")&#10;&#10;&#10;@mcp.resource("raw://{value}", security=None)&#10;def raw(value: str) -&gt; str: ...</code></pre>

<p v-pre>或者用 <code>resource_security</code> 设置全服务器默认值，该默认值适用于不设置自身 <code>security</code> 的每一个模板资源：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or set a server-wide default with <code>resource_security</code>, which applies to every templated resource that does not set its own <code>security</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.resources import ResourceSecurity&#10;&#10;# Relax one check across the whole server:&#10;relaxed = FastMCP(&#10;    name="DocsServer",&#10;    resource_security=ResourceSecurity(reject_absolute_paths=False),&#10;)&#10;&#10;# Or disable screening entirely across the server:&#10;unscreened = FastMCP(name="DocsServer", resource_security=None)</code></pre>

<p v-pre>每个组件 <code>security</code> 总是可以推翻服务器默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A per-component <code>security</code> always overrides the server default.</p></details>

**警告**

<p v-pre>筛选拒绝明显的注射形状，但它不知道您的文件系统根。 当一个参数确定一个真实路径时，仍然对照允许的根解决它，并在读取前确认封隔——筛选和封隔是互补的层。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Screening rejects the obvious injection shapes, but it does not know your filesystem root. When a parameter determines a real path, still resolve it against an allowed root and confirm containment before reading — screening and containment are complementary layers.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.exceptions import ResourceError&#10;&#10;mcp = FastMCP(name="DocsServer")&#10;DOCS_ROOT = Path("docs").resolve()&#10;&#10;&#10;@mcp.resource("docs://{filename}")&#10;def read_doc(filename: str) -&gt; str:&#10;    requested_path = (DOCS_ROOT / filename).resolve()&#10;&#10;    if not requested_path.is_relative_to(DOCS_ROOT) or not requested_path.is_file():&#10;        raise ResourceError("Document not found")&#10;&#10;    return requested_path.read_text(encoding="utf-8")</code></pre>

#### 查询参数

**引入版本**　2.13.0

<p v-pre>FastMCP 支持 RFC 6570 使用窗体样式查询参数 <code>&#123;?param1,param2&#125;</code> 语法。 查询参数提供了一个干净的方法，可以将可选配置传递给资源而不给路径打乱。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports RFC 6570 form-style query parameters using the <code>&#123;?param1,param2&#125;</code> syntax. Query parameters provide a clean way to pass optional configuration to resources without cluttering the path.</p></details>

<p v-pre>查询参数必须是可选函数参数(有默认值)，而路径参数映射到所需的函数参数。 这执行一个明确的分隔：所需数据在路径中进行，在查询参数中进行可选配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Query parameters must be optional function parameters (have default values), while path parameters map to required function parameters. This enforces a clear separation: required data goes in the path, optional configuration in query params.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;# Basic query parameters&#10;@mcp.resource("data://{id}{?format}")&#10;def get_data(id: str, format: str = "json") -&gt; str:&#10;    """Retrieve data in specified format."""&#10;    if format == "xml":&#10;        return f"&lt;data id='{id}' /&gt;"&#10;    return f'{{"id": "{id}"}}'&#10;&#10;# Multiple query parameters with type coercion&#10;@mcp.resource("api://{endpoint}{?version,limit,offset}")&#10;def call_api(endpoint: str, version: int = 1, limit: int = 10, offset: int = 0) -&gt; dict:&#10;    """Call API endpoint with pagination."""&#10;    return {&#10;        "endpoint": endpoint,&#10;        "version": version,&#10;        "limit": limit,&#10;        "offset": offset,&#10;        "results": fetch_results(endpoint, version, limit, offset)&#10;    }&#10;&#10;# Query parameters with wildcards&#10;@mcp.resource("files://{path*}{?encoding,lines}")&#10;def read_file(path: str, encoding: str = "utf-8", lines: int = 100) -&gt; str:&#10;    """Read file with optional encoding and line limit."""&#10;    return read_file_content(path, encoding, lines)</code></pre>

<p v-pre>示例请求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example requests:</p></details>

<p v-pre>- <code>data://123</code> – 使用默认格式 <code>"json"</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>data://123</code> → Uses default format <code>"json"</code></p></details>

<p v-pre>- <code>data://123?format=xml</code> − 使用格式 <code>"xml"</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>data://123?format=xml</code> → Uses format <code>"xml"</code></p></details>

<p v-pre>- <code>api://users?version=2&amp;limit=50</code> → <code>version=2, limit=50, offset=0</code></p>

<p v-pre>- <code>files://src/main.py?encoding=ascii&amp;lines=50</code> −自定义编码和线条限制</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>files://src/main.py?encoding=ascii&amp;lines=50</code> → Custom encoding and line limit</p></details>

<p v-pre>FastMCP 根据函数的类型提示( <code>int</code> , <code>float</code> , <code>bool</code> , <code>str</code> )，自动将查询参数字符串值强制到正确的类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically coerces query parameter string values to the correct types based on your function's type hints (<code>int</code>, <code>float</code>, <code>bool</code>, <code>str</code>).</p></details>

<p v-pre>RFC 6570 查询续作， <code>&#123;¶m&#125;</code> ，以与 <code>&#123;?param&#125;</code> 相同的方式宣布查询参数。 为其他工具编写的模板经常以这种方式将查询分割，如 <code>data://items&#123;?page&#125;&#123;&amp;size&#125;</code> , FastMCP 读 <code>data://items?page=2&amp;size=5</code> 为 <code>page=2, size=5</code> . 另一边 RFC 6570 三级操作员( <code>&#123;+var&#125;</code> , <code>&#123;#var&#125;</code> , <code>&#123;.var&#125;</code> , <code>&#123;/var&#125;</code> , <code>&#123;;var&#125;</code> )和设置扩展( <code>&#123;a,b&#125;</code> )不支持，使用一个模板在创建时会引发错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>RFC 6570 query continuation, <code>&#123;¶m&#125;</code>, declares query parameters the same way as <code>&#123;?param&#125;</code>. Templates written for other tools often split the query this way, as in <code>data://items&#123;?page&#125;&#123;&amp;size&#125;</code>, and FastMCP reads <code>data://items?page=2&amp;size=5</code> into <code>page=2, size=5</code>. The other RFC 6570 level-3 operators (<code>&#123;+var&#125;</code>, <code>&#123;#var&#125;</code>, <code>&#123;.var&#125;</code>, <code>&#123;/var&#125;</code>, <code>&#123;;var&#125;</code>) and set expansion (<code>&#123;a,b&#125;</code>) are not supported, and a template that uses one raises an error when it is created.</p></details>

<p v-pre>可重复查询参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Repeatable query parameters:</p></details>

<p v-pre>A plain <code>&#123;?param&#125;</code> 是一个单一的值——如果客户端重复了密钥，则只使用第一个值。 要接受列表，请添加 RFC 6570 爆炸修改器 <code>*</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A plain <code>&#123;?param&#125;</code> is a single value — if a client repeats the key, only the first value is used. To accept a list, add the RFC 6570 explode modifier <code>*</code>:</p></details>

`python`

<pre v-pre><code>@mcp.resource("items://{category}{?tags*}")&#10;def search(category: str, tags: list[str] | None = None) -&gt; dict:&#10;    return {"category": category, "tags": tags or []}</code></pre>

<p v-pre>- <code>items://books</code> → <code>tags=[]</code></p>

<p v-pre>- <code>items://books?tags=alpha</code> → <code>tags=["alpha"]</code></p>

<p v-pre>- <code>items://books?tags=alpha&amp;tags=beta</code> → <code>tags=["alpha", "beta"]</code></p>

<p v-pre>单值仍然作为单元素列表运抵，因此参数类型稳定。 宣告一个参数，这个参数可以只**成为列表，而无需该列表 <code>*</code> ，在创建模板时会引发错误。 也接受一个scalar( <code>str | list[str] | None</code> )的参数被单独留下——它仍然作为平原 <code>&#123;?param&#125;</code> 起作用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A single value still arrives as a one-element list, so the parameter's type is stable. Declaring a parameter that can *only* be a list without the <code>*</code> raises an error when the template is created. A parameter that also accepts a scalar (<code>str | list[str] | None</code>) is left alone — it still works as a plain <code>&#123;?param&#125;</code>.</p></details>

<p v-pre>URI碎片( <code>#section</code> )不是资源身份的一部分。 FastMCP 在匹配前将其降低，因此 <code>data://42?format=json#top</code> 输出 <code>id="42"</code> 和 <code>format="json"</code> . 包含字面 <code>#</code> 的模板与完整的URI匹配，包含碎片。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A URI fragment (<code>#section</code>) is not part of the resource identity. FastMCP drops it before matching, so <code>data://42?format=json#top</code> yields <code>id="42"</code> and <code>format="json"</code>. A template that contains a literal <code>#</code> is matched against the full URI, fragment included.</p></details>

<p v-pre>需要的查询参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Required query parameters:</p></details>

<p v-pre>A <code>&#123;?param&#125;</code> 块总是可选的。 当一个资源没有查询值无法读取时，将查询写成文字文字写入模板，并将值放入的正则占位符。 占位符然后表现为路径参数：它映射到一个需要的函数参数，没有该键的URI与模板不匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>&#123;?param&#125;</code> block is always optional. When a resource cannot be read without a query value, write the query into the template as literal text and put a regular placeholder where the value goes. The placeholder then behaves like a path parameter: it maps to a required function parameter, and a URI without that key does not match the template.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="SearchServer")&#10;&#10;@mcp.resource("search://items?q={q}")&#10;def search_items(q: str) -&gt; str:&#10;    """Search items by a required query."""&#10;    return f"Results for {q}"</code></pre>

<p v-pre>阅读 <code>search://items?q=shoes</code> 调用 <code>search_items("shoes")</code> . 值会运行到下一个 <code>&amp;</code> ，并且可能是空的或包含 <code>/</code> ，所以 <code>search://items?q=</code> 传递一个空的字符串。 属于该值的 <code>&amp;</code> 必须被%- 编码。 只有模板中写入的密钥被接受： <code>search://items?q=shoes&amp;page=2</code> 不匹配，所以当资源需要第二个密钥时，在模板中加入 <code>&amp;page=&#123;page&#125;</code> . 键必须按模板写出的顺序出现。 字面查询不能与同一模板中的 <code>&#123;?param&#125;</code> 块合并。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reading <code>search://items?q=shoes</code> calls <code>search_items("shoes")</code>. The value runs up to the next <code>&amp;</code> and may be empty or contain <code>/</code>, so <code>search://items?q=</code> passes an empty string. An <code>&amp;</code> that belongs to the value must be percent-encoded. Only the keys written in the template are accepted: <code>search://items?q=shoes&amp;page=2</code> does not match, so add <code>&amp;page=&#123;page&#125;</code> to the template when the resource needs a second key. Keys must appear in the order the template writes them. A literal query cannot be combined with a <code>&#123;?param&#125;</code> block in the same template.</p></details>

<p v-pre>查询参数对隐藏默认值：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Query parameters vs. hidden defaults:</p></details>

<p v-pre>查询参数向客户端暴露可选配置。 要完全隐藏客户端的可选参数( 总是使用默认)，请从 URI 模板中略去：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Query parameters expose optional configuration to clients. To hide optional parameters from clients entirely (always use defaults), simply omit them from the URI template:</p></details>

`python`

<pre v-pre><code># Clients CAN override max_results via query string&#10;@mcp.resource("search://{query}{?max_results}")&#10;def search_configurable(query: str, max_results: int = 10) -&gt; dict:&#10;    return {"query": query, "limit": max_results}&#10;&#10;# Clients CANNOT override max_results (not in URI template)&#10;@mcp.resource("search://{query}")&#10;def search_fixed(query: str, max_results: int = 10) -&gt; dict:&#10;    return {"query": query, "limit": max_results}</code></pre>

### 模板参数规则

**引入版本**　2.2.0

<p v-pre>FastMCP 在创建资源模板时执行这些验证规则：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP enforces these validation rules when creating resource templates:</p></details>

<p v-pre>1. 必须在 URI 路径模板中显示必要的函数参数(没有默认值)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Required function parameters (no default values) must appear in the URI path template</p></details>

<p v-pre>2. 查询参数( 指定为 <code>&#123;?param&#125;</code> 语法)必须为带有默认值的可选函数参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Query parameters (specified with <code>&#123;?param&#125;</code> syntax) must be optional function parameters with default values</p></details>

<p v-pre>3. 全部 URI 模板参数( 路径和查询)必须作为函数参数存在</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. All URI template parameters (path and query) must exist as function parameters</p></details>

<p v-pre>4. 只能是列表的查询参数必须使用爆炸修改器 ( <code>&#123;?param*&#125;</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Query parameters that can only be a list must use the explode modifier (<code>&#123;?param*&#125;</code>)</p></details>

<p v-pre>可选函数参数(那些有默认值的参数)可以是：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional function parameters (those with default values) can be:</p></details>

<p v-pre>-作为查询参数( <code>&#123;?param&#125;</code> )包含 - 客户端可以通过查询字符串覆盖</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Included as query parameters (<code>&#123;?param&#125;</code>) - clients can override via query string</p></details>

<p v-pre>-从 URI 模板中发件 - 总是使用默认值，而不是对客户端公开</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Omitted from URI template - always uses default value, not exposed to clients</p></details>

<p v-pre>- 用于替代路径模板 - 使多种方式能够访问同一资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Used in alternative path templates - enables multiple ways to access the same resource</p></details>

<p v-pre>一个路径参数可能不止一次出现，如 RFC 6570 允许。 类似 <code>data://&#123;tenant&#125;/reports/&#123;tenant&#125;</code> 的模板只有在每次发生都持有相同值时才匹配URI，函数一次收到该值。 发生可能混合修饰符，如 <code>data://&#123;tenant*&#125;/&#123;tenant&#125;</code> ，其中每个都遵循自己的匹配规则。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A path parameter may appear more than once, as RFC 6570 allows. A template like <code>data://&#123;tenant&#125;/reports/&#123;tenant&#125;</code> matches a URI only when every occurrence holds the same value, and the function receives that value once. Occurrences may mix modifiers, as in <code>data://&#123;tenant*&#125;/&#123;tenant&#125;</code>, where each one follows its own matching rule.</p></details>

<p v-pre>一个函数的多个模板：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Multiple templates for one function:</p></details>

<p v-pre>通过手动应用装饰器来创建多个通过不同的URI模式来公开相同函数的资源模板：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create multiple resource templates that expose the same function through different URI patterns by manually applying decorators:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;# Define a user lookup function that can be accessed by different identifiers&#10;def lookup_user(name: str | None = None, email: str | None = None) -&gt; dict:&#10;    """Look up a user by either name or email."""&#10;    if email:&#10;        return find_user_by_email(email)  # pseudocode&#10;    elif name:&#10;        return find_user_by_name(name)  # pseudocode&#10;    else:&#10;        return {"error": "No lookup parameters provided"}&#10;&#10;# Manually apply multiple decorators to the same function&#10;mcp.resource("users://email/{email}")(lookup_user)&#10;mcp.resource("users://name/{name}")(lookup_user)</code></pre>

<p v-pre>现在一个LLM或客户端可以以两种不同的方式获取用户信息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Now an LLM or client can retrieve user information in two different ways:</p></details>

<p v-pre>- <code>users://email/alice@example.com</code> –通过电子邮件查询用户( 名称=无)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>users://email/alice@example.com</code> → Looks up user by email (with name=None)</p></details>

<p v-pre>- <code>users://name/Bob</code> –按名称查查用户( 带有电子邮件=无)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>users://name/Bob</code> → Looks up user by name (with email=None)</p></details>

<p v-pre>这种方法允许一个单一的功能以多种铀RI模式注册，同时保持执行的清洁和直截了当。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This approach allows a single function to be registered with multiple URI patterns while keeping the implementation clean and straightforward.</p></details>

<p v-pre>模板提供了一种强大的方法，可以按照RIST相似的原则，公开参数化的数据访问点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Templates provide a powerful way to expose parameterized data access points following REST-like principles.</p></details>

## 错误处理

**引入版本**　2.4.1

<p v-pre>如果资源函数遇到错误，可以提高标准 Python 例外( <code>ValueError</code> , <code>TypeError</code> , <code>FileNotFoundError</code> ，自定义例外等)或 FastMCP <code>ResourceError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your resource function encounters an error, you can raise a standard Python exception (<code>ValueError</code>, <code>TypeError</code>, <code>FileNotFoundError</code>, custom exceptions, etc.) or a FastMCP <code>ResourceError</code>.</p></details>

<p v-pre>默认情况下，所有例外(包括其细节)都会被登录，并转换成 MCP 错误响应，以发送回客户端LLM. 这有助于LLM理解失败并作出适当的反应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, all exceptions (including their details) are logged and converted into an MCP error response to be sent back to the client LLM. This helps the LLM understand failures and react appropriately.</p></details>

<p v-pre>为了安全起见，如果想掩盖内部错误细节，可以：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you want to mask internal error details for security reasons, you can:</p></details>

<p v-pre>1. 创建您的 <code>FastMCP</code> 实例时使用 <code>mask_error_details=True</code> 参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Use the <code>mask_error_details=True</code> parameter when creating your <code>FastMCP</code> instance:</p></details>

`python`

<pre v-pre><code>mcp = FastMCP(name="SecureServer", mask_error_details=True)</code></pre>

<p v-pre>2. 或者使用 <code>ResourceError</code> 来明确控制向客户发送哪些错误信息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Or use <code>ResourceError</code> to explicitly control what error information is sent to clients:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.exceptions import ResourceError&#10;&#10;mcp = FastMCP(name="DataServer")&#10;&#10;@mcp.resource("resource://safe-error")&#10;def fail_with_details() -&gt; str:&#10;    """This resource provides detailed error information."""&#10;    # ResourceError contents are always sent back to clients,&#10;    # regardless of mask_error_details setting&#10;    raise ResourceError("Unable to retrieve data: file not found")&#10;&#10;@mcp.resource("resource://masked-error")&#10;def fail_with_masked_details() -&gt; str:&#10;    """This resource masks internal error details when mask_error_details=True."""&#10;    # This message would be masked if mask_error_details=True&#10;    raise ValueError("Sensitive internal file path: /etc/secrets.conf")&#10;&#10;@mcp.resource("data://{id}")&#10;def get_data_by_id(id: str) -&gt; dict:&#10;    """Template resources also support the same error handling pattern."""&#10;    if id == "secure":&#10;        raise ValueError("Cannot access secure data")&#10;    elif id == "missing":&#10;        raise ResourceError("Data ID 'missing' not found in database")&#10;    return {"id": id, "value": "data"}</code></pre>

<p v-pre>当 <code>mask_error_details=True</code> 时，只有 <code>ResourceError</code> 的错误消息会包含细节，其他例外会转换成通用消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>mask_error_details=True</code>, only error messages from <code>ResourceError</code> will include details, other exceptions will be converted to a generic message.</p></details>

## 请求输入

<p v-pre>一个资源或资源模板可以在客户端制作内容之前询问信息。 在 MCP 2026-07-28 连接上，返回一个 <code>InputRequiredResult</code> 描述你需要的东西;客户端回答并重新发布 <code>resources/read</code> ，你的功能在 <code>ctx.input_responses</code> 上再次运行。 完整的图案请参见征询输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource or resource template can ask the client for information before it produces content. On an MCP 2026-07-28 connection, return an <code>InputRequiredResult</code> describing what you need; the client answers and re-issues the <code>resources/read</code>, and your function runs again with the answer on <code>ctx.input_responses</code>. See Elicitation for the full pattern.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

## 服务器行为

### 复制资源

**引入版本**　2.1.0

<p v-pre>您可以配置 FastMCP 服务器如何处理两次试图注册同一资源或模板的尝试。 身份是组件的类，URI，和版本一起，所以一个资源的两个版本共存，只有精确的重复拼接。 <code>on_duplicate</code> 设置涵盖了每个组件类型，因此适用于资源和模板，同时与工具和提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can configure how the FastMCP server handles attempts to register the same resource or template twice. Identity is the component's type, URI, and version together, so two versions of one resource coexist and only an exact repeat collides. The <code>on_duplicate</code> setting covers every component type, so it applies to resources and templates alongside tools and prompts.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(&#10;    name="ResourceServer",&#10;    on_duplicate="error" # Raise an error on an exact duplicate&#10;)&#10;&#10;@mcp.resource("data://config")&#10;def get_config_v1(): return {"version": 1}&#10;&#10;# This registration attempt will raise a ValueError because&#10;# "data://config" is already registered and the behavior is "error".&#10;# @mcp.resource("data://config")&#10;# def get_config_v2(): return {"version": 2}</code></pre>

<p v-pre>重复行为选项有：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The duplicate behavior options are:</p></details>

<p v-pre>- <code>"warn"</code> (默认):记录一个警告，而新资源/模板取代旧资源/模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"warn"</code> (default): Logs a warning, and the new resource/template replaces the old one.</p></details>

<p v-pre>- <code>"error"</code> :提出 <code>ValueError</code> ，防止重复登记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"error"</code>: Raises a <code>ValueError</code>, preventing the duplicate registration.</p></details>

<p v-pre>- <code>"replace"</code> :静悄悄地用新的资源取代现有资源/模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"replace"</code>: Silently replaces the existing resource/template with the new one.</p></details>

<p v-pre>- <code>"ignore"</code> :保留原始资源/调制版，忽略新注册尝试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"ignore"</code>: Keeps the original resource/template and ignores the new registration attempt.</p></details>

## 版本管理

**引入版本**　3.0.0

<p v-pre>资源和资源模板支持版本化，允许您在同一URI下维持多个执行，而客户端则自动接收最高版本。 版本比较、检索和迁移模式的完整文件见版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources and resource templates support versioning, allowing you to maintain multiple implementations under the same URI while clients automatically receive the highest version. See Versioning for complete documentation on version comparison, retrieval, and migration patterns.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
