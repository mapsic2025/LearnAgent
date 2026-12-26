---
title: "本地提供方"
editLink: false
prev: false
next: false
outline: 2
---

# 本地提供方

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/providers/local.mdx) · [中文站对照](https://fastmcp.cn/servers/providers/local)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>默认的已注册的装饰部件的提供者</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default provider for decorator-registered components</p></details>

**引入版本**　3.0.0

<p v-pre><code>LocalProvider</code> 将您直接定义的组件存储在您的服务器上。 当您使用 <code>@mcp.tool</code> , <code>@mcp.resource</code> ，或 <code>@mcp.prompt</code> 时，您会添加您的服务器的 <code>LocalProvider</code> 组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>LocalProvider</code> stores components that you define directly on your server. When you use <code>@mcp.tool</code>, <code>@mcp.resource</code>, or <code>@mcp.prompt</code>, you're adding components to your server's <code>LocalProvider</code>.</p></details>

## 工作原理

<p v-pre>每台 FastMCP 服务器都有 <code>LocalProvider</code> 作为它的第一供应商。 通过装饰机或直接方法登记的部件储存于此：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every FastMCP server has a <code>LocalProvider</code> as its first provider. Components registered via decorators or direct methods are stored here:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;# These are stored in the server's `LocalProvider`&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    """Greet someone by name."""&#10;    return f"Hello, {name}!"&#10;&#10;@mcp.resource("data://config")&#10;def get_config() -&gt; str:&#10;    """Return configuration data."""&#10;    return '{"version": "1.0"}'&#10;&#10;@mcp.prompt&#10;def analyze(topic: str) -&gt; str:&#10;    """Create an analysis prompt."""&#10;    return f"Please analyze: {topic}"</code></pre>

<p v-pre>因为 <code>LocalProvider</code> 是先注册的，所以直接定义的组件会赢得与具有相同标识符和版本的挂载或代理组件的关联。 另一供应商的更高版本仍然胜出;见《提供商命令》。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because the <code>LocalProvider</code> is registered first, your directly-defined components win ties against mounted or proxied components with the same identifier and version. A higher version from another provider still wins; see Provider Order.</p></details>

[组件提供方概览](/mcp/fastmcp/servers/providers/overview)

## 构成部分登记

### 使用装饰器

<p v-pre>最常见的注册组件方式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The most common way to register components:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;&#10;@mcp.tool&#10;def my_tool(x: int) -&gt; str:&#10;    return str(x)&#10;&#10;@mcp.resource("data://info")&#10;def my_resource() -&gt; str:&#10;    return "info"&#10;&#10;@mcp.prompt&#10;def my_prompt(topic: str) -&gt; str:&#10;    return f"Discuss: {topic}"</code></pre>

### 使用直接方法

<p v-pre>也可以添加预建的组件对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also add pre-built component objects:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.prompts import Prompt&#10;from fastmcp.resources import Resource&#10;from fastmcp.tools import Tool&#10;&#10;&#10;def add(a: int, b: int) -&gt; int:&#10;    return a + b&#10;&#10;&#10;def read_info() -&gt; str:&#10;    return "info"&#10;&#10;&#10;def discuss(topic: str) -&gt; str:&#10;    return f"Discuss: {topic}"&#10;&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;my_tool = Tool.from_function(add, name="custom_tool")&#10;my_resource = Resource.from_function(read_info, uri="data://info")&#10;my_prompt = Prompt.from_function(discuss)&#10;&#10;mcp.add_tool(my_tool)&#10;mcp.add_resource(my_resource)&#10;mcp.add_prompt(my_prompt)</code></pre>

### 删除组件

<p v-pre>以名称或 URI 来删除组件。 除非通过 <code>version=</code> ，否则每个调用都会删除每个版本，并在无任何匹配时提出 <code>KeyError</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remove components by name or URI. Each call removes every version unless you pass <code>version=</code>, and raises <code>KeyError</code> when nothing matches:</p></details>

`python`

<pre v-pre><code>mcp.local_provider.remove_tool("my_tool")&#10;mcp.local_provider.remove_resource("data://info")&#10;mcp.local_provider.remove_prompt("my_prompt")</code></pre>

## 复制处理

<p v-pre>当尝试添加一个已经存在的组件时，行为取决于 <code>on_duplicate</code> 设置。 A <code>FastMCP</code> 服务器默认为 <code>"warn"</code> ; 独立 <code>LocalProvider</code> 默认为 <code>"error"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you try to add a component that already exists, the behavior depends on the <code>on_duplicate</code> setting. A <code>FastMCP</code> server defaults to <code>"warn"</code>; a standalone <code>LocalProvider</code> defaults to <code>"error"</code>.</p></details>

<table v-pre><tbody><tr><th>模式</th><th>行为</th></tr><tr><td><code>"warn"</code></td><td>记录警告并替换</td></tr><tr><td><code>"error"</code></td><td>提高 <code>ValueError</code></td></tr><tr><td><code>"replace"</code></td><td>静态替换</td></tr><tr><td><code>"ignore"</code></td><td>保留现有组成部分</td></tr></tbody></table>

<p v-pre>创建服务器时配置此功能：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configure this when creating the server:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer", on_duplicate="error")</code></pre>

## 组件可见度

**引入版本**　3.0.0

<p v-pre>组件可以在运行时被动态启用或禁用。 已禁用组件不出现在列表中，不能被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Components can be dynamically enabled or disabled at runtime. Disabled components don't appear in listings and can't be called.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;&#10;@mcp.tool(tags={"admin"})&#10;def delete_all() -&gt; str:&#10;    """Delete everything."""&#10;    return "Deleted"&#10;&#10;@mcp.tool&#10;def get_status() -&gt; str:&#10;    """Get system status."""&#10;    return "OK"&#10;&#10;# Disable admin tools&#10;mcp.disable(tags={"admin"})&#10;&#10;# Or only enable specific tools&#10;mcp.enable(names={"get_status"}, only=True)</code></pre>

<p v-pre>有关姓名、标签、密钥、允许列表模式和提供者级控制的全部文档可见度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Visibility for the full documentation on names, tags, keys, allowlist mode, and provider-level control.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

## 独立本地保护

<p v-pre>您可以独立创建本地服务器，并附加在多个服务器上：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can create a LocalProvider independently and attach it to multiple servers:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers import LocalProvider&#10;&#10;# Create a reusable provider&#10;shared_tools = LocalProvider()&#10;&#10;@shared_tools.tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;@shared_tools.resource("data://version")&#10;def get_version() -&gt; str:&#10;    return "1.0.0"&#10;&#10;# Attach to multiple servers&#10;server1 = FastMCP("Server1", providers=[shared_tools])&#10;server2 = FastMCP("Server2", providers=[shared_tools])</code></pre>

<p v-pre>这对于：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful for:</p></details>

<p v-pre>- 服务器共享组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Sharing components across servers</p></details>

<p v-pre>- 单独测试组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Testing components in isolation</p></details>

<p v-pre>- 建造可再利用的组件库</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Building reusable component libraries</p></details>

<p v-pre>独立供应商也支持以 <code>enable()</code> 和 <code>disable()</code> 进行能见度控制。 详情见Visuality.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standalone providers also support visibility control with <code>enable()</code> and <code>disable()</code>. See Visibility for details.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
