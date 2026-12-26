import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"组件可见性","description":"","frontmatter":{"title":"组件可见性","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/visibility.md","filePath":"mcp/fastmcp/servers/visibility.md"}'),n={name:"mcp/fastmcp/servers/visibility.md"};function i(r,e,d,c,l,m){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="组件可见性" tabindex="-1">组件可见性 <a class="header-anchor" href="#组件可见性" aria-label="Permalink to &quot;组件可见性&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/visibility.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/visibility" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>控制客户可用的哪些组件</p><details class="mcp-en"><summary>英文对照</summary><p>Control which components are available to clients</p></details><p><strong>引入版本</strong>　3.0.0</p><p>组件可以在运行时被动态启用或禁用。 已禁用的工具从列表中消失，无法调用。 这使得运行时间访问控制、特征标志和对上下文有敏感认识组件公开成为可能。</p><details class="mcp-en"><summary>英文对照</summary><p>Components can be dynamically enabled or disabled at runtime. A disabled tool disappears from listings and cannot be called. This enables runtime access control, feature flags, and context-aware component exposure.</p></details><h2 id="组件可见度" tabindex="-1">组件可见度 <a class="header-anchor" href="#组件可见度" aria-label="Permalink to &quot;组件可见度&quot;">​</a></h2><p>每个 FastMCP 服务器都提供 <code>enable()</code> 和 <code>disable()</code> 方法来控制组件可用性。</p><details class="mcp-en"><summary>英文对照</summary><p>Every FastMCP server provides <code>enable()</code> and <code>disable()</code> methods for controlling component availability.</p></details><h3 id="残废组件" tabindex="-1">残废组件 <a class="header-anchor" href="#残废组件" aria-label="Permalink to &quot;残废组件&quot;">​</a></h3><p><code>disable()</code> 方法标记组件为已禁用。 已禁用的组件从所有客户端查询中过滤出来。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>disable()</code> method marks components as disabled. Disabled components are filtered out from all client queries.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;Server&quot;)

@mcp.tool(tags={&quot;admin&quot;})
def delete_everything() -&gt; str:
    &quot;&quot;&quot;Delete all data.&quot;&quot;&quot;
    return &quot;Deleted&quot;

@mcp.tool(tags={&quot;admin&quot;})
def reset_system() -&gt; str:
    &quot;&quot;&quot;Reset the system.&quot;&quot;&quot;
    return &quot;Reset&quot;

@mcp.tool
def get_status() -&gt; str:
    &quot;&quot;&quot;Get system status.&quot;&quot;&quot;
    return &quot;OK&quot;

# Disable admin tools
mcp.disable(tags={&quot;admin&quot;})

# Clients only see: get_status</code></pre><h3 id="辅助组件" tabindex="-1">辅助组件 <a class="header-anchor" href="#辅助组件" aria-label="Permalink to &quot;辅助组件&quot;">​</a></h3><p><code>enable()</code> 方法重新启用之前已禁用组件。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>enable()</code> method re-enables previously disabled components.</p></details><p><code>python</code></p><pre><code># Re-enable admin tools
mcp.enable(tags={&quot;admin&quot;})

# Clients now see all three tools</code></pre><h2 id="目标设定构成部分" tabindex="-1">目标设定构成部分 <a class="header-anchor" href="#目标设定构成部分" aria-label="Permalink to &quot;目标设定构成部分&quot;">​</a></h2><p>每个过滤参数都以同样的方式缩小： <code>enable()</code> 和 <code>disable()</code> 在匹配你提供的所有标准的组件上行动。 联系最简单的一个表达你意图的人——通常是名字或标记。</p><details class="mcp-en"><summary>英文对照</summary><p>Every filter parameter narrows the same way: <code>enable()</code> and <code>disable()</code> act on the components matching all the criteria you supply. Reach for the simplest one that expresses your intent — usually names or tags.</p></details><h3 id="名称" tabindex="-1">名称 <a class="header-anchor" href="#名称" aria-label="Permalink to &quot;名称&quot;">​</a></h3><p><code>names</code> 匹配其名称的组件，或它们的URI来匹配资源和模板。 情况很普遍。</p><details class="mcp-en"><summary>英文对照</summary><p><code>names</code> matches components by their name, or by their URI for resources and templates. This is the common case.</p></details><p><code>python</code></p><pre><code># Disable a specific tool
mcp.disable(names={&quot;delete_everything&quot;})

