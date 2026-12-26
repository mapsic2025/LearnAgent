import{_ as t,o,c as a,a2 as c}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"调用工具","description":"","frontmatter":{"title":"调用工具","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/clients/tools.md","filePath":"mcp/fastmcp/clients/tools.md"}'),s={name:"mcp/fastmcp/clients/tools.md"};function r(n,e,d,l,i,u){return o(),a("div",null,[...e[0]||(e[0]=[c(`<h1 id="调用工具" tabindex="-1">调用工具 <a class="header-anchor" href="#调用工具" aria-label="Permalink to &quot;调用工具&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/tools.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/clients/tools" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>执行服务器侧工具并处理结构化结果。</p><details class="mcp-en"><summary>英文对照</summary><p>Execute server-side tools and handle structured results.</p></details><p><strong>引入版本</strong>　2.0.0</p><p>当需要执行服务器侧功能并处理其结果时使用此功能。</p><details class="mcp-en"><summary>英文对照</summary><p>Use this when you need to execute server-side functions and process their results.</p></details><p>工具是被 MCP 服务器提供的可执行函数。 客户端的 <code>list_tools()</code> 方法发现了服务器提供的内容， <code>call_tool()</code> 执行一个有参数和返回结构化结果的按名称命名的工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools are executable functions exposed by MCP servers. The client&#39;s <code>list_tools()</code> method discovers what a server offers, and <code>call_tool()</code> executes a tool by name with arguments and returns structured results.</p></details><h2 id="发现工具" tabindex="-1">发现工具 <a class="header-anchor" href="#发现工具" aria-label="Permalink to &quot;发现工具&quot;">​</a></h2><p><code>list_tools()</code> 返回服务器广告中作为 <code>mcp_types.Tool</code> 对象列表的每一个工具，每个工具都带有工具的名称，描述，以及JSON <code>input_schema</code> . 它自动跟随页纹，所以结果就是完整的目录。</p><details class="mcp-en"><summary>英文对照</summary><p><code>list_tools()</code> returns every tool the server advertises as a list of <code>mcp_types.Tool</code> objects, each carrying the tool&#39;s name, description, and JSON <code>input_schema</code>. It follows pagination automatically, so the result is the complete catalog.</p></details><p><code>python</code></p><pre><code>async with client:
    tools = await client.list_tools()
    for tool in tools:
        print(tool.name, tool.description)
        print(tool.input_schema)</code></pre><p>服务器可以在连接打开时更改其目录，并以 <code>notifications/tools/list_changed</code> 通知通知客户端;新调用 <code>list_tools()</code> 反映新集。 参见对该通知作出反应的通知。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers can change their catalog while the connection is open and notify the client with a <code>notifications/tools/list_changed</code> notification; a fresh <code>list_tools()</code> call reflects the new set. See Notifications for reacting to that notification.</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/notifications.html">通知</a></p><p>对于大型目录的逐页控制， <code>list_tools_mcp()</code> 返回一个未选 <code>ListToolsResult</code> 接受一次，接受 <code>cursor</code> 调自上一页 <code>next_cursor</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>For page-by-page control over large catalogs, <code>list_tools_mcp()</code> returns one raw <code>ListToolsResult</code> at a time and accepts the <code>cursor</code> from the previous page&#39;s <code>next_cursor</code>.</p></details><p><code>python</code></p><pre><code>async with client:
    page = await client.list_tools_mcp()
    while page.next_cursor is not None:
        page = await client.list_tools_mcp(cursor=page.next_cursor)</code></pre><p>两种方法都接受 <code>cache_mode</code> 在客户端以响应缓存构建时的论证。</p><details class="mcp-en"><summary>英文对照</summary><p>Both methods accept a <code>cache_mode</code> argument when the client was built with a response cache.</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/client.html">FastMCP 客户端</a></p><h2 id="基本执行" tabindex="-1">基本执行 <a class="header-anchor" href="#基本执行" aria-label="Permalink to &quot;基本执行&quot;">​</a></h2><p><code>python</code></p><pre><code>async with client:
    result = await client.call_tool(&quot;add&quot;, {&quot;a&quot;: 5, &quot;b&quot;: 3})
    # result -&gt; CallToolResult with structured and unstructured data

    # Access structured data (automatically deserialized)
    print(result.data)  # 8

    # Access traditional content blocks
    print(result.content[0].text)  # &quot;8&quot;</code></pre><p>辩才经为字典。 对于多服务器客户端，工具名称会自动与服务器名称(例如 <code>weather_get_forecast</code> ，用于 <code>weather</code> 服务器上一个名为 <code>get_forecast</code> 的工具)一起被前缀。</p><details class="mcp-en"><summary>英文对照</summary><p>Arguments are passed as a dictionary. For multi-server clients, tool names are automatically prefixed with the server name (e.g., <code>weather_get_forecast</code> for a tool named <code>get_forecast</code> on the <code>weather</code> server).</p></details><h2 id="执行选项" tabindex="-1">执行选项 <a class="header-anchor" href="#执行选项" aria-label="Permalink to &quot;执行选项&quot;">​</a></h2><p><code>call_tool()</code> 方法支持超时控制和进度监测：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>call_tool()</code> method supports timeout control and progress monitoring:</p></details><p><code>python</code></p><pre><code>async with client:
    # With timeout (aborts if execution takes longer than 2 seconds)
    result = await client.call_tool(
        &quot;long_running_task&quot;,
        {&quot;param&quot;: &quot;value&quot;},
        timeout=2.0
    )

    # With progress handler
    result = await client.call_tool(
        &quot;long_running_task&quot;,
        {&quot;param&quot;: &quot;value&quot;},
        progress_handler=my_progress_handler
    )</code></pre><h3 id="处理超时" tabindex="-1">处理超时 <a class="header-anchor" href="#处理超时" aria-label="Permalink to &quot;处理超时&quot;">​</a></h3><p>当一个调用超过其 <code>timeout</code> 时，客户端用 JSON-RPC 代码 <code>REQUEST_TIMEOUT</code> 提出 <code>MCPError</code> . <code>ToolError</code> 被保留给失败工具本身报告。 获取 <code>MCPError</code> ，检查代码，并重新提出其他错误：</p><details class="mcp-en"><summary>英文对照</summary><p>When a call exceeds its <code>timeout</code>, the client raises <code>MCPError</code> with the JSON-RPC code <code>REQUEST_TIMEOUT</code>. <code>ToolError</code> is reserved for failures the tool itself reports. Catch <code>MCPError</code>, check the code, and re-raise other errors:</p></details><p><code>python</code></p><pre><code>from mcp import MCPError
