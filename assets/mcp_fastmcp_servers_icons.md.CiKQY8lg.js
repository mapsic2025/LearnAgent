import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"图标","description":"","frontmatter":{"title":"图标","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/icons.md","filePath":"mcp/fastmcp/servers/icons.md"}'),n={name:"mcp/fastmcp/servers/icons.md"};function r(c,e,i,p,u,m){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="图标" tabindex="-1">图标 <a class="header-anchor" href="#图标" aria-label="Permalink to &quot;图标&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/icons.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/icons" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>在您的服务器、工具、资源和提示中添加视觉图标</p><details class="mcp-en"><summary>英文对照</summary><p>Add visual icons to your servers, tools, resources, and prompts</p></details><p><strong>引入版本</strong>　2.13.0</p><p>图标为您的 MCP 服务器和组件提供视觉表现，帮助客户端应用程序呈现更好的用户界面。 当显示在 MCP 客户端时，图标帮助用户快速识别和导航您的服务器的能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Icons provide visual representations for your MCP servers and components, helping client applications present better user interfaces. When displayed in MCP clients, icons help users quickly identify and navigate your server&#39;s capabilities.</p></details><h2 id="图标格式" tabindex="-1">图标格式 <a class="header-anchor" href="#图标格式" aria-label="Permalink to &quot;图标格式&quot;">​</a></h2><p>图标使用标准 MCP 图标类型来自 MCP 协议规范。 每个图标指定一个源 URL 或数据 URI，并且可选地包括MIME 类型，大小，以及主题信息。</p><details class="mcp-en"><summary>英文对照</summary><p>Icons use the standard MCP Icon type from the MCP protocol specification. Each icon specifies a source URL or data URI, and optionally includes MIME type, size, and theme information.</p></details><p><code>python</code></p><pre><code>from mcp.types import Icon

icon = Icon(
    src=&quot;https://example.com/icon.png&quot;,
    mime_type=&quot;image/png&quot;,
    sizes=[&quot;48x48&quot;]
)</code></pre><p>这些领域有不同的目的：</p><details class="mcp-en"><summary>英文对照</summary><p>The fields serve different purposes:</p></details><p>- src:指向图标图像的URL或数据URI</p><details class="mcp-en"><summary>英文对照</summary><p>- src: URL or data URI pointing to the icon image</p></details><p>- mime_类型(可选):图像的MIME类型(如&quot;图像/png&quot;,&quot;图像/svg+xml&quot;).</p><details class="mcp-en"><summary>英文对照</summary><p>- mime_type (optional): MIME type of the image (e.g., &quot;image/png&quot;, &quot;image/svg+xml&quot;)</p></details><p>- 大小(可选):大小描述符的矩阵(例如，[&quot;48x48&quot;],[&quot;任何&quot;])</p><details class="mcp-en"><summary>英文对照</summary><p>- sizes (optional): Array of size descriptors (e.g., [&quot;48x48&quot;], [&quot;any&quot;])</p></details><p>- 主题(可选):图标的UI主题设计为， <code>&quot;light&quot;</code> 或 <code>&quot;dark&quot;</code></p><details class="mcp-en"><summary>英文对照</summary><p>- theme (optional): The UI theme the icon is designed for, <code>&quot;light&quot;</code> or <code>&quot;dark&quot;</code></p></details><h2 id="服务器图标" tabindex="-1">服务器图标 <a class="header-anchor" href="#服务器图标" aria-label="Permalink to &quot;服务器图标&quot;">​</a></h2><p>在您的服务器上添加图标和网站 URL，以在客户端应用程序中显示。 多个大小不同的图标帮助客户端选择最适合其显示上下文的分辨率。</p><details class="mcp-en"><summary>英文对照</summary><p>Add icons and a website URL to your server for display in client applications. Multiple icons at different sizes help clients choose the best resolution for their display context.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from mcp.types import Icon