# Disable several components at once
mcp.disable(names={&quot;reset_system&quot;, &quot;data://secrets&quot;})</code></pre><p>一个名称匹配到各个组件类型，因此一个工具和一个共享名称的提示都会受到影响。 仅需要一种类型时添加 <code>components</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>A name matches across component types, so a tool and a prompt that share a name are both affected. Add <code>components</code> when you want only one type.</p></details><p><code>python</code></p><pre><code># Disable only the tool named &quot;config&quot;, leaving the resource alone
mcp.disable(names={&quot;config&quot;}, components={&quot;tool&quot;})</code></pre><h3 id="标记" tabindex="-1">标记 <a class="header-anchor" href="#标记" aria-label="Permalink to &quot;标记&quot;">​</a></h3><p>用于散装操作的标记组组件。 创建组件时定义标记，然后由它们过滤。</p><details class="mcp-en"><summary>英文对照</summary><p>Tags group components for bulk operations. Define tags when creating components, then filter by them.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;Server&quot;)

@mcp.tool(tags={&quot;public&quot;, &quot;read&quot;})
def get_data() -&gt; str:
    return &quot;data&quot;

@mcp.tool(tags={&quot;admin&quot;, &quot;write&quot;})
def set_data(value: str) -&gt; str:
    return f&quot;Set: {value}&quot;

@mcp.tool(tags={&quot;admin&quot;, &quot;dangerous&quot;})
def delete_data() -&gt; str:
    return &quot;Deleted&quot;

# Disable all admin tools
mcp.disable(tags={&quot;admin&quot;})

# Disable all dangerous tools (some overlap with admin)
mcp.disable(tags={&quot;dangerous&quot;})</code></pre><p>部件如果有残疾标记，则被禁用。 组件不需要所有的标记;一个匹配就足够了。</p><details class="mcp-en"><summary>英文对照</summary><p>A component is disabled if it has any of the disabled tags. The component doesn&#39;t need all the tags; one match is enough.</p></details><h3 id="版本" tabindex="-1">版本 <a class="header-anchor" href="#版本" aria-label="Permalink to &quot;版本&quot;">​</a></h3><p>当一个组件有多个注册版本时， <code>names</code> 与每个版本匹配。 要在特定版本上采取行动，通过 <code>version</code> 过滤，并带有 <code>VersionSpec</code> . 未转换组件永远不匹配 <code>version</code> 过滤器。</p><details class="mcp-en"><summary>英文对照</summary><p>When a component has several registered versions, <code>names</code> matches every one of them. To act on a particular version, filter by <code>version</code> with a <code>VersionSpec</code>. Unversioned components never match a <code>version</code> filter.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/versioning.html">组件版本管理</a></p><p><code>python</code></p><pre><code>from fastmcp.utilities.versions import VersionSpec

# Retire v1 of every versioned component, leaving later versions live
mcp.disable(version=VersionSpec(eq=&quot;v1&quot;))</code></pre><h3 id="组件键" tabindex="-1">组件键 <a class="header-anchor" href="#组件键" aria-label="Permalink to &quot;组件键&quot;">​</a></h3><p><code>keys</code> 以他们的犬形键为目标，将类型，标识符，版本一起编码。 它是唯一能够单独挑出一个特定组件的一个特定版本的过滤器——当 <code>names</code> 会太宽的扫荡， <code>version</code> 会扫荡过多组件时使用它。</p><details class="mcp-en"><summary>英文对照</summary><p><code>keys</code> targets components by their canonical key, which encodes type, identifier, and version together. It is the only filter that can single out one specific version of one specific component — use it when <code>names</code> would sweep too broadly and <code>version</code> would sweep across too many components.</p></details><p><code>python</code></p><pre><code># Disable only v1 of search, leaving v1 of every other component untouched
mcp.disable(keys={&quot;tool:search@v1&quot;})</code></pre><p>键形取 <code>{type}:{identifier}@{version}</code> ，其中 <code>@</code> 将标识符与版本分开，并始终存在。 未变形组件有空版本，因此其密钥以空 <code>@</code> 结尾。</p><details class="mcp-en"><summary>英文对照</summary><p>Keys take the form <code>{type}:{identifier}@{version}</code>, where the <code>@</code> separates the identifier from the version and is always present. An unversioned component has an empty version, so its key ends in a bare <code>@</code>.</p></details><table><tbody><tr><th>构成部分</th><th>密钥格式</th><th>示例</th></tr><tr><td>工具</td><td><code>tool:{name}@{version}</code></td><td><code>tool:delete_everything@</code></td></tr><tr><td>资源</td><td><code>resource:{uri}@{version}</code></td><td><code>resource:data://config@</code></td></tr><tr><td>模板</td><td><code>template:{uri_template}@{version}</code></td><td><code>template:file://{path}@</code></td></tr><tr><td>提示模板</td><td><code>prompt:{name}@{version}</code></td><td><code>prompt:analyze@</code></td></tr></tbody></table><p>划界者是无条件的，因为资源URI本身可能包含 <code>@</code> . 总是释放它意味着一个键通过在最后的 <code>@</code> 上分解来解析，所以 <code>resource:data://user@example.com/profile@</code> 是明确的。</p><details class="mcp-en"><summary>英文对照</summary><p>The delimiter is unconditional because resource URIs may themselves contain <code>@</code>. Always emitting it means a key is parsed by splitting on the last <code>@</code>, so <code>resource:data://user@example.com/profile@</code> is unambiguous.</p></details><p><strong>警告</strong></p><p>键与精确的字符串平等相匹配，因此一个键省略了后缀 <code>@</code> —— <code>tool:delete_everything</code> 而不是 <code>tool:delete_everything@</code> ——无一匹配。 FastMCP 当它看到一个没有 <code>@</code> 的密钥时，会提出一个 <code>UserWarning</code> ，因为这样的密钥永远无法匹配。 首选 <code>names</code> 除非你需要版本级的精度，并读出一个键 <code>component.key</code> 而不是用手来拼凑。</p><details class="mcp-en"><summary>英文对照</summary><p>Keys are matched by exact string equality, so a key that omits the trailing <code>@</code> — <code>tool:delete_everything</code> rather than <code>tool:delete_everything@</code> — matches nothing. FastMCP raises a <code>UserWarning</code> when it sees a key with no <code>@</code>, since such a key can never match. Prefer <code>names</code> unless you need version-level precision, and read a key off <code>component.key</code> rather than assembling it by hand.</p></details><h3 id="组合过滤器" tabindex="-1">组合过滤器 <a class="header-anchor" href="#组合过滤器" aria-label="Permalink to &quot;组合过滤器&quot;">​</a></h3><p>单调中的标准相互缩小：一个组件必须满足其中每一个组件才能匹配。 将一个名字和标签结合起来，目标就是交叉点，而不是联盟。</p><details class="mcp-en"><summary>英文对照</summary><p>Criteria in a single call narrow each other: a component must satisfy every one of them to match. Combining a name with a tag targets the intersection, not the union.</p></details><p><code>python</code></p><pre><code># Disables debug_info only if it is ALSO tagged &quot;dangerous&quot;
mcp.disable(names={&quot;debug_info&quot;}, tags={&quot;dangerous&quot;})</code></pre><p>工会要行动，按标准打一通调用。 因为以后的调用只有在重叠时才会超越以前的，所以连续的禁用会累积。</p><details class="mcp-en"><summary>英文对照</summary><p>To act on a union, make one call per criterion. Because later calls override earlier ones only where they overlap, successive disables accumulate.</p></details><p><code>python</code></p><pre><code># Disables debug_info AND everything tagged &quot;dangerous&quot;
mcp.disable(names={&quot;debug_info&quot;})
mcp.disable(tags={&quot;dangerous&quot;})</code></pre><p><strong>警告</strong></p><p>互交很容易误读为结合，而匹配无事无事的规矩却默默失败。 <code>disable(names={&quot;debug_info&quot;}, tags={&quot;dangerous&quot;})</code> 当 <code>debug_info</code> 缺少该标记时，完全不禁使用任何内容——你打算隐藏的组件保持公开。</p><details class="mcp-en"><summary>英文对照</summary><p>Intersection is easy to misread as union, and a rule that matches nothing fails silently. <code>disable(names={&quot;debug_info&quot;}, tags={&quot;dangerous&quot;})</code> disables nothing at all when <code>debug_info</code> lacks that tag — the components you meant to hide stay exposed.</p></details><h2 id="允许列表模式" tabindex="-1">允许列表模式 <a class="header-anchor" href="#允许列表模式" aria-label="Permalink to &quot;允许列表模式&quot;">​</a></h2><p>默认情况下，可见度过滤会使用块列表模式：除非明确禁用，否则所有东西都会启用。 <code>only=True</code> 参数开关用于允许列表模式，其中只启用指定的组件。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, visibility filtering uses blocklist mode: everything is enabled unless explicitly disabled. The <code>only=True</code> parameter switches to allowlist mode, where only specified components are enabled.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;Server&quot;)