from mcp_types import REQUEST_TIMEOUT

async with client:
    try:
        result = await client.call_tool(&quot;long_running_task&quot;, timeout=2.0)
    except MCPError as exc:
        if exc.code != REQUEST_TIMEOUT:
            raise
        print(f&quot;Timed out: {exc.message}&quot;)</code></pre><p><code>Client(..., timeout=2.0)</code> 设置每个请求的默认超时。 一次调用 <code>timeout</code> 就超过它。</p><details class="mcp-en"><summary>英文对照</summary><p><code>Client(..., timeout=2.0)</code> sets a default timeout for every request. A per-call <code>timeout</code> overrides it.</p></details><h2 id="结构化结果" tabindex="-1">结构化结果 <a class="header-anchor" href="#结构化结果" aria-label="Permalink to &quot;结构化结果&quot;">​</a></h2><p><strong>引入版本</strong>　2.10.0</p><p>工具执行返回 a <code>CallToolResult</code> 对象。 <code>.data</code> 属性提供全水合 Python 对象，包括日期时间和UUID等复杂类型，从服务器输出的图案重建。</p><details class="mcp-en"><summary>英文对照</summary><p>Tool execution returns a <code>CallToolResult</code> object. The <code>.data</code> property provides fully hydrated Python objects including complex types like datetimes and UUIDs, reconstructed from the server&#39;s output schema.</p></details><p>Pydantic 模型可以将命名字段与打入的额外属性结合起来。 客户端保留了 <code>.data</code> 中这些额外的字段，并使用广告的计数法，包括嵌入对象和列表中水合其值。</p><details class="mcp-en"><summary>英文对照</summary><p>Pydantic models can combine named fields with typed additional properties. The client retains those additional fields in <code>.data</code> and hydrates their values using the advertised schema, including inside nested objects and lists.</p></details><p>从 <code>anyOf</code> , <code>oneOf</code> ，或 <code>allOf</code> ，如 Pydantic 歧视的结合，所建输出计划也水化： <code>anyOf</code> , <code>oneOf</code> 成为分支类型的结合， <code>allOf</code> 与合并的域成为一类。</p><details class="mcp-en"><summary>英文对照</summary><p>Output schemas built from <code>anyOf</code>, <code>oneOf</code>, or <code>allOf</code>, such as a Pydantic discriminated union, are hydrated too: <code>anyOf</code> and <code>oneOf</code> become a union of the branch types, and <code>allOf</code> becomes one type with the merged fields.</p></details><p><strong>说明</strong></p><p>升级到4.3:在4.3之前，一个其输出计划使用 <code>oneOf</code> 或 <code>allOf</code> 的工具在 <code>.data</code> 中返回了一个平原 <code>dict</code> . 它现在返回一个已打出的对象，如同 <code>anyOf</code> 已经这样做，所以 <code>result.data[&quot;value&quot;]</code> 变成 <code>result.data.value</code> . 生JSON在 <code>.structured_content</code> 中仍作为词典提供。</p><details class="mcp-en"><summary>英文对照</summary><p>Upgrading to 4.3: before 4.3, a tool whose output schema used <code>oneOf</code> or <code>allOf</code> returned a plain <code>dict</code> in <code>.data</code>. It now returns a typed object, as <code>anyOf</code> already did, so <code>result.data[&quot;value&quot;]</code> becomes <code>result.data.value</code>. The raw JSON is still available as a dictionary in <code>.structured_content</code>.</p></details><p><code>python</code></p><pre><code>from datetime import datetime
