---
title: "将资源转为工具"
editLink: false
prev: false
next: false
outline: 2
---

# 将资源转为工具

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/transforms/resources-as-tools.mdx) · [中文站对照](https://fastmcp.cn/servers/transforms/resources-as-tools)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>向只使用工具的客户端展示资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expose resources to tool-only clients</p></details>

**引入版本**　3.0.0

<p v-pre>有的 MCP 客户端只支持工具。 他们不能直接列出或读取资源，因为他们缺乏资源协议支持。 <code>ResourcesAsTools</code> 通过生成提供访问您服务器资源的工具来弥补这一差距。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some MCP clients only support tools. They cannot list or read resources directly because they lack resource protocol support. The <code>ResourcesAsTools</code> transform bridges this gap by generating tools that provide access to your server's resources.</p></details>

<p v-pre>当您在服务器上添加 <code>ResourcesAsTools</code> 时，它创建了客户端可以调用而不是使用资源协议的两个工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you add <code>ResourcesAsTools</code> to a server, it creates two tools that clients can call instead of using the resource protocol:</p></details>

<p v-pre>- <code>list_resources</code> 返回 JSON 描述所有可用的资源和模板</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>list_resources</code> returns JSON describing all available resources and templates</p></details>

<p v-pre>- <code>read_resource</code> 读取了URI的某个特定资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>read_resource</code> reads a specific resource by URI</p></details>

<p v-pre>这意味着任何可以调用工具的客户端现在都可以访问资源，即使客户端没有本土资源支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This means any client that can call tools can now access resources, even if the client has no native resource support.</p></details>

## 基本用法

<p v-pre>将您的 FastMCP 服务器在添加变换时传递到 <code>ResourcesAsTools</code> . 运行时通过服务器生成的工具路由，这意味着所有服务器中间软件——认证，可见度，速率限制——自动适用于资源操作，完全如它用于直接 <code>resources/read</code> 调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass your FastMCP server to <code>ResourcesAsTools</code> when adding the transform. The generated tools route through the server at runtime, which means all server middleware — auth, visibility, rate limiting — applies to resource operations automatically, exactly as it would for direct <code>resources/read</code> calls.</p></details>

**说明**

<p v-pre><code>ResourcesAsTools</code> (和 <code>PromptsAsTools</code> ) 应用到一个 FastMCP 服务器实例，而不是原始的提供方。 生成的工具在运行时会召回服务器的中件链，因此它们需要一台服务器来通过。 如果您想要只公开一个子集的资源，请为这些资源创建专用的 FastMCP 服务器，并应用那里变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ResourcesAsTools</code> (and <code>PromptsAsTools</code>) should be applied to a FastMCP server instance, not a raw Provider. The generated tools call back into the server's middleware chain at runtime, so they need a server to route through. If you want to expose only a subset of resources, create a dedicated FastMCP server for those resources and apply the transform there.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms import ResourcesAsTools&#10;&#10;mcp = FastMCP("My Server")&#10;&#10;@mcp.resource("config://app")&#10;def app_config() -&gt; str:&#10;    """Application configuration."""&#10;    return '{"app_name": "My App", "version": "1.0.0"}'&#10;&#10;@mcp.resource("user://{user_id}/profile")&#10;def user_profile(user_id: str) -&gt; str:&#10;    """Get a user's profile by ID."""&#10;    return f'{{"user_id": "{user_id}", "name": "User {user_id}"}}'&#10;&#10;# Add the transform - creates list_resources and read_resource tools&#10;mcp.add_transform(ResourcesAsTools(mcp))</code></pre>

<p v-pre>客户端现在与您直接定义的任何工具一起，可以看到 <code>list_resources</code> 和 <code>read_resource</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients now see <code>list_resources</code> and <code>read_resource</code> alongside any tools you defined directly.</p></details>

<p v-pre>两种生成的工具都附有注释 <code>readOnlyHint=True</code> ，因为它们只读取数据。 尊重工具说明的客户端(如光标)可以使用此功能自动确认这些工具的调用，而无需提示用户。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both generated tools are annotated with <code>readOnlyHint=True</code>, since they only read data. Clients that respect tool annotations (like Cursor) can use this to auto-confirm these tool calls without prompting the user.</p></details>

## 静态资源对模板

<p v-pre>资源有两种形式， <code>list_resources</code> 工具在其JSON输出中区分了它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources come in two forms, and the <code>list_resources</code> tool distinguishes between them in its JSON output.</p></details>

<p v-pre>静态资源已经固定了URI. 它们代表着在已知地点存在的具体数据。 在列表输出中，静态资源包括一个 <code>uri</code> 字段，包含需要请求的精确的URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Static resources have fixed URIs. They represent concrete data that exists at a known location. In the listing output, static resources include a <code>uri</code> field containing the exact URI to request.</p></details>

<p v-pre>资源模板已经将URI参数化，有占位符如 <code>&#123;user_id&#125;</code> . 它们代表了获取动态数据的规律。 在列表输出中，模板包括一个 <code>uri_template</code> 字段，用其占位符显示图案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource templates have parameterized URIs with placeholders like <code>&#123;user_id&#125;</code>. They represent patterns for accessing dynamic data. In the listing output, templates include a <code>uri_template</code> field showing the pattern with its placeholders.</p></details>

<p v-pre>当客户打调用 <code>list_resources</code> ，它接收JSON这样：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client calls <code>list_resources</code>, it receives JSON like this:</p></details>

`json`

<pre v-pre><code>[&#10;  {&#10;    "uri": "config://app",&#10;    "name": "app_config",&#10;    "description": "Application configuration.",&#10;    "mime_type": "text/plain"&#10;  },&#10;  {&#10;    "uri_template": "user://{user_id}/profile",&#10;    "name": "user_profile",&#10;    "description": "Get a user's profile by ID."&#10;  }&#10;]</code></pre>

<p v-pre>客户端可以通过检查哪个字段存在来区分资源类型： <code>uri</code> 静态资源， <code>uri_template</code> 模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client can distinguish resource types by checking which field is present: <code>uri</code> for static resources, <code>uri_template</code> for templates.</p></details>

## 读取资源

<p v-pre><code>read_resource</code> 工具接受一个单 <code>uri</code> 参数。 对于静态资源，通过准确的URI. 模板中，填入占位符中实际值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>read_resource</code> tool accepts a single <code>uri</code> argument. For static resources, pass the exact URI. For templates, fill in the placeholders with actual values.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;async with Client(mcp) as client:&#10;    # Reading a static resource&#10;    result = await client.call_tool("read_resource", {"uri": "config://app"})&#10;    print(result.data)  # '{"app_name": "My App", "version": "1.0.0"}'&#10;&#10;    # Reading a templated resource - fill in {user_id} with an actual ID&#10;    result = await client.call_tool("read_resource", {"uri": "user://42/profile"})&#10;    print(result.data)  # '{"user_id": "42", "name": "User 42"}'</code></pre>

<p v-pre>变换手柄自动匹配模板。 当您请求 <code>user://42/profile</code> 时，它与 <code>user://&#123;user_id&#125;/profile</code> 模板匹配，提取 <code>user_id=42</code> ，并用该参数调用您的资源函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The transform handles template matching automatically. When you request <code>user://42/profile</code>, it matches against the <code>user://&#123;user_id&#125;/profile</code> template, extracts <code>user_id=42</code>, and calls your resource function with that parameter.</p></details>

## 二进制内容

<p v-pre>返回二进制数据的资源(如图像或文件)在通过 <code>read_resource</code> 工具读取时会自动被碱基64-编码。 这保证了二进制内容可以在工具响应中作为字符串传输。 一个返回多个内容项的资源会作为带有 <code>content</code> 和 <code>mime_type</code> 字段的JSON对象阵列而回来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources that return binary data (like images or files) are automatically base64-encoded when read through the <code>read_resource</code> tool. This ensures binary content can be transmitted as a string in the tool response. A resource that returns several content items comes back as a JSON array of objects with <code>content</code> and <code>mime_type</code> fields.</p></details>

`python`

<pre v-pre><code>import base64&#10;&#10;from fastmcp import Client&#10;&#10;@mcp.resource("data://binary", mime_type="application/octet-stream")&#10;def binary_data() -&gt; bytes:&#10;    return b"\x00\x01\x02\x03"&#10;&#10;async with Client(mcp) as client:&#10;    # Client receives base64-encoded string&#10;    result = await client.call_tool("read_resource", {"uri": "data://binary"})&#10;    decoded = base64.b64decode(result.data)  # b'\x00\x01\x02\x03'</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