@mcp.tool(tags={&quot;safe&quot;})
def read_only_operation() -&gt; str:
    return &quot;Read&quot;

@mcp.tool(tags={&quot;safe&quot;})
def list_items() -&gt; list[str]:
    return [&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]

@mcp.tool(tags={&quot;dangerous&quot;})
def delete_all() -&gt; str:
    return &quot;Deleted&quot;

@mcp.tool
def untagged_tool() -&gt; str:
    return &quot;Untagged&quot;

# Only enable safe tools - everything else is disabled
mcp.enable(tags={&quot;safe&quot;}, only=True)

# Clients see: read_only_operation, list_items
# Disabled: delete_all, untagged_tool</code></pre><p>允许列表模式对于限制环境是有用的，因为您想要明确选择的组件而不是选择退出。</p><details class="mcp-en"><summary>英文对照</summary><p>Allowlist mode is useful for restrictive environments where you want to explicitly opt-in components rather than opt-out.</p></details><h3 id="允许列表行为" tabindex="-1">允许列表行为 <a class="header-anchor" href="#允许列表行为" aria-label="Permalink to &quot;允许列表行为&quot;">​</a></h3><p>当你打调用 <code>enable(only=True)</code> , FastMCP 增加了两个规则：</p><details class="mcp-en"><summary>英文对照</summary><p>When you call <code>enable(only=True)</code>, FastMCP adds two rules:</p></details><p>1. 一条规则，可以禁用每个组件，压倒先前所有内容 <code>enable()</code> 打开的调用，包括以前的允许列表</p><details class="mcp-en"><summary>英文对照</summary><p>1. A rule that disables every component, overriding everything earlier <code>enable()</code> calls turned on, including previous allowlists</p></details><p>2. 一条规则，使组件能够匹配您的标准</p><details class="mcp-en"><summary>英文对照</summary><p>2. A rule that enables the components matching your criteria</p></details><p><code>python</code></p><pre><code># Start fresh - only enable these specific tools
mcp.enable(names={&quot;safe_read&quot;, &quot;safe_write&quot;}, only=True)

