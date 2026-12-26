---
title: "调用工具"
editLink: false
prev: false
next: false
outline: 2
---

# 调用工具

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/tools.mdx) · [中文站对照](https://fastmcp.cn/clients/tools)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>执行服务器侧工具并处理结构化结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Execute server-side tools and handle structured results.</p></details>

**引入版本**　2.0.0

<p v-pre>当需要执行服务器侧功能并处理其结果时使用此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when you need to execute server-side functions and process their results.</p></details>

<p v-pre>工具是被 MCP 服务器提供的可执行函数。 客户端的 <code>list_tools()</code> 方法发现了服务器提供的内容， <code>call_tool()</code> 执行一个有参数和返回结构化结果的按名称命名的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools are executable functions exposed by MCP servers. The client's <code>list_tools()</code> method discovers what a server offers, and <code>call_tool()</code> executes a tool by name with arguments and returns structured results.</p></details>

## 发现工具

<p v-pre><code>list_tools()</code> 返回服务器广告中作为 <code>mcp_types.Tool</code> 对象列表的每一个工具，每个工具都带有工具的名称，描述，以及JSON <code>input_schema</code> . 它自动跟随页纹，所以结果就是完整的目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>list_tools()</code> returns every tool the server advertises as a list of <code>mcp_types.Tool</code> objects, each carrying the tool's name, description, and JSON <code>input_schema</code>. It follows pagination automatically, so the result is the complete catalog.</p></details>

`python`

<pre v-pre><code>async with client:&#10;    tools = await client.list_tools()&#10;    for tool in tools:&#10;        print(tool.name, tool.description)&#10;        print(tool.input_schema)</code></pre>

<p v-pre>服务器可以在连接打开时更改其目录，并以 <code>notifications/tools/list_changed</code> 通知通知客户端;新调用 <code>list_tools()</code> 反映新集。 参见对该通知作出反应的通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Servers can change their catalog while the connection is open and notify the client with a <code>notifications/tools/list_changed</code> notification; a fresh <code>list_tools()</code> call reflects the new set. See Notifications for reacting to that notification.</p></details>

[通知](/mcp/fastmcp/clients/notifications)

<p v-pre>对于大型目录的逐页控制， <code>list_tools_mcp()</code> 返回一个未选 <code>ListToolsResult</code> 接受一次，接受 <code>cursor</code> 调自上一页 <code>next_cursor</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For page-by-page control over large catalogs, <code>list_tools_mcp()</code> returns one raw <code>ListToolsResult</code> at a time and accepts the <code>cursor</code> from the previous page's <code>next_cursor</code>.</p></details>

`python`

<pre v-pre><code>async with client:&#10;    page = await client.list_tools_mcp()&#10;    while page.next_cursor is not None:&#10;        page = await client.list_tools_mcp(cursor=page.next_cursor)</code></pre>

<p v-pre>两种方法都接受 <code>cache_mode</code> 在客户端以响应缓存构建时的论证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both methods accept a <code>cache_mode</code> argument when the client was built with a response cache.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

## 基本执行

`python`

<pre v-pre><code>async with client:&#10;    result = await client.call_tool("add", {"a": 5, "b": 3})&#10;    # result -&gt; CallToolResult with structured and unstructured data&#10;&#10;    # Access structured data (automatically deserialized)&#10;    print(result.data)  # 8&#10;&#10;    # Access traditional content blocks&#10;    print(result.content[0].text)  # "8"</code></pre>

<p v-pre>辩才经为字典。 对于多服务器客户端，工具名称会自动与服务器名称(例如 <code>weather_get_forecast</code> ，用于 <code>weather</code> 服务器上一个名为 <code>get_forecast</code> 的工具)一起被前缀。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Arguments are passed as a dictionary. For multi-server clients, tool names are automatically prefixed with the server name (e.g., <code>weather_get_forecast</code> for a tool named <code>get_forecast</code> on the <code>weather</code> server).</p></details>

## 执行选项

<p v-pre><code>call_tool()</code> 方法支持超时控制和进度监测：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>call_tool()</code> method supports timeout control and progress monitoring:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    # With timeout (aborts if execution takes longer than 2 seconds)&#10;    result = await client.call_tool(&#10;        "long_running_task",&#10;        {"param": "value"},&#10;        timeout=2.0&#10;    )&#10;&#10;    # With progress handler&#10;    result = await client.call_tool(&#10;        "long_running_task",&#10;        {"param": "value"},&#10;        progress_handler=my_progress_handler&#10;    )</code></pre>

### 处理超时

<p v-pre>当一个调用超过其 <code>timeout</code> 时，客户端用 JSON-RPC 代码 <code>REQUEST_TIMEOUT</code> 提出 <code>MCPError</code> . <code>ToolError</code> 被保留给失败工具本身报告。 获取 <code>MCPError</code> ，检查代码，并重新提出其他错误：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a call exceeds its <code>timeout</code>, the client raises <code>MCPError</code> with the JSON-RPC code <code>REQUEST_TIMEOUT</code>. <code>ToolError</code> is reserved for failures the tool itself reports. Catch <code>MCPError</code>, check the code, and re-raise other errors:</p></details>

`python`

<pre v-pre><code>from mcp import MCPError&#10;from mcp_types import REQUEST_TIMEOUT&#10;&#10;async with client:&#10;    try:&#10;        result = await client.call_tool("long_running_task", timeout=2.0)&#10;    except MCPError as exc:&#10;        if exc.code != REQUEST_TIMEOUT:&#10;            raise&#10;        print(f"Timed out: {exc.message}")</code></pre>

<p v-pre><code>Client(..., timeout=2.0)</code> 设置每个请求的默认超时。 一次调用 <code>timeout</code> 就超过它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Client(..., timeout=2.0)</code> sets a default timeout for every request. A per-call <code>timeout</code> overrides it.</p></details>

## 结构化结果

**引入版本**　2.10.0

<p v-pre>工具执行返回 a <code>CallToolResult</code> 对象。 <code>.data</code> 属性提供全水合 Python 对象，包括日期时间和UUID等复杂类型，从服务器输出的图案重建。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool execution returns a <code>CallToolResult</code> object. The <code>.data</code> property provides fully hydrated Python objects including complex types like datetimes and UUIDs, reconstructed from the server's output schema.</p></details>

<p v-pre>Pydantic 模型可以将命名字段与打入的额外属性结合起来。 客户端保留了 <code>.data</code> 中这些额外的字段，并使用广告的计数法，包括嵌入对象和列表中水合其值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pydantic models can combine named fields with typed additional properties. The client retains those additional fields in <code>.data</code> and hydrates their values using the advertised schema, including inside nested objects and lists.</p></details>

<p v-pre>从 <code>anyOf</code> , <code>oneOf</code> ，或 <code>allOf</code> ，如 Pydantic 歧视的结合，所建输出计划也水化： <code>anyOf</code> , <code>oneOf</code> 成为分支类型的结合， <code>allOf</code> 与合并的域成为一类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Output schemas built from <code>anyOf</code>, <code>oneOf</code>, or <code>allOf</code>, such as a Pydantic discriminated union, are hydrated too: <code>anyOf</code> and <code>oneOf</code> become a union of the branch types, and <code>allOf</code> becomes one type with the merged fields.</p></details>

**说明**

<p v-pre>升级到4.3:在4.3之前，一个其输出计划使用 <code>oneOf</code> 或 <code>allOf</code> 的工具在 <code>.data</code> 中返回了一个平原 <code>dict</code> . 它现在返回一个已打出的对象，如同 <code>anyOf</code> 已经这样做，所以 <code>result.data["value"]</code> 变成 <code>result.data.value</code> . 生JSON在 <code>.structured_content</code> 中仍作为词典提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Upgrading to 4.3: before 4.3, a tool whose output schema used <code>oneOf</code> or <code>allOf</code> returned a plain <code>dict</code> in <code>.data</code>. It now returns a typed object, as <code>anyOf</code> already did, so <code>result.data["value"]</code> becomes <code>result.data.value</code>. The raw JSON is still available as a dictionary in <code>.structured_content</code>.</p></details>

`python`

<pre v-pre><code>from datetime import datetime&#10;from uuid import UUID&#10;&#10;async with client:&#10;    result = await client.call_tool("get_weather", {"city": "London"})&#10;&#10;    # FastMCP reconstructs complete Python objects&#10;    weather = result.data&#10;    print(f"Temperature: {weather.temperature}C at {weather.timestamp}")&#10;&#10;    # Complex types are properly deserialized&#10;    assert isinstance(weather.timestamp, datetime)&#10;    assert isinstance(weather.station_id, UUID)&#10;&#10;    # Raw structured JSON is also available&#10;    print(f"Raw JSON: {result.structured_content}")</code></pre>

#### 调用工具后遗症属性

<p v-pre><code>ResponseField name=".data" type="Any"</code></p>

<p v-pre>完全水合 Python 具有复杂类型支持的对象(日期时间，UUID，自定义类). FastMCP 独家。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fully hydrated Python objects with complex type support (datetimes, UUIDs, custom classes). FastMCP exclusive.</p></details>

<p v-pre><code>ResponseField name=".content" type="list[mcp_types.ContentBlock]"</code></p>

<p v-pre>标准 MCP 内容块 ( <code>TextContent</code> , <code>ImageContent</code> , <code>AudioContent</code> 等).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standard MCP content blocks (<code>TextContent</code>, <code>ImageContent</code>, <code>AudioContent</code>, etc.).</p></details>

<p v-pre><code>ResponseField name=".structured_content" type="dict[str, Any] | None"</code></p>

<p v-pre>标准 MCP 由服务器发送的结构化JSON数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standard MCP structured JSON data as sent by the server.</p></details>

<p v-pre><code>ResponseField name=".is_error" type="bool"</code></p>

<p v-pre>布尔表示工具执行失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Boolean indicating if the tool execution failed.</p></details>

<p v-pre><code>ResponseField name=".meta" type="dict[str, Any] | None"</code></p>

<p v-pre><code>_meta</code> 对结果中附着的服务器提出异议，如果有的话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>_meta</code> object the server attached to the result, if any.</p></details>

<p v-pre>结构化内容没有输出计划，在 <code>.data</code> 中作为词典返回，包括一个空对象( <code>&#123;&#125;</code> ). 当结构化的内容缺失或去区域化失败时， <code>.data</code> 是 <code>None</code> . 回到内容块中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Structured content without an output schema is returned as a dictionary in <code>.data</code>, including an empty object (<code>&#123;&#125;</code>). When structured content is absent or deserialization fails, <code>.data</code> is <code>None</code>. Fall back to content blocks in that case:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.call_tool("legacy_tool", {"param": "value"})&#10;&#10;    if result.data is not None:&#10;        print(f"Structured: {result.data}")&#10;    else:&#10;        for content in result.content:&#10;            if hasattr(content, 'text'):&#10;                print(f"Text result: {content.text}")</code></pre>

**提示**

<p v-pre>FastMCP 服务器自动将原始结果包在 <code>&#123;"result": value&#125;</code> 结构中(如 <code>int</code> , <code>str</code> , <code>bool</code> ). FastMCP 客户端自动解开此选项，因此在 <code>.data</code> 中获得原始值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP servers automatically wrap primitive results (like <code>int</code>, <code>str</code>, <code>bool</code>) in a <code>&#123;"result": value&#125;</code> structure. FastMCP clients automatically unwrap this, so you get the original value in <code>.data</code>.</p></details>

## 错误处理

<p v-pre>默认情况下， <code>call_tool()</code> 如果工具执行失败，则会生成一个 <code>ToolError</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, <code>call_tool()</code> raises a <code>ToolError</code> if the tool execution fails:</p></details>

`python`

<pre v-pre><code>from fastmcp.exceptions import ToolError&#10;&#10;async with client:&#10;    try:&#10;        result = await client.call_tool("potentially_failing_tool", {"param": "value"})&#10;        print("Tool succeeded:", result.data)&#10;    except ToolError as e:&#10;        print(f"Tool failed: {e}")</code></pre>

<p v-pre>要手动处理错误，而不是抓取例外，则禁止自动升出错误：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To handle errors manually instead of catching exceptions, disable automatic error raising:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.call_tool(&#10;        "potentially_failing_tool",&#10;        {"param": "value"},&#10;        raise_on_error=False&#10;    )&#10;&#10;    if result.is_error:&#10;        print(f"Tool failed: {result.content[0].text}")&#10;    else:&#10;        print(f"Tool succeeded: {result.data}")</code></pre>

## 发送元数据

**引入版本**　2.13.1

<p v-pre><code>meta</code> 参数发送辅助信息与工具要求可观察性，调试，或客户端识别：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>meta</code> parameter sends ancillary information alongside tool calls for observability, debugging, or client identification:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.call_tool(&#10;        name="send_email",&#10;        arguments={&#10;            "to": "user@example.com",&#10;            "subject": "Hello",&#10;            "body": "Welcome!"&#10;        },&#10;        meta={&#10;            "trace_id": "abc-123",&#10;            "request_source": "mobile_app"&#10;        }&#10;    )</code></pre>

<p v-pre>参见客户端元数据，以学习服务器如何访问此数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Client Metadata to learn how servers access this data.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

## 版本选择

**引入版本**　3.0.0

<p v-pre>当服务器提供一个工具的多个版本时， <code>call_tool()</code> 默认运行最高。 传 <code>version</code> 以调用特定一个：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a server exposes multiple versions of a tool, <code>call_tool()</code> runs the highest by default. Pass <code>version</code> to call a specific one:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.call_tool("calculate", {"x": 1, "y": 2}, version="1.0")</code></pre>

<p v-pre>如何发现可用版本请参见版本探索。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Version Discovery for how to discover available versions.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

## 原始协议访问

<p v-pre>对于完整的控制，使用返回原始 MCP 协议对象的 <code>call_tool_mcp()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete control, use <code>call_tool_mcp()</code> which returns the raw MCP protocol object:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.call_tool_mcp("my_tool", {"param": "value"})&#10;    # result -&gt; mcp_types.CallToolResult&#10;&#10;    if result.is_error:&#10;        print(f"Tool failed: {result.content}")&#10;    else:&#10;        print(f"Tool succeeded: {result.content}")&#10;        # Note: No automatic deserialization with call_tool_mcp()</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
