---
title: "读取资源"
editLink: false
prev: false
next: false
outline: 2
---

# 读取资源

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/resources.mdx) · [中文站对照](https://fastmcp.cn/clients/resources)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从 MCP 服务器访问静态和模板数据源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access static and templated data sources from MCP servers.</p></details>

**引入版本**　2.0.0

<p v-pre>当您需要从服务器提供的资源中读取数据时使用此功能，如配置文件，生成的内容，或外部数据源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when you need to read data from server-exposed resources like configuration files, generated content, or external data sources.</p></details>

<p v-pre>资源是数据源，被 MCP 服务器提供。 它们可以是具有固定内容的静态文件，也可以是动态模板，根据URI中的参数生成内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources are data sources exposed by MCP servers. They can be static files with fixed content, or dynamic templates that generate content based on parameters in the URI.</p></details>

## 读取资源

<p v-pre>使用它的 URI 读取资源：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read a resource using its URI:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    content = await client.read_resource("file:///path/to/README.md")&#10;    # content -&gt; list[TextResourceContents | BlobResourceContents]&#10;&#10;    # Access text content&#10;    if hasattr(content[0], 'text'):&#10;        print(content[0].text)&#10;&#10;    # Access binary content&#10;    if hasattr(content[0], 'blob'):&#10;        print(f"Binary data: {len(content[0].blob)} bytes")</code></pre>

<p v-pre>资源模板基于URI参数生成内容。 模板定义了类似 <code>weather://&#123;city&#125;/current</code> 的图案，您在读取时填写参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource templates generate content based on URI parameters. The template defines a pattern like <code>weather://&#123;city&#125;/current</code>, and you fill in the parameters when reading:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    # Read from a resource template&#10;    weather_content = await client.read_resource("weather://london/current")&#10;    print(weather_content[0].text)</code></pre>

## 内容类型

<p v-pre>资源根据所揭露的内容而返回不同的内容类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources return different content types depending on what they expose.</p></details>

<p v-pre>文本资源包括配置文件，JSON数据，以及其他人可读内容：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Text resources include configuration files, JSON data, and other human-readable content:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    content = await client.read_resource("resource://config/settings.json")&#10;&#10;    for item in content:&#10;        if hasattr(item, 'text'):&#10;            print(f"Text content: {item.text}")&#10;            print(f"MIME type: {item.mime_type}")</code></pre>

<p v-pre>二进制资源包括图像，PDF，以及其他非文本数据。 他们以 <code>BlobResourceContents</code> 的名出现，他们的 <code>blob</code> 字段是基数64字符串，所以在将字节写到磁盘之前解码：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Binary resources include images, PDFs, and other non-text data. They arrive as <code>BlobResourceContents</code>, whose <code>blob</code> field is a base64 string, so decode it before writing bytes to disk:</p></details>

`python`

<pre v-pre><code>import base64&#10;&#10;from mcp_types import BlobResourceContents&#10;&#10;async with client:&#10;    content = await client.read_resource("resource://images/logo.png")&#10;&#10;    for item in content:&#10;        if isinstance(item, BlobResourceContents):&#10;            data = base64.b64decode(item.blob)&#10;            print(f"Binary content: {len(data)} bytes")&#10;            print(f"MIME type: {item.mime_type}")&#10;&#10;            # Save to file&#10;            with open("downloaded_logo.png", "wb") as f:&#10;                f.write(data)</code></pre>

## 多服务客户端

<p v-pre>当使用多服务器客户端时，服务器名称会插入在URI方案之后，因此 <code>weather://icons/sunny</code> 在 <code>weather</code> 服务器上变为 <code>weather://weather/icons/sunny</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When using multi-server clients, the server name is inserted after the URI scheme, so <code>weather://icons/sunny</code> on the <code>weather</code> server becomes <code>weather://weather/icons/sunny</code>:</p></details>

`python`

<pre v-pre><code>async with client:  # Multi-server client&#10;    weather_icons = await client.read_resource("weather://weather/icons/sunny")&#10;    templates = await client.read_resource("resource://assistant/templates/list")</code></pre>

## 版本选择

**引入版本**　3.0.0

<p v-pre>当服务器提供一个资源的多个版本时，您可以请求特定版本：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a server exposes multiple versions of a resource, you can request a specific version:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    # Read the highest version (default)&#10;    content = await client.read_resource("data://config")&#10;&#10;    # Read a specific version&#10;    content_v1 = await client.read_resource("data://config", version="1.0")</code></pre>

<p v-pre>如何发现可用版本请参见版本探索。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Version Discovery for how to discover available versions.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

## 原始协议访问

<p v-pre>对于完整的控制，使用 <code>read_resource_mcp()</code> 返回完整的 MCP 协议对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete control, use <code>read_resource_mcp()</code> which returns the full MCP protocol object:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.read_resource_mcp("resource://example")&#10;    # result -&gt; mcp_types.ReadResourceResult</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