# Later, switch to a different allowlist
mcp.enable(tags={&quot;production&quot;}, only=True)</code></pre><h3 id="订购和覆盖" tabindex="-1">订购和覆盖 <a class="header-anchor" href="#订购和覆盖" aria-label="Permalink to &quot;订购和覆盖&quot;">​</a></h3><p>后 <code>enable()</code> 和 <code>disable()</code> 调用超前的。 这使得您可以创建宽泛的规则，但有特定的例外。</p><details class="mcp-en"><summary>英文对照</summary><p>Later <code>enable()</code> and <code>disable()</code> calls override earlier ones. This lets you create broad rules with specific exceptions.</p></details><p><code>python</code></p><pre><code>mcp.enable(tags={&quot;api&quot;}, only=True)  # Allow all api-tagged
mcp.disable(names={&quot;api_admin&quot;})  # Later disable overrides for this tool

# api_admin is disabled because the later disable() overrides the allowlist</code></pre><p>可以通过在它之后再加一个 <code>enable()</code> 的调用来重新启用被禁用的东西。</p><details class="mcp-en"><summary>英文对照</summary><p>You can always re-enable something that was disabled by adding another <code>enable()</code> call after it.</p></details><h2 id="服务器对提供方" tabindex="-1">服务器对提供方 <a class="header-anchor" href="#服务器对提供方" aria-label="Permalink to &quot;服务器对提供方&quot;">​</a></h2><p>可见状态在两个层面运作：服务器和单个提供者。</p><details class="mcp-en"><summary>英文对照</summary><p>Visibility state operates at two levels: the server and individual providers.</p></details><h3 id="服务器级别" tabindex="-1">服务器级别 <a class="header-anchor" href="#服务器级别" aria-label="Permalink to &quot;服务器级别&quot;">​</a></h3><p>服务器级别的可见度状态适用于所有提供者的所有组件。 拨打 <code>mcp.enable()</code> 或 <code>mcp.disable()</code> 时，过滤客户端所看到的最终视图。</p><details class="mcp-en"><summary>英文对照</summary><p>Server-level visibility state applies to all components from all providers. When you call <code>mcp.enable()</code> or <code>mcp.disable()</code>, you&#39;re filtering the final view that clients see.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

main = FastMCP(&quot;Main&quot;)
sub_server = FastMCP(&quot;Sub&quot;)
main.mount(sub_server, namespace=&quot;api&quot;)

@main.tool(tags={&quot;internal&quot;})
def local_debug() -&gt; str:
    return &quot;Debug&quot;

# Disable internal tools from ALL sources
main.disable(tags={&quot;internal&quot;})</code></pre><h3 id="提供者级别" tabindex="-1">提供者级别 <a class="header-anchor" href="#提供者级别" aria-label="Permalink to &quot;提供者级别&quot;">​</a></h3><p>每个提供者可以增加自己的可见度变换。 这些在服务器级转换前运行，因此服务器可以覆盖提供者级的禁用功能。</p><details class="mcp-en"><summary>英文对照</summary><p>Each provider can add its own visibility transforms. These run before server-level transforms, so the server can override provider-level disables.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.providers import LocalProvider

# Create provider with visibility control
admin_tools = LocalProvider()

@admin_tools.tool(tags={&quot;admin&quot;})
def admin_action() -&gt; str:
    return &quot;Admin&quot;

@admin_tools.tool
def regular_action() -&gt; str:
    return &quot;Regular&quot;

# Disable at provider level
admin_tools.disable(tags={&quot;admin&quot;})

