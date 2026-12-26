import{_ as t,o as a,c as o,a2 as r}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"命名空间转换","description":"","frontmatter":{"title":"命名空间转换","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/transforms/namespace.md","filePath":"mcp/fastmcp/servers/transforms/namespace.md"}'),c={name:"mcp/fastmcp/servers/transforms/namespace.md"};function s(n,e,d,p,m,i){return a(),o("div",null,[...e[0]||(e[0]=[r(`<h1 id="命名空间转换" tabindex="-1">命名空间转换 <a class="header-anchor" href="#命名空间转换" aria-label="Permalink to &quot;命名空间转换&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/transforms/namespace.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/transforms/namespace" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>前缀组件名称以预防冲突</p><details class="mcp-en"><summary>英文对照</summary><p>Prefix component names to prevent conflicts</p></details><p><strong>引入版本</strong>　3.0.0</p><p><code>Namespace</code> 变换前缀所有组件名称，在编组多个服务器时可防止冲突。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>Namespace</code> transform prefixes all component names, preventing conflicts when composing multiple servers.</p></details><p>工具和提示接收到一个下划线分隔的前缀。 资源与模板配有 <code>scheme://</code> URI获得路径区块前缀。 無 <code>://</code> URIs，如 <code>urn:example:config</code> ，在上市和阅读上均保持不变。 它们可以碰撞到命名空间;平等的标识符遵循正常的提供者解析命令。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools and prompts receive an underscore-separated prefix. Resources and templates with <code>scheme://</code> URIs receive a path-segment prefix. URIs without <code>://</code>, such as <code>urn:example:config</code>, remain unchanged for both listing and reading. They can collide across namespaces; equal identifiers follow the normal provider resolution order.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/composition.html">组合服务器</a></p><table><tbody><tr><th>构成部分</th><th>原样</th><th>与 <code>Namespace(&quot;api&quot;)</code> (中文(简体) ).</th></tr><tr><td>工具</td><td><code>my_tool</code></td><td><code>api_my_tool</code></td></tr><tr><td>提示模板</td><td><code>my_prompt</code></td><td><code>api_my_prompt</code></td></tr><tr><td>资源</td><td><code>data://info</code></td><td><code>data://api/info</code></td></tr><tr><td>模板</td><td><code>data://{id}</code></td><td><code>data://api/{id}</code></td></tr></tbody></table><p>资源链接，一个命名空间工具或提示返回获得相同的URI前缀，所以客户端可以通过返回它的服务器读取返回的链接。 安装在服务器上的工具或提示 <code>namespace=&quot;api&quot;</code> 返回一个 <code>ResourceLink</code> 改为 <code>data://info</code> 连接客户端 <code>data://api/info</code> . 每个 <code>scheme://</code> 链接都以这种方式重写，包括服务器不服务的URL，因此一个命名空间工具的或proo的链接到 <code>https://example.com/x</code> 变为 <code>https://api/example.com/x</code> . 如果外部 URL 无法不修改到客户端，则返回该外部 URL作为文本。</p><details class="mcp-en"><summary>英文对照</summary><p>Resource links that a namespaced tool or prompt returns get the same URI prefix, so a client can read a returned link through the server that returned it. A tool or prompt on a server mounted with <code>namespace=&quot;api&quot;</code> that returns a <code>ResourceLink</code> to <code>data://info</code> reaches the client as a link to <code>data://api/info</code>. Every <code>scheme://</code> link is rewritten this way, including URLs the server doesn&#39;t serve, so a namespaced tool&#39;s or prompt&#39;s link to <code>https://example.com/x</code> becomes <code>https://api/example.com/x</code>. Return an external URL as text if it must reach the client unchanged.</p></details><p>最常见的用途是通过 <code>mount()</code> 方法的 <code>namespace</code> 参数。</p><details class="mcp-en"><summary>英文对照</summary><p>The most common use is through the <code>mount()</code> method&#39;s <code>namespace</code> parameter.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

weather = FastMCP(&quot;Weather&quot;)
calendar = FastMCP(&quot;Calendar&quot;)

@weather.tool
def get_data() -&gt; str:
    return &quot;Weather data&quot;

@calendar.tool
def get_data() -&gt; str:
    return &quot;Calendar data&quot;

# Without namespacing, these would conflict
main = FastMCP(&quot;Main&quot;)
main.mount(weather, namespace=&quot;weather&quot;)
main.mount(calendar, namespace=&quot;calendar&quot;)

# Clients see: weather_get_data, calendar_get_data</code></pre><p>也可以直接使用 <code>Namespace</code> 变换应用命名间隔。</p><details class="mcp-en"><summary>英文对照</summary><p>You can also apply namespacing directly using the <code>Namespace</code> transform.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.transforms import Namespace

mcp = FastMCP(&quot;Server&quot;)

@mcp.tool
def greet(name: str) -&gt; str:
    return f&quot;Hello, {name}!&quot;

# Namespace all components
mcp.add_transform(Namespace(&quot;api&quot;))

# Tool is now: api_greet</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,24)])])}const h=t(c,[["render",s]]);export{u as __pageData,h as default};
