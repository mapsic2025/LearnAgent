import{_ as o,o as t,c as r,a2 as a}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"本地提供方","description":"","frontmatter":{"title":"本地提供方","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/providers/local.md","filePath":"mcp/fastmcp/servers/providers/local.md"}'),s={name:"mcp/fastmcp/servers/providers/local.md"};function n(c,e,d,p,i,m){return t(),r("div",null,[...e[0]||(e[0]=[a(`<h1 id="本地提供方" tabindex="-1">本地提供方 <a class="header-anchor" href="#本地提供方" aria-label="Permalink to &quot;本地提供方&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/providers/local.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/providers/local" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>默认的已注册的装饰部件的提供者</p><details class="mcp-en"><summary>英文对照</summary><p>The default provider for decorator-registered components</p></details><p><strong>引入版本</strong>　3.0.0</p><p><code>LocalProvider</code> 将您直接定义的组件存储在您的服务器上。 当您使用 <code>@mcp.tool</code> , <code>@mcp.resource</code> ，或 <code>@mcp.prompt</code> 时，您会添加您的服务器的 <code>LocalProvider</code> 组件。</p><details class="mcp-en"><summary>英文对照</summary><p><code>LocalProvider</code> stores components that you define directly on your server. When you use <code>@mcp.tool</code>, <code>@mcp.resource</code>, or <code>@mcp.prompt</code>, you&#39;re adding components to your server&#39;s <code>LocalProvider</code>.</p></details><h2 id="工作原理" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>每台 FastMCP 服务器都有 <code>LocalProvider</code> 作为它的第一供应商。 通过装饰机或直接方法登记的部件储存于此：</p><details class="mcp-en"><summary>英文对照</summary><p>Every FastMCP server has a <code>LocalProvider</code> as its first provider. Components registered via decorators or direct methods are stored here:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;MyServer&quot;)

# These are stored in the server&#39;s \`LocalProvider\`
@mcp.tool
def greet(name: str) -&gt; str:
    &quot;&quot;&quot;Greet someone by name.&quot;&quot;&quot;
    return f&quot;Hello, {name}!&quot;