from uuid import UUID

async with client:
    result = await client.call_tool(&quot;get_weather&quot;, {&quot;city&quot;: &quot;London&quot;})

    # FastMCP reconstructs complete Python objects
    weather = result.data
    print(f&quot;Temperature: {weather.temperature}C at {weather.timestamp}&quot;)

    # Complex types are properly deserialized
    assert isinstance(weather.timestamp, datetime)
    assert isinstance(weather.station_id, UUID)

    # Raw structured JSON is also available
    print(f&quot;Raw JSON: {result.structured_content}&quot;)</code></pre><h4 id="调用工具后遗症属性" tabindex="-1">调用工具后遗症属性 <a class="header-anchor" href="#调用工具后遗症属性" aria-label="Permalink to &quot;调用工具后遗症属性&quot;">​</a></h4><p><code>ResponseField name=&quot;.data&quot; type=&quot;Any&quot;</code></p><p>完全水合 Python 具有复杂类型支持的对象(日期时间，UUID，自定义类). FastMCP 独家。</p><details class="mcp-en"><summary>英文对照</summary><p>Fully hydrated Python objects with complex type support (datetimes, UUIDs, custom classes). FastMCP exclusive.</p></details><p><code>ResponseField name=&quot;.content&quot; type=&quot;list[mcp_types.ContentBlock]&quot;</code></p><p>标准 MCP 内容块 ( <code>TextContent</code> , <code>ImageContent</code> , <code>AudioContent</code> 等).</p><details class="mcp-en"><summary>英文对照</summary><p>Standard MCP content blocks (<code>TextContent</code>, <code>ImageContent</code>, <code>AudioContent</code>, etc.).</p></details><p><code>ResponseField name=&quot;.structured_content&quot; type=&quot;dict[str, Any] | None&quot;</code></p><p>标准 MCP 由服务器发送的结构化JSON数据。</p><details class="mcp-en"><summary>英文对照</summary><p>Standard MCP structured JSON data as sent by the server.</p></details><p><code>ResponseField name=&quot;.is_error&quot; type=&quot;bool&quot;</code></p><p>布尔表示工具执行失败。</p><details class="mcp-en"><summary>英文对照</summary><p>Boolean indicating if the tool execution failed.</p></details><p><code>ResponseField name=&quot;.meta&quot; type=&quot;dict[str, Any] | None&quot;</code></p><p><code>_meta</code> 对结果中附着的服务器提出异议，如果有的话。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>_meta</code> object the server attached to the result, if any.</p></details><p>结构化内容没有输出计划，在 <code>.data</code> 中作为词典返回，包括一个空对象( <code>{}</code> ). 当结构化的内容缺失或去区域化失败时， <code>.data</code> 是 <code>None</code> . 回到内容块中：</p><details class="mcp-en"><summary>英文对照</summary><p>Structured content without an output schema is returned as a dictionary in <code>.data</code>, including an empty object (<code>{}</code>). When structured content is absent or deserialization fails, <code>.data</code> is <code>None</code>. Fall back to content blocks in that case:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.call_tool(&quot;legacy_tool&quot;, {&quot;param&quot;: &quot;value&quot;})

    if result.data is not None:
        print(f&quot;Structured: {result.data}&quot;)
    else:
        for content in result.content:
            if hasattr(content, &#39;text&#39;):
                print(f&quot;Text result: {content.text}&quot;)</code></pre><p><strong>提示</strong></p><p>FastMCP 服务器自动将原始结果包在 <code>{&quot;result&quot;: value}</code> 结构中(如 <code>int</code> , <code>str</code> , <code>bool</code> ). FastMCP 客户端自动解开此选项，因此在 <code>.data</code> 中获得原始值。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP servers automatically wrap primitive results (like <code>int</code>, <code>str</code>, <code>bool</code>) in a <code>{&quot;result&quot;: value}</code> structure. FastMCP clients automatically unwrap this, so you get the original value in <code>.data</code>.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>默认情况下， <code>call_tool()</code> 如果工具执行失败，则会生成一个 <code>ToolError</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>By default, <code>call_tool()</code> raises a <code>ToolError</code> if the tool execution fails:</p></details><p><code>python</code></p><pre><code>from fastmcp.exceptions import ToolError

async with client:
    try:
        result = await client.call_tool(&quot;potentially_failing_tool&quot;, {&quot;param&quot;: &quot;value&quot;})
        print(&quot;Tool succeeded:&quot;, result.data)
    except ToolError as e:
        print(f&quot;Tool failed: {e}&quot;)</code></pre><p>要手动处理错误，而不是抓取例外，则禁止自动升出错误：</p><details class="mcp-en"><summary>英文对照</summary><p>To handle errors manually instead of catching exceptions, disable automatic error raising:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.call_tool(
        &quot;potentially_failing_tool&quot;,
        {&quot;param&quot;: &quot;value&quot;},
        raise_on_error=False
    )

    if result.is_error:
        print(f&quot;Tool failed: {result.content[0].text}&quot;)
    else:
        print(f&quot;Tool succeeded: {result.data}&quot;)</code></pre><h2 id="发送元数据" tabindex="-1">发送元数据 <a class="header-anchor" href="#发送元数据" aria-label="Permalink to &quot;发送元数据&quot;">​</a></h2><p><strong>引入版本</strong>　2.13.1</p><p><code>meta</code> 参数发送辅助信息与工具要求可观察性，调试，或客户端识别：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>meta</code> parameter sends ancillary information alongside tool calls for observability, debugging, or client identification:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.call_tool(
        name=&quot;send_email&quot;,
        arguments={
            &quot;to&quot;: &quot;user@example.com&quot;,
            &quot;subject&quot;: &quot;Hello&quot;,
            &quot;body&quot;: &quot;Welcome!&quot;
        },
        meta={
            &quot;trace_id&quot;: &quot;abc-123&quot;,
            &quot;request_source&quot;: &quot;mobile_app&quot;
        }
    )</code></pre><p>参见客户端元数据，以学习服务器如何访问此数据。</p><details class="mcp-en"><summary>英文对照</summary><p>See Client Metadata to learn how servers access this data.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/context.html">MCP 上下文</a></p><h2 id="版本选择" tabindex="-1">版本选择 <a class="header-anchor" href="#版本选择" aria-label="Permalink to &quot;版本选择&quot;">​</a></h2><p><strong>引入版本</strong>　3.0.0</p><p>当服务器提供一个工具的多个版本时， <code>call_tool()</code> 默认运行最高。 传 <code>version</code> 以调用特定一个：</p><details class="mcp-en"><summary>英文对照</summary><p>When a server exposes multiple versions of a tool, <code>call_tool()</code> runs the highest by default. Pass <code>version</code> to call a specific one:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.call_tool(&quot;calculate&quot;, {&quot;x&quot;: 1, &quot;y&quot;: 2}, version=&quot;1.0&quot;)</code></pre><p>如何发现可用版本请参见版本探索。</p><details class="mcp-en"><summary>英文对照</summary><p>See Version Discovery for how to discover available versions.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/versioning.html">组件版本管理</a></p><h2 id="原始协议访问" tabindex="-1">原始协议访问 <a class="header-anchor" href="#原始协议访问" aria-label="Permalink to &quot;原始协议访问&quot;">​</a></h2><p>对于完整的控制，使用返回原始 MCP 协议对象的 <code>call_tool_mcp()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>For complete control, use <code>call_tool_mcp()</code> which returns the raw MCP protocol object:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.call_tool_mcp(&quot;my_tool&quot;, {&quot;param&quot;: &quot;value&quot;})
    # result -&gt; mcp_types.CallToolResult

    if result.is_error:
        print(f&quot;Tool failed: {result.content}&quot;)
    else:
        print(f&quot;Tool succeeded: {result.content}&quot;)
        # Note: No automatic deserialization with call_tool_mcp()</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,112)])])}const h=t(s,[["render",r]]);export{m as __pageData,h as default};