# Server can override if needed
mcp = FastMCP(&quot;Server&quot;, providers=[admin_tools])
mcp.enable(names={&quot;admin_action&quot;})  # Re-enables despite provider disable</code></pre><p>提供者级的转换对于设定服务器可以选择性地覆盖的默认可见度很有用。</p><details class="mcp-en"><summary>英文对照</summary><p>Provider-level transforms are useful for setting default visibility that servers can selectively override.</p></details><h3 id="层状变形" tabindex="-1">层状变形 <a class="header-anchor" href="#层状变形" aria-label="Permalink to &quot;层状变形&quot;">​</a></h3><p>提供方变换先运行，然后服务器变换。 之后的变换会超越先前的变换，所以服务器有最后的发言权。</p><details class="mcp-en"><summary>英文对照</summary><p>Provider transforms run first, then server transforms. Later transforms override earlier ones, so the server has final say.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.providers import LocalProvider

provider = LocalProvider()

@provider.tool(tags={&quot;feature&quot;, &quot;beta&quot;})
def new_feature() -&gt; str:
    return &quot;New&quot;

# Provider enables feature-tagged
provider.enable(tags={&quot;feature&quot;}, only=True)

# Server disables beta-tagged (runs after provider)
mcp = FastMCP(&quot;Server&quot;, providers=[provider])
mcp.disable(tags={&quot;beta&quot;})

# new_feature is disabled (server&#39;s later disable overrides provider&#39;s enable)</code></pre><h2 id="每次会议可见度" tabindex="-1">每次会议可见度 <a class="header-anchor" href="#每次会议可见度" aria-label="Permalink to &quot;每次会议可见度&quot;">​</a></h2><p>服务器级别的可见度变化同时影响所有连接客户端。 当需要不同的客户端来查看不同的组件时，使用每场会话的能见度来代替。</p><details class="mcp-en"><summary>英文对照</summary><p>Server-level visibility changes affect all connected clients simultaneously. When you need different clients to see different components, use per-session visibility instead.</p></details><p>会话的可见度让单个会话自定义其对现有组件的看法。 当一个工具调用 <code>ctx.enable_components()</code> 或 <code>ctx.disable_components()</code> 时，这些规则仅适用于本届会议。 其他会议继续看到全球的缺省。 这有利于逐步披露、基于角色的进入和点播功能激活等模式。</p><details class="mcp-en"><summary>英文对照</summary><p>Session visibility lets individual sessions customize their view of available components. When a tool calls <code>ctx.enable_components()</code> or <code>ctx.disable_components()</code>, those rules apply only to the current session. Other sessions continue to see the global defaults. This enables patterns like progressive disclosure, role-based access, and on-demand feature activation.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.context import Context

mcp = FastMCP(&quot;Session-Aware Server&quot;)

@mcp.tool(tags={&quot;premium&quot;})
def premium_analysis(data: str) -&gt; str:
    &quot;&quot;&quot;Advanced analysis available to premium users.&quot;&quot;&quot;
    return f&quot;Premium analysis of: {data}&quot;

@mcp.tool
async def unlock_premium(ctx: Context) -&gt; str:
    &quot;&quot;&quot;Unlock premium features for this session.&quot;&quot;&quot;
    await ctx.enable_components(tags={&quot;premium&quot;})
    return &quot;Premium features unlocked&quot;

@mcp.tool
async def reset_features(ctx: Context) -&gt; str:
    &quot;&quot;&quot;Reset to default feature set.&quot;&quot;&quot;
    await ctx.reset_visibility()
    return &quot;Features reset to defaults&quot;

