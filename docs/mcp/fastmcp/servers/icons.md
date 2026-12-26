---
title: "图标"
editLink: false
prev: false
next: false
outline: 2
---

# 图标

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/icons.mdx) · [中文站对照](https://fastmcp.cn/servers/icons)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>在您的服务器、工具、资源和提示中添加视觉图标</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add visual icons to your servers, tools, resources, and prompts</p></details>

**引入版本**　2.13.0

<p v-pre>图标为您的 MCP 服务器和组件提供视觉表现，帮助客户端应用程序呈现更好的用户界面。 当显示在 MCP 客户端时，图标帮助用户快速识别和导航您的服务器的能力。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Icons provide visual representations for your MCP servers and components, helping client applications present better user interfaces. When displayed in MCP clients, icons help users quickly identify and navigate your server's capabilities.</p></details>

## 图标格式

<p v-pre>图标使用标准 MCP 图标类型来自 MCP 协议规范。 每个图标指定一个源 URL 或数据 URI，并且可选地包括MIME 类型，大小，以及主题信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Icons use the standard MCP Icon type from the MCP protocol specification. Each icon specifies a source URL or data URI, and optionally includes MIME type, size, and theme information.</p></details>

`python`

<pre v-pre><code>from mcp.types import Icon&#10;&#10;icon = Icon(&#10;    src="https://example.com/icon.png",&#10;    mime_type="image/png",&#10;    sizes=["48x48"]&#10;)</code></pre>

<p v-pre>这些领域有不同的目的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The fields serve different purposes:</p></details>

<p v-pre>- src:指向图标图像的URL或数据URI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- src: URL or data URI pointing to the icon image</p></details>

<p v-pre>- mime_类型(可选):图像的MIME类型(如"图像/png","图像/svg+xml").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mime_type (optional): MIME type of the image (e.g., "image/png", "image/svg+xml")</p></details>

<p v-pre>- 大小(可选):大小描述符的矩阵(例如，["48x48"],["任何"])</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- sizes (optional): Array of size descriptors (e.g., ["48x48"], ["any"])</p></details>

<p v-pre>- 主题(可选):图标的UI主题设计为， <code>"light"</code> 或 <code>"dark"</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- theme (optional): The UI theme the icon is designed for, <code>"light"</code> or <code>"dark"</code></p></details>

## 服务器图标

<p v-pre>在您的服务器上添加图标和网站 URL，以在客户端应用程序中显示。 多个大小不同的图标帮助客户端选择最适合其显示上下文的分辨率。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add icons and a website URL to your server for display in client applications. Multiple icons at different sizes help clients choose the best resolution for their display context.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp.types import Icon&#10;&#10;mcp = FastMCP(&#10;    name="WeatherService",&#10;    website_url="https://weather.example.com",&#10;    icons=[&#10;        Icon(&#10;            src="https://weather.example.com/icon-48.png",&#10;            mime_type="image/png",&#10;            sizes=["48x48"]&#10;        ),&#10;        Icon(&#10;            src="https://weather.example.com/icon-96.png",&#10;            mime_type="image/png",&#10;            sizes=["96x96"]&#10;        ),&#10;    ]&#10;)</code></pre>

<p v-pre>服务器图标出现在 MCP 客户端界面中，帮助用户识别您可能已经安装的服务器之一。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server icons appear in MCP client interfaces to help users identify your server among others they may have installed.</p></details>

## 组件图标

<p v-pre>图标可以添加到单个工具，资源，资源模板，以及提示中。 这有助于用户视像地区分不同的组件类型和目的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Icons can be added to individual tools, resources, resource templates, and prompts. This helps users visually distinguish between different component types and purposes.</p></details>

### 工具图标

`python`

<pre v-pre><code>from mcp.types import Icon&#10;&#10;@mcp.tool(&#10;    icons=[Icon(src="https://example.com/calculator-icon.png")]&#10;)&#10;def calculate_sum(a: int, b: int) -&gt; int:&#10;    """Add two numbers together."""&#10;    return a + b</code></pre>

### 资源图标

`python`

<pre v-pre><code>@mcp.resource(&#10;    "config://settings",&#10;    icons=[Icon(src="https://example.com/config-icon.png")]&#10;)&#10;def get_settings() -&gt; dict:&#10;    """Retrieve application settings."""&#10;    return {"theme": "dark", "language": "en"}</code></pre>

### 资源模板图标

`python`

<pre v-pre><code>@mcp.resource(&#10;    "user://{user_id}/profile",&#10;    icons=[Icon(src="https://example.com/user-icon.png")]&#10;)&#10;def get_user_profile(user_id: str) -&gt; dict:&#10;    """Get a user's profile."""&#10;    return {"id": user_id, "name": f"User {user_id}"}</code></pre>

### 提示图标

`python`

<pre v-pre><code>@mcp.prompt(&#10;    icons=[Icon(src="https://example.com/prompt-icon.png")]&#10;)&#10;def analyze_code(code: str):&#10;    """Create a prompt for code analysis."""&#10;    return f"Please analyze this code:\n\n{code}"</code></pre>

## 主题变量

**引入版本**　4.0.0

<p v-pre>MCP VS Code 和 GitHub 桌面等客户端在轻或暗的主题中使自己的界面变得很亮，为其中一个设计的图标很难看到对另一个，比如暗的标志消失在暗的侧边栏中。 <code>Icon</code> 上的 <code>theme</code> 字段告诉一个客户端一个UI主题图标是哪个设计对象，因此客户端可以显示保持可见的版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP clients like VS Code and GitHub Desktop render their own interface in either a light or dark theme, and an icon designed for one can be hard to see against the other, such as a dark logo that disappears into a dark sidebar. The <code>theme</code> field on <code>Icon</code> tells a client which UI theme an icon is designed for, so the client can display the version that stays visible.</p></details>

<p v-pre>提供两个带有互补 <code>theme</code> 值的图标，客户端选择一个与其当前外观匹配的图标：.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supply two icons with complementary <code>theme</code> values and the client picks the one that matches its current appearance:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp.types import Icon&#10;&#10;mcp = FastMCP(&#10;    name="WeatherService",&#10;    icons=[&#10;        Icon(src="https://weather.example.com/icon-light.png", theme="light"),&#10;        Icon(src="https://weather.example.com/icon-dark.png", theme="dark"),&#10;    ],&#10;)</code></pre>

<p v-pre>同一领域在工具、资源、资源模板和提示方面开展工作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The same field works on tools, resources, resource templates, and prompts:</p></details>

`python`

<pre v-pre><code>from mcp.types import Icon&#10;&#10;@mcp.tool(&#10;    icons=[&#10;        Icon(src="https://example.com/calculator-light.png", theme="light"),&#10;        Icon(src="https://example.com/calculator-dark.png", theme="dark"),&#10;    ]&#10;)&#10;def calculate_sum(a: int, b: int) -&gt; int:&#10;    """Add two numbers together."""&#10;    return a + b</code></pre>

<p v-pre>Omitting <code>theme</code> 表示图标被假定适合任何主题。 这样的选择是正确的，一个具有足够对比度的单一图标可以清晰地阅读，同时与光和暗背景相对。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Omitting <code>theme</code> means the icon is assumed suitable for any theme. That's the right choice for a single icon with enough contrast to read clearly against both light and dark backgrounds.</p></details>

## 使用数据 URIs

<p v-pre>对于小图标，或者当您想要直接嵌入图标而无需外部依赖时，使用数据URI. 这种方法消除了托管的需要，并确保图标总是可用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For small icons or when you want to embed the icon directly without external dependencies, use data URIs. This approach eliminates the need for hosting and ensures the icon is always available.</p></details>

`python`

<pre v-pre><code>from mcp.types import Icon&#10;&#10;# SVG icon as data URI&#10;svg_icon = Icon(&#10;    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCI+PHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6Ii8+PC9zdmc+",&#10;    mime_type="image/svg+xml"&#10;)&#10;&#10;@mcp.tool(icons=[svg_icon])&#10;def my_tool() -&gt; str:&#10;    """A tool with an embedded SVG icon."""&#10;    return "result"</code></pre>

### 从文件生成数据 URI

<p v-pre>FastMCP 提供了将本地图像文件转换成数据 URI的 <code>Image</code> 工具类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides the <code>Image</code> utility class to convert local image files into data URIs.</p></details>

`python`

<pre v-pre><code>from mcp.types import Icon&#10;from fastmcp.utilities.types import Image&#10;&#10;# Generate a data URI from a local image file&#10;img = Image(path="./assets/brand/favicon.png")&#10;icon = Icon(src=img.to_data_uri())&#10;&#10;@mcp.tool(icons=[icon])&#10;def file_icon_tool() -&gt; str:&#10;    """A tool with an icon generated from a local file."""&#10;    return "result"</code></pre>

<p v-pre>当您拥有本地图像资产并想要直接嵌入到服务器定义中时，此方法是有用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This approach is useful when you have local image assets and want to embed them directly in your server definition.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
