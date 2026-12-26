import{_ as t,o as a,c as o,a2 as n}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"读取资源","description":"","frontmatter":{"title":"读取资源","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/clients/resources.md","filePath":"mcp/fastmcp/clients/resources.md"}'),r={name:"mcp/fastmcp/clients/resources.md"};function s(c,e,i,p,d,l){return a(),o("div",null,[...e[0]||(e[0]=[n(`<h1 id="读取资源" tabindex="-1">读取资源 <a class="header-anchor" href="#读取资源" aria-label="Permalink to &quot;读取资源&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/resources.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/clients/resources" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>从 MCP 服务器访问静态和模板数据源。</p><details class="mcp-en"><summary>英文对照</summary><p>Access static and templated data sources from MCP servers.</p></details><p><strong>引入版本</strong>　2.0.0</p><p>当您需要从服务器提供的资源中读取数据时使用此功能，如配置文件，生成的内容，或外部数据源。</p><details class="mcp-en"><summary>英文对照</summary><p>Use this when you need to read data from server-exposed resources like configuration files, generated content, or external data sources.</p></details><p>资源是数据源，被 MCP 服务器提供。 它们可以是具有固定内容的静态文件，也可以是动态模板，根据URI中的参数生成内容。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources are data sources exposed by MCP servers. They can be static files with fixed content, or dynamic templates that generate content based on parameters in the URI.</p></details><h2 id="读取资源-1" tabindex="-1">读取资源 <a class="header-anchor" href="#读取资源-1" aria-label="Permalink to &quot;读取资源&quot;">​</a></h2><p>使用它的 URI 读取资源：</p><details class="mcp-en"><summary>英文对照</summary><p>Read a resource using its URI:</p></details><p><code>python</code></p><pre><code>async with client:
    content = await client.read_resource(&quot;file:///path/to/README.md&quot;)
    # content -&gt; list[TextResourceContents | BlobResourceContents]

    # Access text content
    if hasattr(content[0], &#39;text&#39;):
        print(content[0].text)

    # Access binary content
    if hasattr(content[0], &#39;blob&#39;):
        print(f&quot;Binary data: {len(content[0].blob)} bytes&quot;)</code></pre><p>资源模板基于URI参数生成内容。 模板定义了类似 <code>weather://{city}/current</code> 的图案，您在读取时填写参数：</p><details class="mcp-en"><summary>英文对照</summary><p>Resource templates generate content based on URI parameters. The template defines a pattern like <code>weather://{city}/current</code>, and you fill in the parameters when reading:</p></details><p><code>python</code></p><pre><code>async with client:
    # Read from a resource template
    weather_content = await client.read_resource(&quot;weather://london/current&quot;)
    print(weather_content[0].text)</code></pre><h2 id="内容类型" tabindex="-1">内容类型 <a class="header-anchor" href="#内容类型" aria-label="Permalink to &quot;内容类型&quot;">​</a></h2><p>资源根据所揭露的内容而返回不同的内容类型。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources return different content types depending on what they expose.</p></details><p>文本资源包括配置文件，JSON数据，以及其他人可读内容：</p><details class="mcp-en"><summary>英文对照</summary><p>Text resources include configuration files, JSON data, and other human-readable content:</p></details><p><code>python</code></p><pre><code>async with client:
    content = await client.read_resource(&quot;resource://config/settings.json&quot;)

    for item in content:
        if hasattr(item, &#39;text&#39;):
            print(f&quot;Text content: {item.text}&quot;)
            print(f&quot;MIME type: {item.mime_type}&quot;)</code></pre><p>二进制资源包括图像，PDF，以及其他非文本数据。 他们以 <code>BlobResourceContents</code> 的名出现，他们的 <code>blob</code> 字段是基数64字符串，所以在将字节写到磁盘之前解码：</p><details class="mcp-en"><summary>英文对照</summary><p>Binary resources include images, PDFs, and other non-text data. They arrive as <code>BlobResourceContents</code>, whose <code>blob</code> field is a base64 string, so decode it before writing bytes to disk:</p></details><p><code>python</code></p><pre><code>import base64

from mcp_types import BlobResourceContents

async with client:
    content = await client.read_resource(&quot;resource://images/logo.png&quot;)

    for item in content:
        if isinstance(item, BlobResourceContents):
            data = base64.b64decode(item.blob)
            print(f&quot;Binary content: {len(data)} bytes&quot;)
            print(f&quot;MIME type: {item.mime_type}&quot;)

            # Save to file
            with open(&quot;downloaded_logo.png&quot;, &quot;wb&quot;) as f:
                f.write(data)</code></pre><h2 id="多服务客户端" tabindex="-1">多服务客户端 <a class="header-anchor" href="#多服务客户端" aria-label="Permalink to &quot;多服务客户端&quot;">​</a></h2><p>当使用多服务器客户端时，服务器名称会插入在URI方案之后，因此 <code>weather://icons/sunny</code> 在 <code>weather</code> 服务器上变为 <code>weather://weather/icons/sunny</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>When using multi-server clients, the server name is inserted after the URI scheme, so <code>weather://icons/sunny</code> on the <code>weather</code> server becomes <code>weather://weather/icons/sunny</code>:</p></details><p><code>python</code></p><pre><code>async with client:  # Multi-server client
    weather_icons = await client.read_resource(&quot;weather://weather/icons/sunny&quot;)
    templates = await client.read_resource(&quot;resource://assistant/templates/list&quot;)</code></pre><h2 id="版本选择" tabindex="-1">版本选择 <a class="header-anchor" href="#版本选择" aria-label="Permalink to &quot;版本选择&quot;">​</a></h2><p><strong>引入版本</strong>　3.0.0</p><p>当服务器提供一个资源的多个版本时，您可以请求特定版本：</p><details class="mcp-en"><summary>英文对照</summary><p>When a server exposes multiple versions of a resource, you can request a specific version:</p></details><p><code>python</code></p><pre><code>async with client:
    # Read the highest version (default)
    content = await client.read_resource(&quot;data://config&quot;)

    # Read a specific version
    content_v1 = await client.read_resource(&quot;data://config&quot;, version=&quot;1.0&quot;)</code></pre><p>如何发现可用版本请参见版本探索。</p><details class="mcp-en"><summary>英文对照</summary><p>See Version Discovery for how to discover available versions.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/versioning.html">组件版本管理</a></p><h2 id="原始协议访问" tabindex="-1">原始协议访问 <a class="header-anchor" href="#原始协议访问" aria-label="Permalink to &quot;原始协议访问&quot;">​</a></h2><p>对于完整的控制，使用 <code>read_resource_mcp()</code> 返回完整的 MCP 协议对象：</p><details class="mcp-en"><summary>英文对照</summary><p>For complete control, use <code>read_resource_mcp()</code> which returns the full MCP protocol object:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.read_resource_mcp(&quot;resource://example&quot;)
    # result -&gt; mcp_types.ReadResourceResult</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,51)])])}const h=t(r,[["render",s]]);export{m as __pageData,h as default};