# Premium tools are disabled globally by default
mcp.disable(tags={&quot;premium&quot;})</code></pre><p>所有会话都以 <code>premium_analysis</code> 隐藏开始。 当某届会议打调用 <code>unlock_premium</code> 时，该届届会可获得溢价工具，而其他届会则未受影响。 调用 <code>reset_features</code> 返回会话为全局默认值。</p><details class="mcp-en"><summary>英文对照</summary><p>All sessions start with <code>premium_analysis</code> hidden. When a session calls <code>unlock_premium</code>, that session gains access to premium tools while other sessions remain unaffected. Calling <code>reset_features</code> returns the session to the global defaults.</p></details><p>对于挂载服务器，这些规则使用该服务器的会话状态商店及其本地组件名称。 它所启用的组件可以通过父系统，包括通过命名空间，被列出和调用。 母机的可见度规则仍然适用于挂载暴露的组件。</p><details class="mcp-en"><summary>英文对照</summary><p>For a mounted server, these rules use that server&#39;s session state store and its local component names. Components it enables can be listed and called through the parent, including through a namespace. The parent&#39;s visibility rules still apply to the components exposed by the mount.</p></details><h3 id="如何制定会议规则" tabindex="-1">如何制定会议规则 <a class="header-anchor" href="#如何制定会议规则" aria-label="Permalink to &quot;如何制定会议规则&quot;">​</a></h3><p>届会规则凌驾于全球变换之上。 在列出组件时， FastMCP 首先应用全局性启用/可拆解规则，然后在顶端应用会话特定规则。 一次会话中的规则累积，以后的规则凌驾于同一部分的先前的规则之上。</p><details class="mcp-en"><summary>英文对照</summary><p>Session rules override global transforms. When listing components, FastMCP first applies global enable/disable rules, then applies session-specific rules on top. Rules within a session accumulate, and later rules override earlier ones for the same component.</p></details><p><code>python</code></p><pre><code>@mcp.tool
async def customize_session(ctx: Context) -&gt; str:
    # Enable finance tools for this session
    await ctx.enable_components(tags={&quot;finance&quot;})

    # Also enable admin tools
    await ctx.enable_components(tags={&quot;admin&quot;})

    # Later: disable a specific admin tool
    await ctx.disable_components(names={&quot;dangerous_admin_tool&quot;})

    return &quot;Session customized&quot;</code></pre><p>每次征召都为会议增加了一条规则。 <code>dangerous_admin_tool</code> 最终被禁用，因为其禁用规则是在管理员启用规则后添加的。</p><details class="mcp-en"><summary>英文对照</summary><p>Each call adds a rule to the session. The <code>dangerous_admin_tool</code> ends up disabled because its disable rule was added after the admin enable rule.</p></details><h3 id="过滤标准" tabindex="-1">过滤标准 <a class="header-anchor" href="#过滤标准" aria-label="Permalink to &quot;过滤标准&quot;">​</a></h3><p>会话可见度方法接受与 <code>server.enable()</code> 和 <code>server.disable()</code> 相同的过滤标准，加 <code>match_all</code> . 它们没有 <code>only</code> 参数;要构建会话许可列表，用 <code>match_all=True</code> 禁用，然后启用会话所应当看到的。</p><details class="mcp-en"><summary>英文对照</summary><p>The session visibility methods accept the same filter criteria as <code>server.enable()</code> and <code>server.disable()</code>, plus <code>match_all</code>. They have no <code>only</code> parameter; to build a session allowlist, disable with <code>match_all=True</code> and then enable what the session should see.</p></details><table><tbody><tr><th>参数</th><th>描述</th></tr><tr><td><code>names</code></td><td>匹配组件名称或 URI</td></tr><tr><td><code>keys</code></td><td>组件密钥(如：未转换工具的 <code>{&quot;tool:my_tool@&quot;}</code> ，或版本工具的 <code>{&quot;tool:my_tool@v1&quot;}</code> )</td></tr><tr><td><code>tags</code></td><td>要匹配的标记( 组件必须至少包含一个)</td></tr><tr><td><code>version</code></td><td>匹配的版本规范</td></tr><tr><td><code>components</code></td><td>组件类型 ( <code>{&quot;tool&quot;}</code> , <code>{&quot;resource&quot;}</code> , <code>{&quot;prompt&quot;}</code> , <code>{&quot;template&quot;}</code> ).</td></tr><tr><td><code>match_all</code></td><td>如果 <code>True</code> ，无论其他标准如何，匹配所有组件</td></tr></tbody></table><p><code>python</code></p><pre><code>from fastmcp.utilities.versions import VersionSpec

@mcp.tool
async def enable_recent_tools(ctx: Context) -&gt; str:
    &quot;&quot;&quot;Enable only tools from version 2.0.0 or later.&quot;&quot;&quot;
    await ctx.enable_components(
        version=VersionSpec(gte=&quot;2.0.0&quot;),
        components={&quot;tool&quot;}
    )
    return &quot;Recent tools enabled&quot;</code></pre><p>一种显式空 <code>names</code> 或 <code>keys</code> 设置不匹配组件，即使与其他过滤器结合，除非 <code>match_all=True</code> . 关闭参数或通过 <code>None</code> 以保留该标准不受限制。</p><details class="mcp-en"><summary>英文对照</summary><p>An explicit empty <code>names</code> or <code>keys</code> set matches no components, even when combined with other filters, unless <code>match_all=True</code>. Omit the parameter or pass <code>None</code> to leave that criterion unrestricted.</p></details><h3 id="mcp-2026-07-28-届会" tabindex="-1">MCP 2026-07-28 届会 <a class="header-anchor" href="#mcp-2026-07-28-届会" aria-label="Permalink to &quot;MCP 2026-07-28 届会&quot;">​</a></h3><p>MCP 2026-07-28 连接，是 FastMCP 客户端默认谈判，没有会话。 在这些连接上，会话规则被范围化到认证的用户，同样的身份 <code>UserSession</code> 使用，因此它们适用于用户制作的每一个连接。 没有认证， stdio 服务器为这个过程保留了一套规则，因为一个 stdio 服务器服务于一个单一的客户端。 一个未经认证的HTTP请求在请求之间没有携带任何识别其客户端的功能，因此 <code>enable_components()</code> , <code>disable_components()</code> , <code>reset_visibility()</code> 引起错误，而不是改变每个客户端所看到的。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP 2026-07-28 connections, which FastMCP clients negotiate by default, have no session. On those connections, session rules are scoped to the authenticated user, the same identity <code>UserSession</code> uses, so they apply to every connection that user makes. Without authentication, stdio servers keep one set of rules for the process, because a stdio server serves a single client. An unauthenticated HTTP request carries nothing that identifies its client between requests, so <code>enable_components()</code>, <code>disable_components()</code>, and <code>reset_visibility()</code> raise an error rather than changing what every client sees.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/sessions.html">会话状态</a></p><h3 id="自动通知" tabindex="-1">自动通知 <a class="header-anchor" href="#自动通知" aria-label="Permalink to &quot;自动通知&quot;">​</a></h3><p>当会话的能见度发生变化时， FastMCP 会自动向该会话发送通知。 客户端收到 <code>ToolListChangedNotification</code> , <code>ResourceListChangedNotification</code> , <code>PromptListChangedNotification</code> ，以便刷新其组件列表。 这些通知只发给受影响的会议。</p><details class="mcp-en"><summary>英文对照</summary><p>When session visibility changes, FastMCP automatically sends notifications to that session. Clients receive <code>ToolListChangedNotification</code>, <code>ResourceListChangedNotification</code>, and <code>PromptListChangedNotification</code> so they can refresh their component lists. These notifications go only to the affected session.</p></details><p>当指定 <code>components</code> 参数时， FastMCP 仅发送相关通知即可优化：</p><details class="mcp-en"><summary>英文对照</summary><p>When you specify the <code>components</code> parameter, FastMCP optimizes by sending only the relevant notifications:</p></details><p><code>python</code></p><pre><code># Only sends ToolListChangedNotification
