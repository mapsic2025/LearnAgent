import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"资源与资源模板","description":"","frontmatter":{"title":"资源与资源模板","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/resources.md","filePath":"mcp/fastmcp/servers/resources.md"}'),r={name:"mcp/fastmcp/servers/resources.md"};function c(n,e,d,i,u,p){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="资源与资源模板" tabindex="-1">资源与资源模板 <a class="header-anchor" href="#资源与资源模板" aria-label="Permalink to &quot;资源与资源模板&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/resources.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/resources" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>向您的客户端披露数据源和动态内容生成器 MCP .</p><details class="mcp-en"><summary>英文对照</summary><p>Expose data sources and dynamic content generators to your MCP client.</p></details><p>资源代表一个 MCP 客户端能够读取的数据或文件，资源模板通过允许客户端根据URI中通过的参数请求动态生成的资源来扩展这一概念。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources represent data or files that an MCP client can read, and resource templates extend this concept by allowing clients to request dynamically generated resources based on parameters passed in the URI.</p></details><p>FastMCP 简化了对静态和动态资源的定义，主要使用 <code>@mcp.resource</code> 装饰器。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP simplifies defining both static and dynamic resources, primarily using the <code>@mcp.resource</code> decorator.</p></details><h2 id="什么是资源" tabindex="-1">什么是资源? <a class="header-anchor" href="#什么是资源" aria-label="Permalink to &quot;什么是资源?&quot;">​</a></h2><p>资源为LLM或客户端应用程序提供只读访问数据。 当客户端请求资源URI时：</p><details class="mcp-en"><summary>英文对照</summary><p>Resources provide read-only access to data for the LLM or client application. When a client requests a resource URI:</p></details><p>1. FastMCP 找到相应的资源定义。</p><details class="mcp-en"><summary>英文对照</summary><p>1. FastMCP finds the corresponding resource definition.</p></details><p>2. 如果它是动态的(由函数定义)，则该函数会被执行。</p><details class="mcp-en"><summary>英文对照</summary><p>2. If it&#39;s dynamic (defined by a function), the function is executed.</p></details><p>3. 内容(文本，JSON，二进制数据)被退回给客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>3. The content (text, JSON, binary data) is returned to the client.</p></details><p>这使得LLM可以访问文件，数据库内容，配置，或者动态生成与对话相关的信息。</p><details class="mcp-en"><summary>英文对照</summary><p>This allows LLMs to access files, database content, configuration, or dynamically generated information relevant to the conversation.</p></details><h2 id="资源" tabindex="-1">资源 <a class="header-anchor" href="#资源" aria-label="Permalink to &quot;资源&quot;">​</a></h2><h3 id="resource-装饰器" tabindex="-1"><code>@resource</code> 装饰器 <a class="header-anchor" href="#resource-装饰器" aria-label="Permalink to &quot;\`@resource\` 装饰器&quot;">​</a></h3><p>定义资源的最常见方法是装饰一个 Python 函数。 装饰需要资源独特的URI.</p><details class="mcp-en"><summary>英文对照</summary><p>The most common way to define a resource is by decorating a Python function. The decorator requires the resource&#39;s unique URI.</p></details><p><code>python</code></p><pre><code>import json
from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DataServer&quot;)