@mcp.resource(&quot;data://config&quot;)
def get_config() -&gt; str:
    &quot;&quot;&quot;Return configuration data.&quot;&quot;&quot;
    return &#39;{&quot;version&quot;: &quot;1.0&quot;}&#39;

@mcp.prompt
def analyze(topic: str) -&gt; str:
    &quot;&quot;&quot;Create an analysis prompt.&quot;&quot;&quot;
    return f&quot;Please analyze: {topic}&quot;</code></pre><p>因为 <code>LocalProvider</code> 是先注册的，所以直接定义的组件会赢得与具有相同标识符和版本的挂载或代理组件的关联。 另一供应商的更高版本仍然胜出;见《提供商命令》。</p><details class="mcp-en"><summary>英文对照</summary><p>Because the <code>LocalProvider</code> is registered first, your directly-defined components win ties against mounted or proxied components with the same identifier and version. A higher version from another provider still wins; see Provider Order.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/providers/overview.html">组件提供方概览</a></p><h2 id="构成部分登记" tabindex="-1">构成部分登记 <a class="header-anchor" href="#构成部分登记" aria-label="Permalink to &quot;构成部分登记&quot;">​</a></h2><h3 id="使用装饰器" tabindex="-1">使用装饰器 <a class="header-anchor" href="#使用装饰器" aria-label="Permalink to &quot;使用装饰器&quot;">​</a></h3><p>最常见的注册组件方式：</p><details class="mcp-en"><summary>英文对照</summary><p>The most common way to register components:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;MyServer&quot;)


@mcp.tool
def my_tool(x: int) -&gt; str:
    return str(x)

@mcp.resource(&quot;data://info&quot;)
def my_resource() -&gt; str:
    return &quot;info&quot;

@mcp.prompt
def my_prompt(topic: str) -&gt; str:
    return f&quot;Discuss: {topic}&quot;</code></pre><h3 id="使用直接方法" tabindex="-1">使用直接方法 <a class="header-anchor" href="#使用直接方法" aria-label="Permalink to &quot;使用直接方法&quot;">​</a></h3><p>也可以添加预建的组件对象：</p><details class="mcp-en"><summary>英文对照</summary><p>You can also add pre-built component objects:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.prompts import Prompt
from fastmcp.resources import Resource
from fastmcp.tools import Tool


def add(a: int, b: int) -&gt; int:
    return a + b


def read_info() -&gt; str:
    return &quot;info&quot;


def discuss(topic: str) -&gt; str:
    return f&quot;Discuss: {topic}&quot;


mcp = FastMCP(&quot;MyServer&quot;)

my_tool = Tool.from_function(add, name=&quot;custom_tool&quot;)
my_resource = Resource.from_function(read_info, uri=&quot;data://info&quot;)
my_prompt = Prompt.from_function(discuss)

mcp.add_tool(my_tool)
mcp.add_resource(my_resource)
mcp.add_prompt(my_prompt)</code></pre><h3 id="删除组件" tabindex="-1">删除组件 <a class="header-anchor" href="#删除组件" aria-label="Permalink to &quot;删除组件&quot;">​</a></h3><p>以名称或 URI 来删除组件。 除非通过 <code>version=</code> ，否则每个调用都会删除每个版本，并在无任何匹配时提出 <code>KeyError</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Remove components by name or URI. Each call removes every version unless you pass <code>version=</code>, and raises <code>KeyError</code> when nothing matches:</p></details><p><code>python</code></p><pre><code>mcp.local_provider.remove_tool(&quot;my_tool&quot;)
mcp.local_provider.remove_resource(&quot;data://info&quot;)
mcp.local_provider.remove_prompt(&quot;my_prompt&quot;)</code></pre><h2 id="复制处理" tabindex="-1">复制处理 <a class="header-anchor" href="#复制处理" aria-label="Permalink to &quot;复制处理&quot;">​</a></h2><p>当尝试添加一个已经存在的组件时，行为取决于 <code>on_duplicate</code> 设置。 A <code>FastMCP</code> 服务器默认为 <code>&quot;warn&quot;</code> ; 独立 <code>LocalProvider</code> 默认为 <code>&quot;error&quot;</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>When you try to add a component that already exists, the behavior depends on the <code>on_duplicate</code> setting. A <code>FastMCP</code> server defaults to <code>&quot;warn&quot;</code>; a standalone <code>LocalProvider</code> defaults to <code>&quot;error&quot;</code>.</p></details><table><tbody><tr><th>模式</th><th>行为</th></tr><tr><td><code>&quot;warn&quot;</code></td><td>记录警告并替换</td></tr><tr><td><code>&quot;error&quot;</code></td><td>提高 <code>ValueError</code></td></tr><tr><td><code>&quot;replace&quot;</code></td><td>静态替换</td></tr><tr><td><code>&quot;ignore&quot;</code></td><td>保留现有组成部分</td></tr></tbody></table><p>创建服务器时配置此功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Configure this when creating the server:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;MyServer&quot;, on_duplicate=&quot;error&quot;)</code></pre><h2 id="组件可见度" tabindex="-1">组件可见度 <a class="header-anchor" href="#组件可见度" aria-label="Permalink to &quot;组件可见度&quot;">​</a></h2><p><strong>引入版本</strong>　3.0.0</p><p>组件可以在运行时被动态启用或禁用。 已禁用组件不出现在列表中，不能被调用。</p><details class="mcp-en"><summary>英文对照</summary><p>Components can be dynamically enabled or disabled at runtime. Disabled components don&#39;t appear in listings and can&#39;t be called.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;MyServer&quot;)


@mcp.tool(tags={&quot;admin&quot;})
def delete_all() -&gt; str:
    &quot;&quot;&quot;Delete everything.&quot;&quot;&quot;
    return &quot;Deleted&quot;

@mcp.tool
def get_status() -&gt; str:
    &quot;&quot;&quot;Get system status.&quot;&quot;&quot;
    return &quot;OK&quot;

# Disable admin tools
mcp.disable(tags={&quot;admin&quot;})

# Or only enable specific tools
mcp.enable(names={&quot;get_status&quot;}, only=True)</code></pre><p>有关姓名、标签、密钥、允许列表模式和提供者级控制的全部文档可见度。</p><details class="mcp-en"><summary>英文对照</summary><p>See Visibility for the full documentation on names, tags, keys, allowlist mode, and provider-level control.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/visibility.html">组件可见性</a></p><h2 id="独立本地保护" tabindex="-1">独立本地保护 <a class="header-anchor" href="#独立本地保护" aria-label="Permalink to &quot;独立本地保护&quot;">​</a></h2><p>您可以独立创建本地服务器，并附加在多个服务器上：</p><details class="mcp-en"><summary>英文对照</summary><p>You can create a LocalProvider independently and attach it to multiple servers:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.providers import LocalProvider

# Create a reusable provider
shared_tools = LocalProvider()

@shared_tools.tool
def greet(name: str) -&gt; str:
    return f&quot;Hello, {name}!&quot;

@shared_tools.resource(&quot;data://version&quot;)
def get_version() -&gt; str:
    return &quot;1.0.0&quot;

# Attach to multiple servers
server1 = FastMCP(&quot;Server1&quot;, providers=[shared_tools])
server2 = FastMCP(&quot;Server2&quot;, providers=[shared_tools])</code></pre><p>这对于：</p><details class="mcp-en"><summary>英文对照</summary><p>This is useful for:</p></details><p>- 服务器共享组件</p><details class="mcp-en"><summary>英文对照</summary><p>- Sharing components across servers</p></details><p>- 单独测试组件</p><details class="mcp-en"><summary>英文对照</summary><p>- Testing components in isolation</p></details><p>- 建造可再利用的组件库</p><details class="mcp-en"><summary>英文对照</summary><p>- Building reusable component libraries</p></details><p>独立供应商也支持以 <code>enable()</code> 和 <code>disable()</code> 进行能见度控制。 详情见Visuality.</p><details class="mcp-en"><summary>英文对照</summary><p>Standalone providers also support visibility control with <code>enable()</code> and <code>disable()</code>. See Visibility for details.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/visibility.html">组件可见性</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,67)])])}const q=o(s,[["render",n]]);export{u as __pageData,q as default};