await ctx.enable_components(tags={&quot;finance&quot;}, components={&quot;tool&quot;})

# Sends all three notifications (no components filter)
await ctx.enable_components(tags={&quot;finance&quot;})</code></pre><h3 id="命名空间激活模式" tabindex="-1">命名空间激活模式 <a class="header-anchor" href="#命名空间激活模式" aria-label="Permalink to &quot;命名空间激活模式&quot;">​</a></h3><p>一个常见的模式是将工具组织成命名空间，使用标记前缀，在全球范围禁用，然后提供激活工具，根据需要解锁命名空间：</p><details class="mcp-en"><summary>英文对照</summary><p>A common pattern organizes tools into namespaces using tag prefixes, disables them globally, then provides activation tools that unlock namespaces on demand:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.context import Context

server = FastMCP(&quot;Multi-Domain Assistant&quot;)

# Finance namespace
@server.tool(tags={&quot;namespace:finance&quot;})
def analyze_portfolio(symbols: list[str]) -&gt; str:
    return f&quot;Analysis for: {&#39;, &#39;.join(symbols)}&quot;

@server.tool(tags={&quot;namespace:finance&quot;})
def get_market_data(symbol: str) -&gt; dict:
    return {&quot;symbol&quot;: symbol, &quot;price&quot;: 150.25}

# Admin namespace
@server.tool(tags={&quot;namespace:admin&quot;})
def list_users() -&gt; list[str]:
    return [&quot;alice&quot;, &quot;bob&quot;, &quot;charlie&quot;]

# Activation tools - always visible
@server.tool
async def activate_finance(ctx: Context) -&gt; str:
    await ctx.enable_components(tags={&quot;namespace:finance&quot;})
    return &quot;Finance tools activated&quot;

@server.tool
async def activate_admin(ctx: Context) -&gt; str:
    await ctx.enable_components(tags={&quot;namespace:admin&quot;})
    return &quot;Admin tools activated&quot;

@server.tool
async def deactivate_all(ctx: Context) -&gt; str:
    await ctx.reset_visibility()
    return &quot;All namespaces deactivated&quot;

# Disable namespace tools globally
server.disable(tags={&quot;namespace:finance&quot;, &quot;namespace:admin&quot;})</code></pre><p>会话开始只看到激活工具。 调用 <code>activate_finance</code> 仅显示该届届会的融资工具。 多命名空间可以独立激活， <code>deactivate_all</code> 返回初始状态。</p><details class="mcp-en"><summary>英文对照</summary><p>Sessions start seeing only the activation tools. Calling <code>activate_finance</code> reveals finance tools for that session only. Multiple namespaces can be activated independently, and <code>deactivate_all</code> returns to the initial state.</p></details><h3 id="方法参考" tabindex="-1">方法参考 <a class="header-anchor" href="#方法参考" aria-label="Permalink to &quot;方法参考&quot;">​</a></h3><p>- <code>await ctx.enable_components(...) -&gt; None</code> :启用此会话的匹配组件</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>await ctx.enable_components(...) -&gt; None</code>: Enable matching components for this session</p></details><p>- <code>await ctx.disable_components(...) -&gt; None</code> : 禁用此会话的匹配组件</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>await ctx.disable_components(...) -&gt; None</code>: Disable matching components for this session</p></details><p>- <code>await ctx.reset_visibility() -&gt; None</code> :清除所有会话规则，返回全球默认值</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>await ctx.reset_visibility() -&gt; None</code>: Clear all session rules, returning to global defaults</p></details><h2 id="客户通知" tabindex="-1">客户通知 <a class="header-anchor" href="#客户通知" aria-label="Permalink to &quot;客户通知&quot;">​</a></h2><p>服务器级和提供者级 <code>enable()</code> 和 <code>disable()</code> 调用更改规则到位，不发送通知。 连接客户端在下次列出组件时看到更改。 会话可见度变化不同：它们自动通知受影响的会话，如自动通知中所述。</p><details class="mcp-en"><summary>英文对照</summary><p>Server-level and provider-level <code>enable()</code> and <code>disable()</code> calls change the rules in place and send no notifications. Connected clients see the change the next time they list components. Session visibility changes are different: they notify the affected session automatically, as described in Automatic Notifications.</p></details><p>要告诉客户在请求中所做的全球变化，请亲自从工具中发送通知。 这只涉及提出请求的会议。</p><details class="mcp-en"><summary>英文对照</summary><p>To tell a client about a global change made during a request, send the notification from the tool yourself. This reaches only the session that made the request.</p></details><p><code>python</code></p><pre><code>import mcp_types
from fastmcp import FastMCP
from fastmcp.server.context import Context

mcp = FastMCP(&quot;Server&quot;)

@mcp.tool
async def start_maintenance(ctx: Context) -&gt; str:
    &quot;&quot;&quot;Hide maintenance-tagged tools from every client.&quot;&quot;&quot;
    mcp.disable(tags={&quot;maintenance&quot;})
    await ctx.send_notification(mcp_types.ToolListChangedNotification())
    return &quot;Maintenance tools hidden&quot;</code></pre><h2 id="过滤逻辑" tabindex="-1">过滤逻辑 <a class="header-anchor" href="#过滤逻辑" aria-label="Permalink to &quot;过滤逻辑&quot;">​</a></h2><p>了解过滤逻辑有助于调试可见度状态问题。</p><details class="mcp-en"><summary>英文对照</summary><p>Understanding the filtering logic helps when debugging visibility state issues.</p></details><p><code>is_enabled()</code> 函数检查一个组件的内部元数据：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>is_enabled()</code> function checks a component&#39;s internal metadata:</p></details><p>1. 如果组件有 <code>meta.fastmcp._internal.visibility = False</code> ，则已禁用</p><details class="mcp-en"><summary>英文对照</summary><p>1. If the component has <code>meta.fastmcp._internal.visibility = False</code>, it&#39;s disabled</p></details><p>2. 如果组件有 <code>meta.fastmcp._internal.visibility = True</code> ，则启用</p><details class="mcp-en"><summary>英文对照</summary><p>2. If the component has <code>meta.fastmcp._internal.visibility = True</code>, it&#39;s enabled</p></details><p>3. 如果没有设置可见状态，默认启用组件</p><details class="mcp-en"><summary>英文对照</summary><p>3. If no visibility state is set, the component is enabled by default</p></details><p>当多次 <code>enable()</code> 和 <code>disable()</code> 通话时，按顺序进行变换。 后来的变换会超越以前的变换，所以最后的匹配变换会获胜。</p><details class="mcp-en"><summary>英文对照</summary><p>When multiple <code>enable()</code> and <code>disable()</code> calls are made, transforms are applied in order. Later transforms override earlier ones, so the last matching transform wins.</p></details><h2 id="可见的变形" tabindex="-1">可见的变形 <a class="header-anchor" href="#可见的变形" aria-label="Permalink to &quot;可见的变形&quot;">​</a></h2><p>在引擎盖下， <code>enable()</code> 和 <code>disable()</code> 增加 <code>Visibility</code> 变换到服务器或提供者。 <code>Visibility</code> 变形标记组件带有能见度元数据，在所有提供者和服务器变形完成后，服务器应用最终滤镜。</p><details class="mcp-en"><summary>英文对照</summary><p>Under the hood, <code>enable()</code> and <code>disable()</code> add <code>Visibility</code> transforms to the server or provider. The <code>Visibility</code> transform marks components with visibility metadata, and the server applies the final filter after all provider and server transforms complete.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.transforms import Visibility

mcp = FastMCP(&quot;Server&quot;)

# Using the convenience method (recommended)
mcp.disable(names={&quot;secret_tool&quot;})

# Equivalent to:
mcp.add_transform(Visibility(False, names={&quot;secret_tool&quot;}))</code></pre><p>服务器级变换超越了提供者级变换。 如果一个组件在提供者一级被禁用，但在服务器一级被启用，服务器一级 <code>enable()</code> 可以重新启用。</p><details class="mcp-en"><summary>英文对照</summary><p>Server-level transforms override provider-level transforms. If a component is disabled at the provider level but enabled at the server level, the server-level <code>enable()</code> can re-enable it.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,194)])])}const h=t(n,[["render",i]]);export{u as __pageData,h as default};