mcp = FastMCP(
    name=&quot;WeatherService&quot;,
    website_url=&quot;https://weather.example.com&quot;,
    icons=[
        Icon(
            src=&quot;https://weather.example.com/icon-48.png&quot;,
            mime_type=&quot;image/png&quot;,
            sizes=[&quot;48x48&quot;]
        ),
        Icon(
            src=&quot;https://weather.example.com/icon-96.png&quot;,
            mime_type=&quot;image/png&quot;,
            sizes=[&quot;96x96&quot;]
        ),
    ]
)</code></pre><p>服务器图标出现在 MCP 客户端界面中，帮助用户识别您可能已经安装的服务器之一。</p><details class="mcp-en"><summary>英文对照</summary><p>Server icons appear in MCP client interfaces to help users identify your server among others they may have installed.</p></details><h2 id="组件图标" tabindex="-1">组件图标 <a class="header-anchor" href="#组件图标" aria-label="Permalink to &quot;组件图标&quot;">​</a></h2><p>图标可以添加到单个工具，资源，资源模板，以及提示中。 这有助于用户视像地区分不同的组件类型和目的。</p><details class="mcp-en"><summary>英文对照</summary><p>Icons can be added to individual tools, resources, resource templates, and prompts. This helps users visually distinguish between different component types and purposes.</p></details><h3 id="工具图标" tabindex="-1">工具图标 <a class="header-anchor" href="#工具图标" aria-label="Permalink to &quot;工具图标&quot;">​</a></h3><p><code>python</code></p><pre><code>from mcp.types import Icon