# Basic dynamic resource returning a string
@mcp.resource(&quot;resource://greeting&quot;)
def get_greeting() -&gt; str:
    &quot;&quot;&quot;Provides a simple greeting message.&quot;&quot;&quot;
    return &quot;Hello from FastMCP Resources!&quot;

# Resource returning JSON data
@mcp.resource(&quot;data://config&quot;)
def get_config() -&gt; str:
    &quot;&quot;&quot;Provides application configuration as JSON.&quot;&quot;&quot;
    return json.dumps({
        &quot;theme&quot;: &quot;dark&quot;,
        &quot;version&quot;: &quot;1.2.0&quot;,
        &quot;features&quot;: [&quot;tools&quot;, &quot;resources&quot;],
    })</code></pre><p>关键概念：</p><details class="mcp-en"><summary>英文对照</summary><p>Key Concepts:</p></details><p>* URI:第一个引证 <code>@resource</code> 是使用唯一URI(例如 <code>&quot;resource://greeting&quot;</code> ])客户端来请求此数据。</p><details class="mcp-en"><summary>英文对照</summary><p>* URI: The first argument to <code>@resource</code> is the unique URI (e.g., <code>&quot;resource://greeting&quot;</code>) clients use to request this data.</p></details><p>* Lazy Loading:装饰功能( <code>get_greeting</code> , <code>get_config</code> )只有在客户端通过 <code>resources/read</code> 特别请求资源URI时才执行。</p><details class="mcp-en"><summary>英文对照</summary><p>* Lazy Loading: The decorated function (<code>get_greeting</code>, <code>get_config</code>) is only executed when a client specifically requests that resource URI via <code>resources/read</code>.</p></details><p>* 推导元数据：默认：</p><details class="mcp-en"><summary>英文对照</summary><p>* Inferred Metadata: By default:</p></details><p>*资源名称：取自函数名称 ( <code>get_greeting</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>* Resource Name: Taken from the function name (<code>get_greeting</code>).</p></details><p>* 资源说明：取自函数的剂量。</p><details class="mcp-en"><summary>英文对照</summary><p>* Resource Description: Taken from the function&#39;s docstring.</p></details><h4 id="装饰参数" tabindex="-1">装饰参数 <a class="header-anchor" href="#装饰参数" aria-label="Permalink to &quot;装饰参数&quot;">​</a></h4><p>您可以在 <code>@mcp.resource</code> 装饰符中使用参数自定义资源属性：</p><details class="mcp-en"><summary>英文对照</summary><p>You can customize the resource&#39;s properties using arguments in the <code>@mcp.resource</code> decorator:</p></details><p><code>python</code></p><pre><code>import json
from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DataServer&quot;)

# Example specifying metadata
@mcp.resource(
    uri=&quot;data://app-status&quot;,      # Explicit URI (required)
    name=&quot;ApplicationStatus&quot;,     # Custom name
    description=&quot;Provides the current status of the application.&quot;, # Custom description
    mime_type=&quot;application/json&quot;, # Explicit MIME type
    tags={&quot;monitoring&quot;, &quot;status&quot;}, # Categorization tags
    meta={&quot;version&quot;: &quot;2.1&quot;, &quot;team&quot;: &quot;infrastructure&quot;}  # Custom metadata
)
def get_application_status() -&gt; str:
    &quot;&quot;&quot;Internal function description (ignored if description is provided above).&quot;&quot;&quot;
    return json.dumps({&quot;status&quot;: &quot;ok&quot;, &quot;uptime&quot;: 12345, &quot;version&quot;: &quot;2.1&quot;})</code></pre><h4 id="resource-decorator-arguments" tabindex="-1">@resource Decorator Arguments <a class="header-anchor" href="#resource-decorator-arguments" aria-label="Permalink to &quot;@resource Decorator Arguments&quot;">​</a></h4><p><code>ParamField body=&quot;uri&quot; type=&quot;str&quot; required</code></p><p>资源独有的标识符</p><details class="mcp-en"><summary>英文对照</summary><p>The unique identifier for the resource</p></details><p><code>ParamField body=&quot;name&quot; type=&quot;str | None&quot;</code></p><p>人可读名。 如果未提供，默认为函数名称</p><details class="mcp-en"><summary>英文对照</summary><p>A human-readable name. If not provided, defaults to function name</p></details><p><code>ParamField body=&quot;title&quot; type=&quot;str | None&quot;</code></p><p>资源或模板的可读显示标题</p><details class="mcp-en"><summary>英文对照</summary><p>A human-readable display title for the resource or template</p></details><p><code>ParamField body=&quot;description&quot; type=&quot;str | None&quot;</code></p><p>资源解释。 如果未提供，默认要做字串</p><details class="mcp-en"><summary>英文对照</summary><p>Explanation of the resource. If not provided, defaults to docstring</p></details><p><code>ParamField body=&quot;mime_type&quot; type=&quot;str | None&quot;</code></p><p>指定内容类型。 FastMCP 常推断出类似 <code>text/plain</code> 或 <code>application/json</code> 的默认，但明确性更适合非文本类型</p><details class="mcp-en"><summary>英文对照</summary><p>Specifies the content type. FastMCP often infers a default like <code>text/plain</code> or <code>application/json</code>, but explicit is better for non-text types</p></details><p><code>ParamField body=&quot;tags&quot; type=&quot;set[str] | None&quot;</code></p><p>用于对资源进行分类的一组字符串。 这些可以被服务器使用，在某些情况下，也可以被客户端用来过滤或分组可用的资源。</p><details class="mcp-en"><summary>英文对照</summary><p>A set of strings used to categorize the resource. These can be used by the server and, in some cases, by clients to filter or group available resources.</p></details><p><code>ParamField body=&quot;icons&quot; type=&quot;list[Icon] | None&quot;</code></p><p><strong>引入版本</strong>　2.13.0</p><p>此资源或模板的图标表达式的可选列表。 详细示例见图标</p><details class="mcp-en"><summary>英文对照</summary><p>Optional list of icon representations for this resource or template. See Icons for detailed examples</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/icons.html">图标</a></p><p><code>ParamField body=&quot;annotations&quot; type=&quot;Annotations | dict | None&quot;</code></p><p>一种可选 <code>Annotations</code> 对象或词典，它告诉客户如何使用资源。 见说明。 内容的用意是：用户，助手，或者两者兼有。 资源有多重要，从 <code>0.0</code> (可选)到 <code>1.0</code> (有效需要). 当资源最后一次被修改时，作为ISO 8601倍戳。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional <code>Annotations</code> object or dictionary that tells clients how to use the resource. See Annotations. Who the content is intended for: the user, the assistant, or both. How important the resource is, from <code>0.0</code> (optional) to <code>1.0</code> (effectively required). When the resource was last modified, as an ISO 8601 timestamp.</p></details><p><code>ParamField body=&quot;meta&quot; type=&quot;dict[str, Any] | None&quot;</code></p><p><strong>引入版本</strong>　2.11.0</p><p>资源可选元信息。 此数据作为客户端-侧资源对象的 <code>meta</code> 字段传递给 MCP 客户端，可用于自定义元数据，版本，或其他特定应用程序目的。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional meta information about the resource. This data is passed through to the MCP client as the <code>meta</code> field of the client-side resource object and can be used for custom metadata, versioning, or other application-specific purposes.</p></details><p><code>ParamField body=&quot;version&quot; type=&quot;str | int | None&quot;</code></p><p><strong>引入版本</strong>　3.0.0</p><p>此资源的可选版本标识符。 详情见版本。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional version identifier for this resource. See Versioning for details.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/versioning.html">组件版本管理</a></p><p><code>ParamField body=&quot;auth&quot; type=&quot;AuthCheck | list[AuthCheck] | None&quot;</code></p><p>授权检查调用者必须经过查看和阅读资源。 详情见授权。</p><details class="mcp-en"><summary>英文对照</summary><p>Authorization checks the caller must pass to see and read the resource. See Authorization for details.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/authorization.html">授权</a></p><p><code>ParamField body=&quot;security&quot; type=&quot;ResourceSecurity | None&quot;</code></p><p><strong>引入版本</strong>　4.0.0</p><p>资源模板参数筛选。 服务器的默认 <code>resource_security</code> ; <code>None</code> 关闭放映。 详情请参见Path Security.</p><details class="mcp-en"><summary>英文对照</summary><p>Parameter screening for resource templates. Defaults to the server&#39;s <code>resource_security</code>; <code>None</code> turns screening off. See Path Security for details.</p></details><h4 id="使用方法" tabindex="-1">使用方法 <a class="header-anchor" href="#使用方法" aria-label="Permalink to &quot;使用方法&quot;">​</a></h4><p>对于装饰实例或类方法，使用独立的 <code>@resource</code> 装饰器，并注册约束方法。 见工具：对图案采用方法。</p><details class="mcp-en"><summary>英文对照</summary><p>For decorating instance or class methods, use the standalone <code>@resource</code> decorator and register the bound method. See Tools: Using with Methods for the pattern.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/tools.html">定义工具</a></p><h3 id="返回值" tabindex="-1">返回值 <a class="header-anchor" href="#返回值" aria-label="Permalink to &quot;返回值&quot;">​</a></h3><p>资源函数可以返回这些支持的形状：</p><details class="mcp-en"><summary>英文对照</summary><p>Resource functions can return these supported shapes:</p></details><p>- <code>str</code> :以 <code>TextResourceContents</code> (默认情况下与 <code>mime_type=&quot;text/plain&quot;</code> )发文。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>str</code>: Sent as <code>TextResourceContents</code> (with <code>mime_type=&quot;text/plain&quot;</code> by default).</p></details><p>- <code>bytes</code> : Base64编码后发送为 <code>BlobResourceContents</code> . 您应该指定一个合适的 <code>mime_type</code> (例如， <code>&quot;image/png&quot;</code> , <code>&quot;application/octet-stream&quot;</code> )。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>bytes</code>: Base64 encoded and sent as <code>BlobResourceContents</code>. You should specify an appropriate <code>mime_type</code> (e.g., <code>&quot;image/png&quot;</code>, <code>&quot;application/octet-stream&quot;</code>).</p></details><p>- JSON-内在值 ( <code>dict</code> , <code>list</code> , <code>tuple</code> ，数字，布尔值，或 <code>None</code> ): 序列化为JSON文本，保留资源已申报的MIME类型——除非设置一个类型，否则为 <code>text/plain</code> . 每当客户端依赖内容类型来解析载荷时，都会在装饰器上通过 <code>mime_type=&quot;application/json&quot;</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>- JSON-native values (<code>dict</code>, <code>list</code>, <code>tuple</code>, numbers, booleans, or <code>None</code>): Serialized to JSON text, keeping the resource&#39;s declared MIME type — which is <code>text/plain</code> unless you set one. Pass <code>mime_type=&quot;application/json&quot;</code> on the decorator whenever clients rely on the content type to parse the payload.</p></details><p>- <code>list[ResourceContent]</code> :包含每个项目MIME类型和元数据的多个内容项目。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>list[ResourceContent]</code>: Multiple content items with per-item MIME types and metadata.</p></details><p>- <code>ResourceResult</code> :对内容，MIME类型，以及结果级元数据进行完全控制。 见下文资源结果。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>ResourceResult</code>: Full control over contents, MIME types, and result-level metadata. See ResourceResult below.</p></details><p><strong>说明</strong></p><p>对于不是JSON-native的自定义类，返回一个 <code>ResourceResult</code> ，或者在 <code>ResourceContent</code> 列表中包置值，因此序列化和MIME类型是明确的。</p><details class="mcp-en"><summary>英文对照</summary><p>For custom classes that are not JSON-native, return a <code>ResourceResult</code> or wrap values in a <code>ResourceContent</code> list so serialization and MIME types are explicit.</p></details><h4 id="resourceresult" tabindex="-1">ResourceResult <a class="header-anchor" href="#resourceresult" aria-label="Permalink to &quot;ResourceResult&quot;">​</a></h4><p><strong>引入版本</strong>　3.0.0</p><p><code>ResourceResult</code> 给予你对资源响应的明确控制：多个内容项目，每个项目MIME类型，以及项目和结果层次的元数据。</p><details class="mcp-en"><summary>英文对照</summary><p><code>ResourceResult</code> gives you explicit control over resource responses: multiple content items, per-item MIME types, and metadata at both the item and result level.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.resources import ResourceResult, ResourceContent

mcp = FastMCP()

@mcp.resource(&quot;data://users&quot;)
def get_users() -&gt; ResourceResult:
    return ResourceResult(
        contents=[
            ResourceContent(content=&#39;[{&quot;id&quot;: 1}]&#39;, mime_type=&quot;application/json&quot;),
            ResourceContent(content=&quot;# Users\\n...&quot;, mime_type=&quot;text/markdown&quot;),
        ],
        meta={&quot;total&quot;: 1}
    )</code></pre><p><code>ResourceContent</code> 接受三个字段：</p><details class="mcp-en"><summary>英文对照</summary><p><code>ResourceContent</code> accepts three fields:</p></details><p><code>content</code> - 实际资源内容。 可以是 <code>str</code> (文本内容)或 <code>bytes</code> (二进制内容). 这是将返回客户端的数据。</p><details class="mcp-en"><summary>英文对照</summary><p><code>content</code> - The actual resource content. Can be <code>str</code> (text content) or <code>bytes</code> (binary content). This is the data that will be returned to the client.</p></details><p><code>mime_type</code> - 内容的可选 MIME 类型。 字符串内容默认为 <code>&quot;text/plain&quot;</code> ，二进制内容默认为 <code>&quot;application/octet-stream&quot;</code> .</p><details class="mcp-en"><summary>英文对照</summary><p><code>mime_type</code> - Optional MIME type for the content. Defaults to <code>&quot;text/plain&quot;</code> for string content and <code>&quot;application/octet-stream&quot;</code> for binary content.</p></details><p><code>meta</code> - 将包含在 MCP 响应的 <code>meta</code> 字段中的可选元数据词典。 用于运行时元数据，如内容安全政策头，缓存提示，或其他客户端特定数据。</p><details class="mcp-en"><summary>英文对照</summary><p><code>meta</code> - Optional metadata dictionary that will be included in the MCP response&#39;s <code>meta</code> field. Use this for runtime metadata like Content Security Policy headers, caching hints, or other client-specific data.</p></details><p>对于简单的案例，可以直接通过 <code>str</code> 或 <code>bytes</code> 到 <code>ResourceResult</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>For simple cases, you can pass <code>str</code> or <code>bytes</code> directly to <code>ResourceResult</code>:</p></details><p><code>python</code></p><pre><code>return ResourceResult(&quot;plain text&quot;)           # auto-converts to ResourceContent
return ResourceResult(b&quot;\\x00\\x01\\x02&quot;)         # binary content</code></pre><h4 id="resourceresult-1" tabindex="-1">ResourceResult <a class="header-anchor" href="#resourceresult-1" aria-label="Permalink to &quot;ResourceResult&quot;">​</a></h4><p><code>ParamField body=&quot;contents&quot; type=&quot;str | bytes | list[ResourceContent]&quot; required</code></p><p>内容要返回。 字符串和字节被包在一个单 <code>ResourceContent</code> . 使用列表 <code>ResourceContent</code> 用于多个项目或自定义的 MIME 类型。 结果级元数据，包含在 MCP 响应的 <code>_meta</code> 字段。 可选的每读缓存新鲜度提示，以毫秒计 ( <code>ttl_ms</code> ). 覆盖任何服务器全域 <code>cache_ttl</code> (以秒计). 设定 <code>ttl_ms=0</code> 标记了回应对客户立即的停滞。 这是客户端新鲜度提示，不影响服务器侧 <code>ResponseCachingMiddleware</code> . 即使服务器没有配置 <code>cache_ttl</code> ，也会起作用。 可选的每读缓存范围( <code>&quot;public&quot;</code> 或 <code>&quot;private&quot;</code> ). 说明缓存回复是可在授权背景之间共享( <code>&quot;public&quot;</code> )，还是仅在相同背景范围内共享( <code>&quot;private&quot;</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Content to return. Strings and bytes are wrapped in a single <code>ResourceContent</code>. Use a list of <code>ResourceContent</code> for multiple items or custom MIME types. Result-level metadata, included in the MCP response&#39;s <code>_meta</code> field. Optional per-read cache freshness hint in milliseconds (<code>ttl_ms</code>). Overrides any server-wide <code>cache_ttl</code> (which is in seconds). Setting <code>ttl_ms=0</code> marks the response as immediately stale for clients. This is a client freshness hint only and does not affect server-side <code>ResponseCachingMiddleware</code>. Works even if the server has no <code>cache_ttl</code> configured. Optional per-read cache scope (<code>&quot;public&quot;</code> or <code>&quot;private&quot;</code>). Dictates whether a cached response may be shared across authorization contexts (<code>&quot;public&quot;</code>) or only within the same context (<code>&quot;private&quot;</code>).</p></details><h4 id="resourcecontent" tabindex="-1">ResourceContent <a class="header-anchor" href="#resourcecontent" aria-label="Permalink to &quot;ResourceContent&quot;">​</a></h4><p><code>ParamField body=&quot;content&quot; type=&quot;Any&quot; required</code></p><p>内容数据。 字符串和字节直接通过。 其他类型(dit, list, BaseModel)自动JSON-序列化。 MIME类型。 字符串默认为 <code>text/plain</code> ，字节为 <code>application/octet-stream</code> ，序列对象为 <code>application/json</code> . 此具体内容的项目级元数据。</p><details class="mcp-en"><summary>英文对照</summary><p>The content data. Strings and bytes pass through directly. Other types (dict, list, BaseModel) are automatically JSON-serialized. MIME type. Defaults to <code>text/plain</code> for strings, <code>application/octet-stream</code> for bytes, <code>application/json</code> for serialized objects. Item-level metadata for this specific content.</p></details><h3 id="组件可见度" tabindex="-1">组件可见度 <a class="header-anchor" href="#组件可见度" aria-label="Permalink to &quot;组件可见度&quot;">​</a></h3><p><strong>引入版本</strong>　3.0.0</p><p>您可以控制哪些资源是使用服务器级启用控制为客户端启用的。 残废资源在 <code>list_resources</code> 中不出现，无法读取。</p><details class="mcp-en"><summary>英文对照</summary><p>You can control which resources are enabled for clients using server-level enabled control. Disabled resources don&#39;t appear in <code>list_resources</code> and can&#39;t be read.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;MyServer&quot;)

@mcp.resource(&quot;data://public&quot;, tags={&quot;public&quot;})
def get_public(): return &quot;public&quot;

@mcp.resource(&quot;data://secret&quot;, tags={&quot;internal&quot;})
def get_secret(): return &quot;secret&quot;

# Disable specific resources by key
mcp.disable(names={&quot;data://secret&quot;})

# Disable resources by tag
mcp.disable(tags={&quot;internal&quot;})

# Or use allowlist mode - only enable resources with specific tags
mcp.enable(tags={&quot;public&quot;}, only=True)</code></pre><p>参见全可见度控制API的可见度，包括密钥格式，基于标记的过滤，以及提供者级别的控制。</p><details class="mcp-en"><summary>英文对照</summary><p>See Visibility for the complete visibility control API including key formats, tag-based filtering, and provider-level control.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/visibility.html">组件可见性</a></p><h3 id="访问-mcp-背景" tabindex="-1">访问 MCP 背景 <a class="header-anchor" href="#访问-mcp-背景" aria-label="Permalink to &quot;访问 MCP 背景&quot;">​</a></h3><p><strong>引入版本</strong>　2.2.5</p><p>资源和资源模板可以通过 <code>Context</code> 对象获取额外的 MCP 信息和特性。 要访问它，请在资源函数中添加一个参数，其类型注释为 <code>Context</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Resources and resource templates can access additional MCP information and features through the <code>Context</code> object. To access it, add a parameter to your resource function with a type annotation of <code>Context</code>:</p></details><p><code>python</code></p><pre><code>import json
from fastmcp import FastMCP, Context

mcp = FastMCP(name=&quot;DataServer&quot;)

@mcp.resource(&quot;resource://system-status&quot;)
async def get_system_status(ctx: Context) -&gt; str:
    &quot;&quot;&quot;Provides system status information.&quot;&quot;&quot;
    return json.dumps({
        &quot;status&quot;: &quot;operational&quot;,
        &quot;request_id&quot;: ctx.request_id
    })

@mcp.resource(&quot;resource://{name}/details&quot;)
async def get_details(name: str, ctx: Context) -&gt; str:
    &quot;&quot;&quot;Get details for a specific name.&quot;&quot;&quot;
    return json.dumps({
        &quot;name&quot;: name,
        &quot;accessed_at&quot;: ctx.request_id
    })</code></pre><p>关于背景对象及其全部能力的完整文档，请参见背景文档。</p><details class="mcp-en"><summary>英文对照</summary><p>For full documentation on the Context object and all its capabilities, see the Context documentation.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/context.html">MCP 上下文</a></p><h3 id="同步资源" tabindex="-1">同步资源 <a class="header-anchor" href="#同步资源" aria-label="Permalink to &quot;同步资源&quot;">​</a></h3><p>FastMCP 既支持 <code>async def</code> ，也支持正 <code>def</code> 资源功能。 同步函数在线程池中自动运行，以避免阻断事件环路。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP supports both <code>async def</code> and regular <code>def</code> resource functions. Synchronous functions automatically run in a threadpool to avoid blocking the event loop.</p></details><p>对于I/O-BO操作，协同功能效率更高：</p><details class="mcp-en"><summary>英文对照</summary><p>For I/O-bound operations, async functions are more efficient:</p></details><p><code>python</code></p><pre><code>import aiofiles
from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DataServer&quot;)

@mcp.resource(&quot;file:///app/data/important_log.txt&quot;, mime_type=&quot;text/plain&quot;)
async def read_important_log() -&gt; str:
    &quot;&quot;&quot;Reads content from a specific log file asynchronously.&quot;&quot;&quot;
    try:
        async with aiofiles.open(&quot;/app/data/important_log.txt&quot;, mode=&quot;r&quot;) as f:
            content = await f.read()
        return content
    except FileNotFoundError:
        return &quot;Log file not found.&quot;</code></pre><h3 id="资源类" tabindex="-1">资源类 <a class="header-anchor" href="#资源类" aria-label="Permalink to &quot;资源类&quot;">​</a></h3><p>虽然 <code>@mcp.resource</code> 对于动态内容来说是理想的，但可以直接使用 <code>mcp.add_resource()</code> 和混凝土 <code>Resource</code> 子类来注册预先定义的资源(如静态文件或简单文本).</p><details class="mcp-en"><summary>英文对照</summary><p>While <code>@mcp.resource</code> is ideal for dynamic content, you can directly register pre-defined resources (like static files or simple text) using <code>mcp.add_resource()</code> and concrete <code>Resource</code> subclasses.</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp import FastMCP
from fastmcp.resources import DirectoryResource, FileResource, HttpResource, TextResource

mcp = FastMCP(name=&quot;DataServer&quot;)

# 1. Exposing a static file directly
readme_path = Path(&quot;./README.md&quot;).resolve()
if readme_path.exists():
    # Use a file:// URI scheme
    readme_resource = FileResource(
        uri=f&quot;file://{readme_path.as_posix()}&quot;,
        path=readme_path, # Path to the actual file
        name=&quot;README File&quot;,
        description=&quot;The project&#39;s README.&quot;,
        mime_type=&quot;text/markdown&quot;,
        tags={&quot;documentation&quot;}
    )
    mcp.add_resource(readme_resource)

# 2. Exposing simple, predefined text
notice_resource = TextResource(
    uri=&quot;resource://notice&quot;,
    name=&quot;Important Notice&quot;,
    text=&quot;System maintenance scheduled for Sunday.&quot;,
    tags={&quot;notification&quot;}
)
mcp.add_resource(notice_resource)

# 3. Exposing a directory listing
data_dir_path = Path(&quot;./app_data&quot;).resolve()
if data_dir_path.is_dir():
    data_listing_resource = DirectoryResource(
        uri=&quot;resource://data-files&quot;,
        path=data_dir_path, # Path to the directory
        name=&quot;Data Directory Listing&quot;,
        description=&quot;Lists files available in the data directory.&quot;,
        recursive=False # Set to True to list subdirectories
    )
    mcp.add_resource(data_listing_resource) # Returns JSON list of files

# 4. Serving a web page fetched by the server
page_resource = HttpResource(
    uri=&quot;docs://service-public/f23533&quot;,
    url=&quot;https://entreprendre.service-public.gouv.fr/vosdroits/F23533&quot;,
    name=&quot;Service Public F23533&quot;,
    mime_type=&quot;text/html&quot;,
)
mcp.add_resource(page_resource)</code></pre><p><code>HttpResource</code> 有两个地址。 <code>uri</code> 是资源列表中看到的客户端身份， <code>url</code> 是服务器在客户端读取时获取的。 保持它们不同： MCP 规范保留 <code>https://</code> 客户端可以自行获取的内容的URI，因此在获取的URL上广告，作为 <code>uri</code> 告诉客户端他们不需要你的服务器。 类似 <code>docs://</code> 的定制方案可以明确内容通过服务器来。</p><details class="mcp-en"><summary>英文对照</summary><p><code>HttpResource</code> has two addresses. <code>uri</code> is the identity clients see in the resource list, and <code>url</code> is what the server fetches when a client reads it. Keep them different: the MCP specification reserves <code>https://</code> URIs for content the client can fetch on its own, so advertising the fetched URL as the <code>uri</code> tells clients they don&#39;t need your server for it. A custom scheme like <code>docs://</code> makes it clear the content comes through the server.</p></details><p>共同资源类：</p><details class="mcp-en"><summary>英文对照</summary><p>Common Resource Classes:</p></details><p>- <code>TextResource</code> :用于简单的字符串内容。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>TextResource</code>: For simple string content.</p></details><p>- <code>BinaryResource</code> :用于原始 <code>bytes</code> 内容。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>BinaryResource</code>: For raw <code>bytes</code> content.</p></details><p>- <code>FileResource</code> :从本地文件路径读取内容。 处理文本/二进制模式，编码，以及懒惰的阅读。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>FileResource</code>: Reads content from a local file path. Handles text/binary modes, encoding, and lazy reading.</p></details><p>- <code>HttpResource</code> :当客户端读取时从服务器一侧的HTTP(S)URL获取内容(需要 <code>httpx2</code> ). 宣告 <code>text/*</code> ,JSON,XML, <code>+json</code> ，和 <code>+xml</code> 媒体类型使用HTTP响应字符集返回文本。 默认为 <code>application/json</code> . 其他已声明的媒体类型，包括 <code>image/png</code> 和 <code>application/pdf</code> ，返回包含下载的字节的 MCP blob.</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>HttpResource</code>: Fetches content from an HTTP(S) URL on the server side when a client reads it (requires <code>httpx2</code>). Declared <code>text/*</code>, JSON, XML, <code>+json</code>, and <code>+xml</code> media types return text using the HTTP response charset. The default is <code>application/json</code>. Other declared media types, including <code>image/png</code> and <code>application/pdf</code>, return an MCP blob containing the downloaded bytes.</p></details><p>- <code>DirectoryResource</code> :将文件列在本地目录(returns JSON)中。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>DirectoryResource</code>: Lists files in a local directory (returns JSON).</p></details><p>- ( <code>FunctionResource</code> : <code>@mcp.resource</code> 使用的内类。</p><details class="mcp-en"><summary>英文对照</summary><p>- (<code>FunctionResource</code>: Internal class used by <code>@mcp.resource</code>).</p></details><p>当内容是静态的或直接从文件/URL源出时使用这些，绕过一个专用 Python 函数的需要。</p><details class="mcp-en"><summary>英文对照</summary><p>Use these when the content is static or sourced directly from a file/URL, bypassing the need for a dedicated Python function.</p></details><h3 id="通知" tabindex="-1">通知 <a class="header-anchor" href="#通知" aria-label="Permalink to &quot;通知&quot;">​</a></h3><p><strong>引入版本</strong>　2.9.1</p><p>在服务器或提供者一级添加，删除，启用或禁用资源不会通知连接客户端。 客户在下次列出资源时看到变化。</p><details class="mcp-en"><summary>英文对照</summary><p>Adding, removing, enabling, or disabling resources at the server or provider level does not notify connected clients. Clients see the change the next time they list resources.</p></details><p>要告诉每个客户端聆听资源变化，包括从后台任务中得知，请拨 <code>await mcp.notify_resources_changed()</code> . 它的工作原理类似 <code>notify_tools_changed()</code> ，并且通过 <code>2026-07-28</code> 协议到达客户端。 <code>notify_resource_updated(uri)</code> 对单一资源也做同样的事情，触及那些听那URI的客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>To tell every client listening for resource changes, including from a background task, call <code>await mcp.notify_resources_changed()</code>. It works like <code>notify_tools_changed()</code> and reaches clients on the <code>2026-07-28</code> protocol. <code>notify_resource_updated(uri)</code> does the same for a single resource, reaching clients that listen to that URI.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/tools.html">定义工具</a></p><p>对于握手时代的客户端，处理请求的工具可以通过发送 <code>notifications/resources/list_changed</code> 本身来告诉调用会话。 通知只送达该届会议。</p><details class="mcp-en"><summary>英文对照</summary><p>For handshake-era clients, the tool handling a request can tell the calling session by sending <code>notifications/resources/list_changed</code> itself. The notification reaches only that session.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.context import Context
from mcp_types import ResourceListChangedNotification

mcp = FastMCP(&quot;Server&quot;)

@mcp.tool
async def unlock_extras(ctx: Context) -&gt; str:
    def stats() -&gt; str:
        return &quot;42&quot;

    mcp.resource(&quot;data://stats&quot;)(stats)
    await ctx.send_notification(ResourceListChangedNotification())
    return &quot;Extras unlocked&quot;</code></pre><p>使用 <code>ctx.enable_components()</code> 和 <code>ctx.disable_components()</code> 自动发送这些通知而更改会话的可见度。 见客户通知。</p><details class="mcp-en"><summary>英文对照</summary><p>Session visibility changes made with <code>ctx.enable_components()</code> and <code>ctx.disable_components()</code> send these notifications automatically. See Client Notifications.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/visibility.html">组件可见性</a></p><p>客户端可以使用消息处理器处理这些通知，以自动刷新其资源列表或更新其界面。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients can handle these notifications using a message handler to automatically refresh their resource lists or update their interfaces.</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/notifications.html">通知</a></p><h3 id="说明" tabindex="-1">说明 <a class="header-anchor" href="#说明" aria-label="Permalink to &quot;说明&quot;">​</a></h3><p><strong>引入版本</strong>　2.11.0</p><p>说明告诉客户端应用程序如何使用资源的内容：它是为了谁，它有多重要，它有多新鲜。 他们随资源上市而旅行，因此客户端可以决定显示什么，或者在上下文中包含什么，而不首先阅读资源。</p><details class="mcp-en"><summary>英文对照</summary><p>Annotations tell client applications how to use a resource&#39;s content: who it is for, how much it matters, and how fresh it is. They travel with the resource listing, so clients can decide what to show or include in context without reading the resource first.</p></details><p>带有 <code>annotations</code> 参数 <code>@mcp.resource</code> 的传阅注释，作为词典或 <code>Annotations</code> 对象：</p><details class="mcp-en"><summary>英文对照</summary><p>Pass annotations with the <code>annotations</code> parameter of <code>@mcp.resource</code>, as a dictionary or an <code>Annotations</code> object:</p></details><p><code>python</code></p><pre><code>import json

from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DataServer&quot;)


@mcp.resource(
    &quot;data://config&quot;,
    annotations={
        &quot;audience&quot;: [&quot;assistant&quot;],
        &quot;priority&quot;: 0.9,
        &quot;lastModified&quot;: &quot;2025-01-12T15:00:58Z&quot;,
    },
)
def get_config() -&gt; str:
    &quot;&quot;&quot;Get application configuration.&quot;&quot;&quot;
    return json.dumps({&quot;version&quot;: &quot;1.0&quot;, &quot;debug&quot;: False})</code></pre><p>MCP 规范定义了这些资源说明：</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP specification defines these resource annotations:</p></details><table><tbody><tr><th>注释</th><th>类型</th><th>用途</th></tr><tr><td><code>audience</code></td><td><code>&quot;user&quot;</code> / <code>&quot;assistant&quot;</code> 列表</td><td>内容是给谁的</td></tr><tr><td><code>priority</code></td><td>从0到1</td><td>资源有多重要; <code>1</code> 意味着有效需要， <code>0</code> 完全可选</td></tr><tr><td><code>lastModified</code></td><td>ISO 8601 字符串</td><td>上次修改资源时</td></tr></tbody></table><p>清单外的密钥被删除。 说明是咨询：它们帮助客户介绍资源并确定资源的优先次序，但并不单独执行。</p><details class="mcp-en"><summary>英文对照</summary><p>Keys outside this list are dropped. Annotations are advisory: they help clients present and prioritize resources but enforce nothing on their own.</p></details><h2 id="资源模板" tabindex="-1">资源模板 <a class="header-anchor" href="#资源模板" aria-label="Permalink to &quot;资源模板&quot;">​</a></h2><p>资源模板允许客户端请求其内容取决于嵌入在URI中的参数的资源。 使用相同的 <code>@mcp.resource</code> 装饰符定义模板，但在URI字符串中包含 <code>{parameter_name}</code> 占位符，并在函数签名中添加相应的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Resource Templates allow clients to request resources whose content depends on parameters embedded in the URI. Define a template using the same <code>@mcp.resource</code> decorator, but include <code>{parameter_name}</code> placeholders in the URI string and add corresponding arguments to your function signature.</p></details><p>资源模板与经常资源共享大多数配置选项(名称，描述，mime_type,tags，说明)，但添加定义映射到函数参数的URI参数的能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Resource templates share most configuration options with regular resources (name, description, mime_type, tags, annotations), but add the ability to define URI parameters that map to function parameters.</p></details><p>资源模板为每组独特的参数生成新的资源，这意味着资源可以根据需求动态生成。 例如，如果资源模板 <code>&quot;user://profile/{name}&quot;</code> 被注册， MCP 客户端可以请求 <code>&quot;user://profile/ford&quot;</code> 或 <code>&quot;user://profile/marvin&quot;</code> 将这两个用户配置中的任何一个作为资源检索，而不必单独登记每个资源。</p><details class="mcp-en"><summary>英文对照</summary><p>Resource templates generate a new resource for each unique set of parameters, which means that resources can be dynamically created on-demand. For example, if the resource template <code>&quot;user://profile/{name}&quot;</code> is registered, MCP clients could request <code>&quot;user://profile/ford&quot;</code> or <code>&quot;user://profile/marvin&quot;</code> to retrieve either of those two user profiles as resources, without having to register each resource individually.</p></details><p><strong>提示</strong></p><p>带有 <code>*args</code> 的函数不作为资源模板支持。 然而，与工具和提示不同，资源模板确实支持 <code>kwargs</code> ，因为URI模板定义了具体参数名称，这些参数将被作为关键词参数收集并传递。</p><details class="mcp-en"><summary>英文对照</summary><p>Functions with <code>*args</code> are not supported as resource templates. However, unlike tools and prompts, resource templates do support <code>kwargs</code> because the URI template defines specific parameter names that will be collected and passed as keyword arguments.</p></details><p>以下是一个完整的例子，说明如何定义两个资源模板：</p><details class="mcp-en"><summary>英文对照</summary><p>Here is a complete example that shows how to define two resource templates:</p></details><p><code>python</code></p><pre><code>import json
from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DataServer&quot;)

# Template URI includes {city} placeholder
@mcp.resource(&quot;weather://{city}/current&quot;)
def get_weather(city: str) -&gt; str:
    &quot;&quot;&quot;Provides weather information for a specific city.&quot;&quot;&quot;
    return json.dumps({
        &quot;city&quot;: city.capitalize(),
        &quot;temperature&quot;: 22,
        &quot;condition&quot;: &quot;Sunny&quot;,
        &quot;unit&quot;: &quot;celsius&quot;
    })

# Template with multiple parameters and annotations
@mcp.resource(
    &quot;repos://{owner}/{repo}/info&quot;,
    annotations={&quot;audience&quot;: [&quot;assistant&quot;], &quot;priority&quot;: 0.5},
)
def get_repo_info(owner: str, repo: str) -&gt; str:
    &quot;&quot;&quot;Retrieves information about a GitHub repository.&quot;&quot;&quot;
    return json.dumps({
        &quot;owner&quot;: owner,
        &quot;name&quot;: repo,
        &quot;full_name&quot;: f&quot;{owner}/{repo}&quot;,
        &quot;stars&quot;: 120,
        &quot;forks&quot;: 48
    })</code></pre><p>使用这两个模板，客户端可以请求多种资源：</p><details class="mcp-en"><summary>英文对照</summary><p>With these two templates defined, clients can request a variety of resources:</p></details><p>- <code>weather://london/current</code> 伦敦的返回天气</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>weather://london/current</code> → Returns weather for London</p></details><p>- <code>weather://paris/current</code> 巴黎的返回天气</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>weather://paris/current</code> → Returns weather for Paris</p></details><p>- <code>repos://PrefectHQ/fastmcp/info</code> —— 返回有关省总部/快车库的信息</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>repos://PrefectHQ/fastmcp/info</code> → Returns info about the PrefectHQ/fastmcp repository</p></details><p>- <code>repos://prefecthq/prefect/info</code> —— 有关省长/省长存放处的回文资料</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>repos://prefecthq/prefect/info</code> → Returns info about the prefecthq/prefect repository</p></details><h3 id="rfc-6570-uri-模板" tabindex="-1">RFC 6570 URI 模板 <a class="header-anchor" href="#rfc-6570-uri-模板" aria-label="Permalink to &quot;RFC 6570 URI 模板&quot;">​</a></h3><p>FastMCP 执行 RFC 6570 资源模板的URI模板，提供了定义参数化的URI的标准化方法。 这包括支持简单的扩展，通配符路径参数，以及形式式的查询参数与延续。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP implements RFC 6570 URI Templates for resource templates, providing a standardized way to define parameterized URIs. This includes support for simple expansion, wildcard path parameters, and form-style query parameters with continuation.</p></details><p><a href="https://datatracker.ietf.org/doc/html/rfc6570" target="_blank" rel="noreferrer">RFC 6570 URI Templates</a></p><h4 id="通关卡参数" tabindex="-1">通关卡参数 <a class="header-anchor" href="#通关卡参数" aria-label="Permalink to &quot;通关卡参数&quot;">​</a></h4><p><strong>引入版本</strong>　2.2.4</p><p>资源模板支持能够匹配多个路径段的通配符参数。 标准参数 ( <code>{param}</code> )在解码前匹配单个的URI段，并且不会在请求的URI中跨越字面的&quot;/&quot;边界。 Wildcard参数 ( <code>{param*}</code> )可以捕捉包括鞭打在内的多个段。 Wildcards捕捉所有后续路径段*up直到* URI 模板中定义的部分(无论是字面还是其他参数). 这使得您可以在一个单一的URI模板中拥有多个通配符参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Resource templates support wildcard parameters that can match multiple path segments. Standard parameters (<code>{param}</code>) match a single URI segment before decoding and do not cross literal &quot;/&quot; boundaries in the request URI. Wildcard parameters (<code>{param*}</code>) can capture multiple segments including slashes. Wildcards capture all subsequent path segments *up until* the defined part of the URI template (whether literal or another parameter). This allows you to have multiple wildcard parameters in a single URI template.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DataServer&quot;)


# Standard parameter only matches one segment
@mcp.resource(&quot;files://{filename}&quot;)
def get_file(filename: str) -&gt; str:
    &quot;&quot;&quot;Retrieves a file by name.&quot;&quot;&quot;
    # Will only match files://&lt;single-segment&gt;
    return f&quot;File content for: {filename}&quot;


# Wildcard parameter can match multiple segments
@mcp.resource(&quot;path://{filepath*}&quot;)
def get_path_content(filepath: str) -&gt; str:
    &quot;&quot;&quot;Retrieves content at a specific path.&quot;&quot;&quot;
    # Can match path://docs/server/resources.mdx
    return f&quot;Content at path: {filepath}&quot;


# Mixing standard and wildcard parameters
@mcp.resource(&quot;repo://{owner}/{path*}/template.py&quot;)
def get_template_file(owner: str, path: str) -&gt; dict:
    &quot;&quot;&quot;Retrieves a file from a specific repository and path, but
    only if the resource ends with \`template.py\`&quot;&quot;&quot;
    # Can match repo://PrefectHQ/fastmcp/src/resources/template.py
    return {
        &quot;owner&quot;: owner,
        &quot;path&quot;: path + &quot;/template.py&quot;,
        &quot;content&quot;: f&quot;File at {path}/template.py in {owner}&#39;s repository&quot;
    }</code></pre><p>通配符参数在：</p><details class="mcp-en"><summary>英文对照</summary><p>Wildcard parameters are useful when:</p></details><p>- 使用文件路径或分级数据</p><details class="mcp-en"><summary>英文对照</summary><p>- Working with file paths or hierarchical data</p></details><p>- 创建需要捕捉可变长度路径段的API</p><details class="mcp-en"><summary>英文对照</summary><p>- Creating APIs that need to capture variable-length path segments</p></details><p>- 构建类似于REST API的URL模式</p><details class="mcp-en"><summary>英文对照</summary><p>- Building URL-like patterns similar to REST APIs</p></details><p>注意，与正则参数一样，每个通配符参数在函数签名中仍必须是一个命名参数，所有需要的函数参数必须在URI模板中出现。</p><details class="mcp-en"><summary>英文对照</summary><p>Note that like regular parameters, each wildcard parameter must still be a named parameter in your function signature, and all required function parameters must appear in the URI template.</p></details><h4 id="路径安全" tabindex="-1">路径安全 <a class="header-anchor" href="#路径安全" aria-label="Permalink to &quot;路径安全&quot;">​</a></h4><p><strong>引入版本</strong>　4.0.0</p><p>从请求URI中提取模板参数，并在功能收到之前解码，因此像 <code>../</code> 这样的路径-逆变载荷或绝对路径可以到达一个建立文件系统路径或上游URL的处理器。 FastMCP 在处理器运行前筛选每个模板化资源参数值，这种筛选默认是进行。</p><details class="mcp-en"><summary>英文对照</summary><p>Template parameters are extracted from the request URI and decoded before your function receives them, so a path-traversal payload like <code>../</code> or an absolute path can reach a handler that builds filesystem paths or upstream URLs. FastMCP screens every templated resource&#39;s parameter values before the handler runs, and this screening is on by default.</p></details><p>默认情况下，如果一个参数值 <code>..</code> 路径段会逃脱该值自身的起始深度，如果它看起来像一个绝对路径，或者它包含一个无效的字节，则该参数值会被否决。 被否决的读取会向客户端显示一个干净的&quot;资源找不到&quot;错误，并在调试级别记录原因，因此失败的参数和政策从未在线上透露。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, a parameter value is rejected if its <code>..</code> path segments would escape the value&#39;s own starting depth, if it looks like an absolute path, or if it contains a null byte. A rejected read surfaces a clean &quot;resource not found&quot; error to the client and logs the reason at debug level, so the failing parameter and policy are never revealed on the wire.</p></details><p>横切检查基于组件，并跟踪净深度： <code>..</code> 只有在数值起步点上方爬升时才算计您。 <code>../secret</code> ，一个赤 <code>..</code> ，和 <code>a/../../b</code> 被拒绝; <code>foo/../bar</code> 是允许的，因为它永远不离开起始目录，以及仅仅包含*包含*点的值—— <code>HEAD~3..HEAD</code> , <code>v1..v2</code> , <code>file.tar.gz</code> ，像 <code>.env</code> 一样的点文件——全部通过。 筛选运行在解码值上，因此 <code>..%2F</code> 被捕获与字面相同 <code>../</code> . 此定义相对的逃脱; 将* final* 路径锁定在根目录中仍然是您的处理者的任务(例如 <code>safe_join</code> )，因为只有处理者知道该值的结合内容。</p><details class="mcp-en"><summary>英文对照</summary><p>The traversal check is component-based and tracks net depth: <code>..</code> only counts against you when it climbs above where the value starts. <code>../secret</code>, a bare <code>..</code>, and <code>a/../../b</code> are rejected; <code>foo/../bar</code> is allowed because it never leaves the starting directory, and values that merely *contain* dots — <code>HEAD~3..HEAD</code>, <code>v1..v2</code>, <code>file.tar.gz</code>, dotfiles like <code>.env</code> — all pass. Screening runs on the decoded value, so <code>..%2F</code> is caught the same as a literal <code>../</code>. This bounds relative escapes; anchoring the *final* path inside a root directory is still your handler&#39;s job (for example with <code>safe_join</code>), since only the handler knows what the value is joined to.</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DocsServer&quot;)

DOCS_ROOT = Path(&quot;/srv/docs&quot;)


@mcp.resource(&quot;docs://{path*}&quot;)
def read_doc(path: str) -&gt; str:
    # A request for docs://../secret is rejected before this runs.
    return (DOCS_ROOT / path).read_text(encoding=&quot;utf-8&quot;)</code></pre><h5 id="免责参数" tabindex="-1">免责参数 <a class="header-anchor" href="#免责参数" aria-label="Permalink to &quot;免责参数&quot;">​</a></h5><p>一些参数合法地携带着看起来像曲折的值——一个git ref，一个版本范围，一个不透明的符号。 以姓名豁免他们 <code>ResourceSecurity</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Some parameters legitimately carry values that look like traversal — a git ref, a version range, an opaque token. Exempt them by name with <code>ResourceSecurity</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.resources import ResourceSecurity

mcp = FastMCP(name=&quot;DocsServer&quot;)


@mcp.resource(
    &quot;git://diff/{ref}&quot;,
    security=ResourceSecurity(exempt_params={&quot;ref&quot;}),
)
def git_diff(ref: str) -&gt; str:
    # ref=&quot;HEAD~3..HEAD&quot; is allowed
    ...</code></pre><h5 id="残疾筛选" tabindex="-1">残疾筛选 <a class="header-anchor" href="#残疾筛选" aria-label="Permalink to &quot;残疾筛选&quot;">​</a></h5><p>传球 <code>security=None</code> 关闭单个组件的筛选：</p><details class="mcp-en"><summary>英文对照</summary><p>Pass <code>security=None</code> to turn screening off for a single component:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DocsServer&quot;)


@mcp.resource(&quot;raw://{value}&quot;, security=None)
def raw(value: str) -&gt; str: ...</code></pre><p>或者用 <code>resource_security</code> 设置全服务器默认值，该默认值适用于不设置自身 <code>security</code> 的每一个模板资源：</p><details class="mcp-en"><summary>英文对照</summary><p>Or set a server-wide default with <code>resource_security</code>, which applies to every templated resource that does not set its own <code>security</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.resources import ResourceSecurity

# Relax one check across the whole server:
relaxed = FastMCP(
    name=&quot;DocsServer&quot;,
    resource_security=ResourceSecurity(reject_absolute_paths=False),
)

# Or disable screening entirely across the server:
unscreened = FastMCP(name=&quot;DocsServer&quot;, resource_security=None)</code></pre><p>每个组件 <code>security</code> 总是可以推翻服务器默认值。</p><details class="mcp-en"><summary>英文对照</summary><p>A per-component <code>security</code> always overrides the server default.</p></details><p><strong>警告</strong></p><p>筛选拒绝明显的注射形状，但它不知道您的文件系统根。 当一个参数确定一个真实路径时，仍然对照允许的根解决它，并在读取前确认封隔——筛选和封隔是互补的层。</p><details class="mcp-en"><summary>英文对照</summary><p>Screening rejects the obvious injection shapes, but it does not know your filesystem root. When a parameter determines a real path, still resolve it against an allowed root and confirm containment before reading — screening and containment are complementary layers.</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp import FastMCP
from fastmcp.exceptions import ResourceError

mcp = FastMCP(name=&quot;DocsServer&quot;)
DOCS_ROOT = Path(&quot;docs&quot;).resolve()


@mcp.resource(&quot;docs://{filename}&quot;)
def read_doc(filename: str) -&gt; str:
    requested_path = (DOCS_ROOT / filename).resolve()

    if not requested_path.is_relative_to(DOCS_ROOT) or not requested_path.is_file():
        raise ResourceError(&quot;Document not found&quot;)

    return requested_path.read_text(encoding=&quot;utf-8&quot;)</code></pre><h4 id="查询参数" tabindex="-1">查询参数 <a class="header-anchor" href="#查询参数" aria-label="Permalink to &quot;查询参数&quot;">​</a></h4><p><strong>引入版本</strong>　2.13.0</p><p>FastMCP 支持 RFC 6570 使用窗体样式查询参数 <code>{?param1,param2}</code> 语法。 查询参数提供了一个干净的方法，可以将可选配置传递给资源而不给路径打乱。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP supports RFC 6570 form-style query parameters using the <code>{?param1,param2}</code> syntax. Query parameters provide a clean way to pass optional configuration to resources without cluttering the path.</p></details><p>查询参数必须是可选函数参数(有默认值)，而路径参数映射到所需的函数参数。 这执行一个明确的分隔：所需数据在路径中进行，在查询参数中进行可选配置。</p><details class="mcp-en"><summary>英文对照</summary><p>Query parameters must be optional function parameters (have default values), while path parameters map to required function parameters. This enforces a clear separation: required data goes in the path, optional configuration in query params.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DataServer&quot;)

# Basic query parameters
@mcp.resource(&quot;data://{id}{?format}&quot;)
def get_data(id: str, format: str = &quot;json&quot;) -&gt; str:
    &quot;&quot;&quot;Retrieve data in specified format.&quot;&quot;&quot;
    if format == &quot;xml&quot;:
        return f&quot;&lt;data id=&#39;{id}&#39; /&gt;&quot;
    return f&#39;{{&quot;id&quot;: &quot;{id}&quot;}}&#39;

# Multiple query parameters with type coercion
@mcp.resource(&quot;api://{endpoint}{?version,limit,offset}&quot;)
def call_api(endpoint: str, version: int = 1, limit: int = 10, offset: int = 0) -&gt; dict:
    &quot;&quot;&quot;Call API endpoint with pagination.&quot;&quot;&quot;
    return {
        &quot;endpoint&quot;: endpoint,
        &quot;version&quot;: version,
        &quot;limit&quot;: limit,
        &quot;offset&quot;: offset,
        &quot;results&quot;: fetch_results(endpoint, version, limit, offset)
    }

# Query parameters with wildcards
@mcp.resource(&quot;files://{path*}{?encoding,lines}&quot;)
def read_file(path: str, encoding: str = &quot;utf-8&quot;, lines: int = 100) -&gt; str:
    &quot;&quot;&quot;Read file with optional encoding and line limit.&quot;&quot;&quot;
    return read_file_content(path, encoding, lines)</code></pre><p>示例请求：</p><details class="mcp-en"><summary>英文对照</summary><p>Example requests:</p></details><p>- <code>data://123</code> – 使用默认格式 <code>&quot;json&quot;</code></p><details class="mcp-en"><summary>英文对照</summary><p>- <code>data://123</code> → Uses default format <code>&quot;json&quot;</code></p></details><p>- <code>data://123?format=xml</code> − 使用格式 <code>&quot;xml&quot;</code></p><details class="mcp-en"><summary>英文对照</summary><p>- <code>data://123?format=xml</code> → Uses format <code>&quot;xml&quot;</code></p></details><p>- <code>api://users?version=2&amp;limit=50</code> → <code>version=2, limit=50, offset=0</code></p><p>- <code>files://src/main.py?encoding=ascii&amp;lines=50</code> −自定义编码和线条限制</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>files://src/main.py?encoding=ascii&amp;lines=50</code> → Custom encoding and line limit</p></details><p>FastMCP 根据函数的类型提示( <code>int</code> , <code>float</code> , <code>bool</code> , <code>str</code> )，自动将查询参数字符串值强制到正确的类型。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP automatically coerces query parameter string values to the correct types based on your function&#39;s type hints (<code>int</code>, <code>float</code>, <code>bool</code>, <code>str</code>).</p></details><p>RFC 6570 查询续作， <code>{¶m}</code> ，以与 <code>{?param}</code> 相同的方式宣布查询参数。 为其他工具编写的模板经常以这种方式将查询分割，如 <code>data://items{?page}{&amp;size}</code> , FastMCP 读 <code>data://items?page=2&amp;size=5</code> 为 <code>page=2, size=5</code> . 另一边 RFC 6570 三级操作员( <code>{+var}</code> , <code>{#var}</code> , <code>{.var}</code> , <code>{/var}</code> , <code>{;var}</code> )和设置扩展( <code>{a,b}</code> )不支持，使用一个模板在创建时会引发错误。</p><details class="mcp-en"><summary>英文对照</summary><p>RFC 6570 query continuation, <code>{¶m}</code>, declares query parameters the same way as <code>{?param}</code>. Templates written for other tools often split the query this way, as in <code>data://items{?page}{&amp;size}</code>, and FastMCP reads <code>data://items?page=2&amp;size=5</code> into <code>page=2, size=5</code>. The other RFC 6570 level-3 operators (<code>{+var}</code>, <code>{#var}</code>, <code>{.var}</code>, <code>{/var}</code>, <code>{;var}</code>) and set expansion (<code>{a,b}</code>) are not supported, and a template that uses one raises an error when it is created.</p></details><p>可重复查询参数：</p><details class="mcp-en"><summary>英文对照</summary><p>Repeatable query parameters:</p></details><p>A plain <code>{?param}</code> 是一个单一的值——如果客户端重复了密钥，则只使用第一个值。 要接受列表，请添加 RFC 6570 爆炸修改器 <code>*</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>A plain <code>{?param}</code> is a single value — if a client repeats the key, only the first value is used. To accept a list, add the RFC 6570 explode modifier <code>*</code>:</p></details><p><code>python</code></p><pre><code>@mcp.resource(&quot;items://{category}{?tags*}&quot;)
def search(category: str, tags: list[str] | None = None) -&gt; dict:
    return {&quot;category&quot;: category, &quot;tags&quot;: tags or []}</code></pre><p>- <code>items://books</code> → <code>tags=[]</code></p><p>- <code>items://books?tags=alpha</code> → <code>tags=[&quot;alpha&quot;]</code></p><p>- <code>items://books?tags=alpha&amp;tags=beta</code> → <code>tags=[&quot;alpha&quot;, &quot;beta&quot;]</code></p><p>单值仍然作为单元素列表运抵，因此参数类型稳定。 宣告一个参数，这个参数可以只**成为列表，而无需该列表 <code>*</code> ，在创建模板时会引发错误。 也接受一个scalar( <code>str | list[str] | None</code> )的参数被单独留下——它仍然作为平原 <code>{?param}</code> 起作用。</p><details class="mcp-en"><summary>英文对照</summary><p>A single value still arrives as a one-element list, so the parameter&#39;s type is stable. Declaring a parameter that can *only* be a list without the <code>*</code> raises an error when the template is created. A parameter that also accepts a scalar (<code>str | list[str] | None</code>) is left alone — it still works as a plain <code>{?param}</code>.</p></details><p>URI碎片( <code>#section</code> )不是资源身份的一部分。 FastMCP 在匹配前将其降低，因此 <code>data://42?format=json#top</code> 输出 <code>id=&quot;42&quot;</code> 和 <code>format=&quot;json&quot;</code> . 包含字面 <code>#</code> 的模板与完整的URI匹配，包含碎片。</p><details class="mcp-en"><summary>英文对照</summary><p>A URI fragment (<code>#section</code>) is not part of the resource identity. FastMCP drops it before matching, so <code>data://42?format=json#top</code> yields <code>id=&quot;42&quot;</code> and <code>format=&quot;json&quot;</code>. A template that contains a literal <code>#</code> is matched against the full URI, fragment included.</p></details><p>需要的查询参数：</p><details class="mcp-en"><summary>英文对照</summary><p>Required query parameters:</p></details><p>A <code>{?param}</code> 块总是可选的。 当一个资源没有查询值无法读取时，将查询写成文字文字写入模板，并将值放入的正则占位符。 占位符然后表现为路径参数：它映射到一个需要的函数参数，没有该键的URI与模板不匹配。</p><details class="mcp-en"><summary>英文对照</summary><p>A <code>{?param}</code> block is always optional. When a resource cannot be read without a query value, write the query into the template as literal text and put a regular placeholder where the value goes. The placeholder then behaves like a path parameter: it maps to a required function parameter, and a URI without that key does not match the template.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(name=&quot;SearchServer&quot;)

@mcp.resource(&quot;search://items?q={q}&quot;)
def search_items(q: str) -&gt; str:
    &quot;&quot;&quot;Search items by a required query.&quot;&quot;&quot;
    return f&quot;Results for {q}&quot;</code></pre><p>阅读 <code>search://items?q=shoes</code> 调用 <code>search_items(&quot;shoes&quot;)</code> . 值会运行到下一个 <code>&amp;</code> ，并且可能是空的或包含 <code>/</code> ，所以 <code>search://items?q=</code> 传递一个空的字符串。 属于该值的 <code>&amp;</code> 必须被%- 编码。 只有模板中写入的密钥被接受： <code>search://items?q=shoes&amp;page=2</code> 不匹配，所以当资源需要第二个密钥时，在模板中加入 <code>&amp;page={page}</code> . 键必须按模板写出的顺序出现。 字面查询不能与同一模板中的 <code>{?param}</code> 块合并。</p><details class="mcp-en"><summary>英文对照</summary><p>Reading <code>search://items?q=shoes</code> calls <code>search_items(&quot;shoes&quot;)</code>. The value runs up to the next <code>&amp;</code> and may be empty or contain <code>/</code>, so <code>search://items?q=</code> passes an empty string. An <code>&amp;</code> that belongs to the value must be percent-encoded. Only the keys written in the template are accepted: <code>search://items?q=shoes&amp;page=2</code> does not match, so add <code>&amp;page={page}</code> to the template when the resource needs a second key. Keys must appear in the order the template writes them. A literal query cannot be combined with a <code>{?param}</code> block in the same template.</p></details><p>查询参数对隐藏默认值：</p><details class="mcp-en"><summary>英文对照</summary><p>Query parameters vs. hidden defaults:</p></details><p>查询参数向客户端暴露可选配置。 要完全隐藏客户端的可选参数( 总是使用默认)，请从 URI 模板中略去：</p><details class="mcp-en"><summary>英文对照</summary><p>Query parameters expose optional configuration to clients. To hide optional parameters from clients entirely (always use defaults), simply omit them from the URI template:</p></details><p><code>python</code></p><pre><code># Clients CAN override max_results via query string
@mcp.resource(&quot;search://{query}{?max_results}&quot;)
def search_configurable(query: str, max_results: int = 10) -&gt; dict:
    return {&quot;query&quot;: query, &quot;limit&quot;: max_results}

# Clients CANNOT override max_results (not in URI template)
@mcp.resource(&quot;search://{query}&quot;)
def search_fixed(query: str, max_results: int = 10) -&gt; dict:
    return {&quot;query&quot;: query, &quot;limit&quot;: max_results}</code></pre><h3 id="模板参数规则" tabindex="-1">模板参数规则 <a class="header-anchor" href="#模板参数规则" aria-label="Permalink to &quot;模板参数规则&quot;">​</a></h3><p><strong>引入版本</strong>　2.2.0</p><p>FastMCP 在创建资源模板时执行这些验证规则：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP enforces these validation rules when creating resource templates:</p></details><p>1. 必须在 URI 路径模板中显示必要的函数参数(没有默认值)</p><details class="mcp-en"><summary>英文对照</summary><p>1. Required function parameters (no default values) must appear in the URI path template</p></details><p>2. 查询参数( 指定为 <code>{?param}</code> 语法)必须为带有默认值的可选函数参数</p><details class="mcp-en"><summary>英文对照</summary><p>2. Query parameters (specified with <code>{?param}</code> syntax) must be optional function parameters with default values</p></details><p>3. 全部 URI 模板参数( 路径和查询)必须作为函数参数存在</p><details class="mcp-en"><summary>英文对照</summary><p>3. All URI template parameters (path and query) must exist as function parameters</p></details><p>4. 只能是列表的查询参数必须使用爆炸修改器 ( <code>{?param*}</code> )</p><details class="mcp-en"><summary>英文对照</summary><p>4. Query parameters that can only be a list must use the explode modifier (<code>{?param*}</code>)</p></details><p>可选函数参数(那些有默认值的参数)可以是：</p><details class="mcp-en"><summary>英文对照</summary><p>Optional function parameters (those with default values) can be:</p></details><p>-作为查询参数( <code>{?param}</code> )包含 - 客户端可以通过查询字符串覆盖</p><details class="mcp-en"><summary>英文对照</summary><p>- Included as query parameters (<code>{?param}</code>) - clients can override via query string</p></details><p>-从 URI 模板中发件 - 总是使用默认值，而不是对客户端公开</p><details class="mcp-en"><summary>英文对照</summary><p>- Omitted from URI template - always uses default value, not exposed to clients</p></details><p>- 用于替代路径模板 - 使多种方式能够访问同一资源</p><details class="mcp-en"><summary>英文对照</summary><p>- Used in alternative path templates - enables multiple ways to access the same resource</p></details><p>一个路径参数可能不止一次出现，如 RFC 6570 允许。 类似 <code>data://{tenant}/reports/{tenant}</code> 的模板只有在每次发生都持有相同值时才匹配URI，函数一次收到该值。 发生可能混合修饰符，如 <code>data://{tenant*}/{tenant}</code> ，其中每个都遵循自己的匹配规则。</p><details class="mcp-en"><summary>英文对照</summary><p>A path parameter may appear more than once, as RFC 6570 allows. A template like <code>data://{tenant}/reports/{tenant}</code> matches a URI only when every occurrence holds the same value, and the function receives that value once. Occurrences may mix modifiers, as in <code>data://{tenant*}/{tenant}</code>, where each one follows its own matching rule.</p></details><p>一个函数的多个模板：</p><details class="mcp-en"><summary>英文对照</summary><p>Multiple templates for one function:</p></details><p>通过手动应用装饰器来创建多个通过不同的URI模式来公开相同函数的资源模板：</p><details class="mcp-en"><summary>英文对照</summary><p>Create multiple resource templates that expose the same function through different URI patterns by manually applying decorators:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(name=&quot;DataServer&quot;)

# Define a user lookup function that can be accessed by different identifiers
def lookup_user(name: str | None = None, email: str | None = None) -&gt; dict:
    &quot;&quot;&quot;Look up a user by either name or email.&quot;&quot;&quot;
    if email:
        return find_user_by_email(email)  # pseudocode
    elif name:
        return find_user_by_name(name)  # pseudocode
    else:
        return {&quot;error&quot;: &quot;No lookup parameters provided&quot;}

# Manually apply multiple decorators to the same function
mcp.resource(&quot;users://email/{email}&quot;)(lookup_user)
mcp.resource(&quot;users://name/{name}&quot;)(lookup_user)</code></pre><p>现在一个LLM或客户端可以以两种不同的方式获取用户信息：</p><details class="mcp-en"><summary>英文对照</summary><p>Now an LLM or client can retrieve user information in two different ways:</p></details><p>- <code>users://email/alice@example.com</code> –通过电子邮件查询用户( 名称=无)</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>users://email/alice@example.com</code> → Looks up user by email (with name=None)</p></details><p>- <code>users://name/Bob</code> –按名称查查用户( 带有电子邮件=无)</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>users://name/Bob</code> → Looks up user by name (with email=None)</p></details><p>这种方法允许一个单一的功能以多种铀RI模式注册，同时保持执行的清洁和直截了当。</p><details class="mcp-en"><summary>英文对照</summary><p>This approach allows a single function to be registered with multiple URI patterns while keeping the implementation clean and straightforward.</p></details><p>模板提供了一种强大的方法，可以按照RIST相似的原则，公开参数化的数据访问点。</p><details class="mcp-en"><summary>英文对照</summary><p>Templates provide a powerful way to expose parameterized data access points following REST-like principles.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p><strong>引入版本</strong>　2.4.1</p><p>如果资源函数遇到错误，可以提高标准 Python 例外( <code>ValueError</code> , <code>TypeError</code> , <code>FileNotFoundError</code> ，自定义例外等)或 FastMCP <code>ResourceError</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>If your resource function encounters an error, you can raise a standard Python exception (<code>ValueError</code>, <code>TypeError</code>, <code>FileNotFoundError</code>, custom exceptions, etc.) or a FastMCP <code>ResourceError</code>.</p></details><p>默认情况下，所有例外(包括其细节)都会被登录，并转换成 MCP 错误响应，以发送回客户端LLM. 这有助于LLM理解失败并作出适当的反应。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, all exceptions (including their details) are logged and converted into an MCP error response to be sent back to the client LLM. This helps the LLM understand failures and react appropriately.</p></details><p>为了安全起见，如果想掩盖内部错误细节，可以：</p><details class="mcp-en"><summary>英文对照</summary><p>If you want to mask internal error details for security reasons, you can:</p></details><p>1. 创建您的 <code>FastMCP</code> 实例时使用 <code>mask_error_details=True</code> 参数：</p><details class="mcp-en"><summary>英文对照</summary><p>1. Use the <code>mask_error_details=True</code> parameter when creating your <code>FastMCP</code> instance:</p></details><p><code>python</code></p><pre><code>mcp = FastMCP(name=&quot;SecureServer&quot;, mask_error_details=True)</code></pre><p>2. 或者使用 <code>ResourceError</code> 来明确控制向客户发送哪些错误信息：</p><details class="mcp-en"><summary>英文对照</summary><p>2. Or use <code>ResourceError</code> to explicitly control what error information is sent to clients:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.exceptions import ResourceError

mcp = FastMCP(name=&quot;DataServer&quot;)

@mcp.resource(&quot;resource://safe-error&quot;)
def fail_with_details() -&gt; str:
    &quot;&quot;&quot;This resource provides detailed error information.&quot;&quot;&quot;
    # ResourceError contents are always sent back to clients,
    # regardless of mask_error_details setting
    raise ResourceError(&quot;Unable to retrieve data: file not found&quot;)

@mcp.resource(&quot;resource://masked-error&quot;)
def fail_with_masked_details() -&gt; str:
    &quot;&quot;&quot;This resource masks internal error details when mask_error_details=True.&quot;&quot;&quot;
    # This message would be masked if mask_error_details=True
    raise ValueError(&quot;Sensitive internal file path: /etc/secrets.conf&quot;)

@mcp.resource(&quot;data://{id}&quot;)
def get_data_by_id(id: str) -&gt; dict:
    &quot;&quot;&quot;Template resources also support the same error handling pattern.&quot;&quot;&quot;
    if id == &quot;secure&quot;:
        raise ValueError(&quot;Cannot access secure data&quot;)
    elif id == &quot;missing&quot;:
        raise ResourceError(&quot;Data ID &#39;missing&#39; not found in database&quot;)
    return {&quot;id&quot;: id, &quot;value&quot;: &quot;data&quot;}</code></pre><p>当 <code>mask_error_details=True</code> 时，只有 <code>ResourceError</code> 的错误消息会包含细节，其他例外会转换成通用消息。</p><details class="mcp-en"><summary>英文对照</summary><p>When <code>mask_error_details=True</code>, only error messages from <code>ResourceError</code> will include details, other exceptions will be converted to a generic message.</p></details><h2 id="请求输入" tabindex="-1">请求输入 <a class="header-anchor" href="#请求输入" aria-label="Permalink to &quot;请求输入&quot;">​</a></h2><p>一个资源或资源模板可以在客户端制作内容之前询问信息。 在 MCP 2026-07-28 连接上，返回一个 <code>InputRequiredResult</code> 描述你需要的东西;客户端回答并重新发布 <code>resources/read</code> ，你的功能在 <code>ctx.input_responses</code> 上再次运行。 完整的图案请参见征询输入。</p><details class="mcp-en"><summary>英文对照</summary><p>A resource or resource template can ask the client for information before it produces content. On an MCP 2026-07-28 connection, return an <code>InputRequiredResult</code> describing what you need; the client answers and re-issues the <code>resources/read</code>, and your function runs again with the answer on <code>ctx.input_responses</code>. See Elicitation for the full pattern.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/elicitation.html">向用户征询输入</a></p><h2 id="服务器行为" tabindex="-1">服务器行为 <a class="header-anchor" href="#服务器行为" aria-label="Permalink to &quot;服务器行为&quot;">​</a></h2><h3 id="复制资源" tabindex="-1">复制资源 <a class="header-anchor" href="#复制资源" aria-label="Permalink to &quot;复制资源&quot;">​</a></h3><p><strong>引入版本</strong>　2.1.0</p><p>您可以配置 FastMCP 服务器如何处理两次试图注册同一资源或模板的尝试。 身份是组件的类，URI，和版本一起，所以一个资源的两个版本共存，只有精确的重复拼接。 <code>on_duplicate</code> 设置涵盖了每个组件类型，因此适用于资源和模板，同时与工具和提示。</p><details class="mcp-en"><summary>英文对照</summary><p>You can configure how the FastMCP server handles attempts to register the same resource or template twice. Identity is the component&#39;s type, URI, and version together, so two versions of one resource coexist and only an exact repeat collides. The <code>on_duplicate</code> setting covers every component type, so it applies to resources and templates alongside tools and prompts.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(
    name=&quot;ResourceServer&quot;,
    on_duplicate=&quot;error&quot; # Raise an error on an exact duplicate
)

@mcp.resource(&quot;data://config&quot;)
def get_config_v1(): return {&quot;version&quot;: 1}

# This registration attempt will raise a ValueError because
# &quot;data://config&quot; is already registered and the behavior is &quot;error&quot;.
# @mcp.resource(&quot;data://config&quot;)
# def get_config_v2(): return {&quot;version&quot;: 2}</code></pre><p>重复行为选项有：</p><details class="mcp-en"><summary>英文对照</summary><p>The duplicate behavior options are:</p></details><p>- <code>&quot;warn&quot;</code> (默认):记录一个警告，而新资源/模板取代旧资源/模板。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>&quot;warn&quot;</code> (default): Logs a warning, and the new resource/template replaces the old one.</p></details><p>- <code>&quot;error&quot;</code> :提出 <code>ValueError</code> ，防止重复登记。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>&quot;error&quot;</code>: Raises a <code>ValueError</code>, preventing the duplicate registration.</p></details><p>- <code>&quot;replace&quot;</code> :静悄悄地用新的资源取代现有资源/模板。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>&quot;replace&quot;</code>: Silently replaces the existing resource/template with the new one.</p></details><p>- <code>&quot;ignore&quot;</code> :保留原始资源/调制版，忽略新注册尝试。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>&quot;ignore&quot;</code>: Keeps the original resource/template and ignores the new registration attempt.</p></details><h2 id="版本管理" tabindex="-1">版本管理 <a class="header-anchor" href="#版本管理" aria-label="Permalink to &quot;版本管理&quot;">​</a></h2><p><strong>引入版本</strong>　3.0.0</p><p>资源和资源模板支持版本化，允许您在同一URI下维持多个执行，而客户端则自动接收最高版本。 版本比较、检索和迁移模式的完整文件见版本。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources and resource templates support versioning, allowing you to maintain multiple implementations under the same URI while clients automatically receive the highest version. See Versioning for complete documentation on version comparison, retrieval, and migration patterns.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/versioning.html">组件版本管理</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,418)])])}const h=t(r,[["render",c]]);export{l as __pageData,h as default};