@mcp.tool(
    icons=[Icon(src=&quot;https://example.com/calculator-icon.png&quot;)]
)
def calculate_sum(a: int, b: int) -&gt; int:
    &quot;&quot;&quot;Add two numbers together.&quot;&quot;&quot;
    return a + b</code></pre><h3 id="资源图标" tabindex="-1">资源图标 <a class="header-anchor" href="#资源图标" aria-label="Permalink to &quot;资源图标&quot;">​</a></h3><p><code>python</code></p><pre><code>@mcp.resource(
    &quot;config://settings&quot;,
    icons=[Icon(src=&quot;https://example.com/config-icon.png&quot;)]
)
def get_settings() -&gt; dict:
    &quot;&quot;&quot;Retrieve application settings.&quot;&quot;&quot;
    return {&quot;theme&quot;: &quot;dark&quot;, &quot;language&quot;: &quot;en&quot;}</code></pre><h3 id="资源模板图标" tabindex="-1">资源模板图标 <a class="header-anchor" href="#资源模板图标" aria-label="Permalink to &quot;资源模板图标&quot;">​</a></h3><p><code>python</code></p><pre><code>@mcp.resource(
    &quot;user://{user_id}/profile&quot;,
    icons=[Icon(src=&quot;https://example.com/user-icon.png&quot;)]
)
def get_user_profile(user_id: str) -&gt; dict:
    &quot;&quot;&quot;Get a user&#39;s profile.&quot;&quot;&quot;
    return {&quot;id&quot;: user_id, &quot;name&quot;: f&quot;User {user_id}&quot;}</code></pre><h3 id="提示图标" tabindex="-1">提示图标 <a class="header-anchor" href="#提示图标" aria-label="Permalink to &quot;提示图标&quot;">​</a></h3><p><code>python</code></p><pre><code>@mcp.prompt(
    icons=[Icon(src=&quot;https://example.com/prompt-icon.png&quot;)]
)
def analyze_code(code: str):
    &quot;&quot;&quot;Create a prompt for code analysis.&quot;&quot;&quot;
    return f&quot;Please analyze this code:\\n\\n{code}&quot;</code></pre><h2 id="主题变量" tabindex="-1">主题变量 <a class="header-anchor" href="#主题变量" aria-label="Permalink to &quot;主题变量&quot;">​</a></h2><p><strong>引入版本</strong>　4.0.0</p><p>MCP VS Code 和 GitHub 桌面等客户端在轻或暗的主题中使自己的界面变得很亮，为其中一个设计的图标很难看到对另一个，比如暗的标志消失在暗的侧边栏中。 <code>Icon</code> 上的 <code>theme</code> 字段告诉一个客户端一个UI主题图标是哪个设计对象，因此客户端可以显示保持可见的版本。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP clients like VS Code and GitHub Desktop render their own interface in either a light or dark theme, and an icon designed for one can be hard to see against the other, such as a dark logo that disappears into a dark sidebar. The <code>theme</code> field on <code>Icon</code> tells a client which UI theme an icon is designed for, so the client can display the version that stays visible.</p></details><p>提供两个带有互补 <code>theme</code> 值的图标，客户端选择一个与其当前外观匹配的图标：.</p><details class="mcp-en"><summary>英文对照</summary><p>Supply two icons with complementary <code>theme</code> values and the client picks the one that matches its current appearance:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from mcp.types import Icon

mcp = FastMCP(
    name=&quot;WeatherService&quot;,
    icons=[
        Icon(src=&quot;https://weather.example.com/icon-light.png&quot;, theme=&quot;light&quot;),
        Icon(src=&quot;https://weather.example.com/icon-dark.png&quot;, theme=&quot;dark&quot;),
    ],
)</code></pre><p>同一领域在工具、资源、资源模板和提示方面开展工作：</p><details class="mcp-en"><summary>英文对照</summary><p>The same field works on tools, resources, resource templates, and prompts:</p></details><p><code>python</code></p><pre><code>from mcp.types import Icon

@mcp.tool(
    icons=[
        Icon(src=&quot;https://example.com/calculator-light.png&quot;, theme=&quot;light&quot;),
        Icon(src=&quot;https://example.com/calculator-dark.png&quot;, theme=&quot;dark&quot;),
    ]
)
def calculate_sum(a: int, b: int) -&gt; int:
    &quot;&quot;&quot;Add two numbers together.&quot;&quot;&quot;
    return a + b</code></pre><p>Omitting <code>theme</code> 表示图标被假定适合任何主题。 这样的选择是正确的，一个具有足够对比度的单一图标可以清晰地阅读，同时与光和暗背景相对。</p><details class="mcp-en"><summary>英文对照</summary><p>Omitting <code>theme</code> means the icon is assumed suitable for any theme. That&#39;s the right choice for a single icon with enough contrast to read clearly against both light and dark backgrounds.</p></details><h2 id="使用数据-uris" tabindex="-1">使用数据 URIs <a class="header-anchor" href="#使用数据-uris" aria-label="Permalink to &quot;使用数据 URIs&quot;">​</a></h2><p>对于小图标，或者当您想要直接嵌入图标而无需外部依赖时，使用数据URI. 这种方法消除了托管的需要，并确保图标总是可用。</p><details class="mcp-en"><summary>英文对照</summary><p>For small icons or when you want to embed the icon directly without external dependencies, use data URIs. This approach eliminates the need for hosting and ensures the icon is always available.</p></details><p><code>python</code></p><pre><code>from mcp.types import Icon

# SVG icon as data URI
svg_icon = Icon(
    src=&quot;data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCI+PHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6Ii8+PC9zdmc+&quot;,
    mime_type=&quot;image/svg+xml&quot;
)

@mcp.tool(icons=[svg_icon])
def my_tool() -&gt; str:
    &quot;&quot;&quot;A tool with an embedded SVG icon.&quot;&quot;&quot;
    return &quot;result&quot;</code></pre><h3 id="从文件生成数据-uri" tabindex="-1">从文件生成数据 URI <a class="header-anchor" href="#从文件生成数据-uri" aria-label="Permalink to &quot;从文件生成数据 URI&quot;">​</a></h3><p>FastMCP 提供了将本地图像文件转换成数据 URI的 <code>Image</code> 工具类。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP provides the <code>Image</code> utility class to convert local image files into data URIs.</p></details><p><code>python</code></p><pre><code>from mcp.types import Icon
from fastmcp.utilities.types import Image

# Generate a data URI from a local image file
img = Image(path=&quot;./assets/brand/favicon.png&quot;)
icon = Icon(src=img.to_data_uri())

@mcp.tool(icons=[icon])
def file_icon_tool() -&gt; str:
    &quot;&quot;&quot;A tool with an icon generated from a local file.&quot;&quot;&quot;
    return &quot;result&quot;</code></pre><p>当您拥有本地图像资产并想要直接嵌入到服务器定义中时，此方法是有用的。</p><details class="mcp-en"><summary>英文对照</summary><p>This approach is useful when you have local image assets and want to embed them directly in your server definition.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,73)])])}const h=t(n,[["render",r]]);export{l as __pageData,h as default};
