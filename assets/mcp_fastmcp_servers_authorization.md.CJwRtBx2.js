import{_ as t,o,c as r,a2 as a}from"./chunks/framework.B3-UceDD.js";const h=JSON.parse('{"title":"授权","description":"","frontmatter":{"title":"授权","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/authorization.md","filePath":"mcp/fastmcp/servers/authorization.md"}'),s={name:"mcp/fastmcp/servers/authorization.md"};function n(c,e,i,u,d,l){return o(),r("div",null,[...e[0]||(e[0]=[a(`<h1 id="授权" tabindex="-1">授权 <a class="header-anchor" href="#授权" aria-label="Permalink to &quot;授权&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/authorization.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/authorization" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>使用可调用的授权检查控制组件的访问，通过过滤可见度和执行权限。</p><details class="mcp-en"><summary>英文对照</summary><p>Control access to components using callable-based authorization checks that filter visibility and enforce permissions.</p></details><p><strong>引入版本</strong>　3.0.0</p><p>授权控制被认证用户可以对您的 FastMCP 服务器做什么。 在认证验证身份(你是谁)的同时，授权决定访问(你能够做什么). FastMCP 提供一种基于可调用的授权系统，既在组件层面运作，也在全球通过中间软件运作。</p><details class="mcp-en"><summary>英文对照</summary><p>Authorization controls what authenticated users can do with your FastMCP server. While authentication verifies identity (who you are), authorization determines access (what you can do). FastMCP provides a callable-based authorization system that works at both the component level and globally via middleware.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/authentication.html">身份认证</a></p><p>授权模式以一个简单的概念为中心：接收当前请求的上下文并返回的可调用功能 <code>True</code> 允许访问或 <code>False</code> 拒绝访问。 多重检查与逻辑相结合，意味着所有检查都必须通过才能获准访问。</p><details class="mcp-en"><summary>英文对照</summary><p>The authorization model centers on a simple concept: callable functions that receive context about the current request and return <code>True</code> to allow access or <code>False</code> to deny it. Multiple checks combine with AND logic, meaning all checks must pass for access to be granted.</p></details><p><strong>说明</strong></p><p>授权依赖于 OAuth 仅可用HTTP 运算的符号(SSE, Streamable HTTP ). 在STDIO模式中，没有 OAuth 机制，因此 <code>get_access_token()</code> 返回 <code>None</code> ，所有认证检查都会跳过。 STDIO访问由本地执行环境控制;组件验证检查并不限制通过STDIO连接的进程。</p><details class="mcp-en"><summary>英文对照</summary><p>Authorization relies on OAuth tokens which are only available with HTTP transports (SSE, Streamable HTTP). In STDIO mode, there&#39;s no OAuth mechanism, so <code>get_access_token()</code> returns <code>None</code> and all auth checks are skipped. STDIO access is controlled by the local execution environment; component auth checks do not restrict the process connected over STDIO.</p></details><p><strong>说明</strong></p><p>当一个 <code>AuthProvider</code> 配置时，对 MCP 端点的所有请求都必须携带有效的符号——未经认证的请求在任何验证检查运行前在传输级别被拒绝。 因此，授权检查根据其范围和要求区分经认证的用户，而不是经认证的用户和未经认证的用户。</p><details class="mcp-en"><summary>英文对照</summary><p>When an <code>AuthProvider</code> is configured, all requests to the MCP endpoint must carry a valid token—unauthenticated requests are rejected at the transport level before any auth checks run. Authorization checks therefore differentiate between authenticated users based on their scopes and claims, not between authenticated and unauthenticated users.</p></details><h2 id="认证检查" tabindex="-1">认证检查 <a class="header-anchor" href="#认证检查" aria-label="Permalink to &quot;认证检查&quot;">​</a></h2><p>认证检查是任何接受 <code>AuthContext</code> 并返回布尔的可调用检查。 认证检查可以是同步的，也可以是同步的，因此需要执行Aync操作(如读取服务器状态或调用外部服务)的检查自然会起作用。</p><details class="mcp-en"><summary>英文对照</summary><p>An auth check is any callable that accepts an <code>AuthContext</code> and returns a boolean. Auth checks can be synchronous or asynchronous, so checks that need to perform async operations (like reading server state or calling external services) work naturally.</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth import AuthContext

def my_custom_check(ctx: AuthContext) -&gt; bool:
    # ctx.token is AccessToken | None
    # ctx.component is the Tool, Resource, or Prompt being accessed
    return ctx.token is not None and &quot;special&quot; in ctx.token.scopes</code></pre><p>FastMCP 提供三种内置的认证检查，涵盖共同的授权模式： <code>require_scopes</code> , <code>require_roles</code> , <code>restrict_tag</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP provides three built-in auth checks that cover common authorization patterns: <code>require_scopes</code>, <code>require_roles</code>, and <code>restrict_tag</code>.</p></details><h3 id="需要的显示器-s" tabindex="-1">需要的显示器(_S) <a class="header-anchor" href="#需要的显示器-s" aria-label="Permalink to &quot;需要的显示器(_S)&quot;">​</a></h3><p>基于范围的授权检查，指代包含所有指定的 OAuth 范围。 当提供多个范围时，所有范围都必须存在(AND逻辑).</p><details class="mcp-en"><summary>英文对照</summary><p>Scope-based authorization checks that the token contains all specified OAuth scopes. When multiple scopes are provided, all must be present (AND logic).</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import require_scopes

mcp = FastMCP(&quot;Scoped Server&quot;)

@mcp.tool(auth=require_scopes(&quot;admin&quot;))
def admin_operation() -&gt; str:
    &quot;&quot;&quot;Requires the &#39;admin&#39; scope.&quot;&quot;&quot;
    return &quot;Admin action completed&quot;

@mcp.tool(auth=require_scopes(&quot;read&quot;, &quot;write&quot;))
def read_write_operation() -&gt; str:
    &quot;&quot;&quot;Requires both &#39;read&#39; AND &#39;write&#39; scopes.&quot;&quot;&quot;
    return &quot;Read/write action completed&quot;</code></pre><h3 id="需要的动因-r" tabindex="-1">需要的动因(_R) <a class="header-anchor" href="#需要的动因-r" aria-label="Permalink to &quot;需要的动因(_R)&quot;">​</a></h3><p><strong>引入版本</strong>　4.0.0</p><p>范围标准化，因此 <code>require_scopes</code> 在各地都一样工作。 角色和团体不是国际身份证组织的一部分，因此每个身份提供者都将其置于不同的主张之下。 <code>require_roles</code> 处理比较并取一个 <code>extract</code> 调用，说明它在哪里看。</p><details class="mcp-en"><summary>英文对照</summary><p>Scopes are standardized, so <code>require_scopes</code> works the same everywhere. Roles and groups are not part of OIDC, so every identity provider puts them under a different claim. <code>require_roles</code> handles the comparison and takes an <code>extract</code> callable that tells it where to look.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import require_roles

def keycloak_roles(claims: dict) -&gt; list[str]:
    return claims[&quot;realm_access&quot;][&quot;roles&quot;]

mcp = FastMCP(&quot;Role Server&quot;)

@mcp.tool(auth=require_roles(&quot;admin&quot;, extract=keycloak_roles))
def admin_operation() -&gt; str:
    &quot;&quot;&quot;Requires the &#39;admin&#39; role.&quot;&quot;&quot;
    return &quot;Admin action completed&quot;

@mcp.tool(auth=require_roles(&quot;admin&quot;, &quot;auditor&quot;, extract=keycloak_roles))
def audited_admin_operation() -&gt; str:
    &quot;&quot;&quot;Requires both the &#39;admin&#39; AND &#39;auditor&#39; roles.&quot;&quot;&quot;
    return &quot;Audited admin action&quot;</code></pre><p>多个角色需要一起，匹配 <code>require_scopes</code> . 一种其主张缺乏路径的标志被完全否定而不是提出，因此提取器可以直接索引。</p><details class="mcp-en"><summary>英文对照</summary><p>Multiple roles are required together, matching <code>require_scopes</code>. A token whose claims lack the path entirely is denied rather than raising, so the extractor can index directly.</p></details><p>在调用地点保留索赔途径是指任何提供者的作品，包括形状不同寻常的作品。 共同地点：</p><details class="mcp-en"><summary>英文对照</summary><p>Keeping the claim path at the call site means any provider works, including ones with unusual shapes. Common locations:</p></details><table><tbody><tr><th>供应商</th><th>解析器</th></tr><tr><td>键盘</td><td><code>lambda c: c[&quot;realm_access&quot;][&quot;roles&quot;]</code></td></tr><tr><td>微软环境</td><td><code>lambda c: c[&quot;roles&quot;]</code></td></tr><tr><td>AWS Cognito</td><td><code>lambda c: c[&quot;cognito:groups&quot;]</code></td></tr><tr><td>自动 0</td><td><code>lambda c: c[&quot;permissions&quot;]</code></td></tr></tbody></table><p>申请表的填报，须先核实申请人的填报情况，然后才能进行。 Auth0的命名间隔自定义要求是每个租户配置的，而Entra根据应用表的不同而发出 <code>roles</code> 或 <code>groups</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Verify the claim against your own tenant before relying on it. Auth0&#39;s namespaced custom claims are configured per tenant, and Entra emits <code>roles</code> or <code>groups</code> depending on the app manifest.</p></details><p><strong>说明</strong></p><p><code>require_roles</code> 不能表示范围不足，因为 OAuth 无法请求角色。 角色否定表露为平面 <code>AuthorizationError</code> 而不是信号范围缺陷描述的 <code>insufficient_scope</code> 个挑战之一，它压制了随它而出现的任何范围缺陷——不应告诉被其角色阻拦的调用者去获得一个无法帮助他们的范围。 将 <code>require_roles</code> 与 <code>require_scopes</code> 合并，否则是细的：每当角色检查通过，都会像往常一样报告范围不足。</p><details class="mcp-en"><summary>英文对照</summary><p><code>require_roles</code> cannot signal a scope shortfall, because OAuth has no way to request a role. A role denial surfaces as a plain <code>AuthorizationError</code> rather than one of the <code>insufficient_scope</code> challenges described in Signaling Scope Shortfalls, and it suppresses any scope shortfall raised alongside it — a caller blocked by their role should not be told to go obtain a scope that would not help them. Combining <code>require_roles</code> with <code>require_scopes</code> is otherwise fine: whenever the role check passes, a scope shortfall is reported as usual.</p></details><h3 id="检查其他索赔" tabindex="-1">检查其他索赔 <a class="header-anchor" href="#检查其他索赔" aria-label="Permalink to &quot;检查其他索赔&quot;">​</a></h3><p><code>require_roles</code> 是普通案件的一种方便。 <code>AccessToken.claims</code> 持有着每个从符号上得到的主张，所以在其它任何事物上进行拼贴不需要特殊的API——只是一个读它的授权检查。</p><details class="mcp-en"><summary>英文对照</summary><p><code>require_roles</code> is a convenience for the common case. <code>AccessToken.claims</code> holds every claim from the token, so gating on anything else needs no special API — just an auth check that reads it.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import AuthCheck, AuthContext

mcp = FastMCP(&quot;Claim Server&quot;)

def require_tenant(tenant_id: str) -&gt; AuthCheck:
    &quot;&quot;&quot;Require the token to come from a specific tenant.&quot;&quot;&quot;
    def check(ctx: AuthContext) -&gt; bool:
        if ctx.token is None:
            return False
        return ctx.token.claims.get(&quot;tid&quot;) == tenant_id
    return check

@mcp.tool(auth=require_tenant(&quot;acme&quot;))
def tenant_operation() -&gt; str:
    &quot;&quot;&quot;Only callable by tokens issued for the acme tenant.&quot;&quot;&quot;
    return &quot;Tenant action completed&quot;</code></pre><p>同样的警告也是一样：这样的支票是不透明的，因此它抑制了对兄弟姐妹的范畴披露。</p><details class="mcp-en"><summary>英文对照</summary><p>The same caveat applies: a check like this is opaque, so it suppresses scope disclosure for its siblings.</p></details><h3 id="限制标签-t" tabindex="-1">限制标签(_T) <a class="header-anchor" href="#限制标签-t" aria-label="Permalink to &quot;限制标签(_T)&quot;">​</a></h3><p>基于标记的限制有条件地适用范围要求。 如果某个组件有指定的标记，则该符号必须具有所需的范围。 没有标记的组件不受影响。</p><details class="mcp-en"><summary>英文对照</summary><p>Tag-based restrictions apply scope requirements conditionally. If a component has the specified tag, the token must have the required scopes. Components without the tag are unaffected.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import restrict_tag
from fastmcp.server.middleware import AuthMiddleware

mcp = FastMCP(
    &quot;Tagged Server&quot;,
    middleware=[
        AuthMiddleware(auth=restrict_tag(&quot;admin&quot;, scopes=[&quot;admin&quot;]))
    ]
)

@mcp.tool(tags={&quot;admin&quot;})
def admin_tool() -&gt; str:
    &quot;&quot;&quot;Tagged &#39;admin&#39;, so requires &#39;admin&#39; scope.&quot;&quot;&quot;
    return &quot;Admin only&quot;

@mcp.tool(tags={&quot;public&quot;})
def public_tool() -&gt; str:
    &quot;&quot;&quot;Not tagged &#39;admin&#39;, so no scope required by the restriction.&quot;&quot;&quot;
    return &quot;Anyone can access&quot;</code></pre><h3 id="合并检查" tabindex="-1">合并检查 <a class="header-anchor" href="#合并检查" aria-label="Permalink to &quot;合并检查&quot;">​</a></h3><p>多个认证检查可以通过通过列表来合并。 所有检查都必须通过才能成功(AND逻辑).</p><details class="mcp-en"><summary>英文对照</summary><p>Multiple auth checks can be combined by passing a list. All checks must pass for authorization to succeed (AND logic).</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import require_scopes

mcp = FastMCP(&quot;Combined Auth Server&quot;)

@mcp.tool(auth=[require_scopes(&quot;admin&quot;), require_scopes(&quot;write&quot;)])
def secure_admin_action() -&gt; str:
    &quot;&quot;&quot;Requires both &#39;admin&#39; AND &#39;write&#39; scopes.&quot;&quot;&quot;
    return &quot;Secure admin action&quot;</code></pre><h3 id="自定义认证检查" tabindex="-1">自定义认证检查 <a class="header-anchor" href="#自定义认证检查" aria-label="Permalink to &quot;自定义认证检查&quot;">​</a></h3><p>任何接受 <code>AuthContext</code> 并返回 <code>bool</code> 的调用器都可以作为认证检查。 这样就可以根据象征性的主张、组件元数据或外部系统进行授权逻辑。</p><details class="mcp-en"><summary>英文对照</summary><p>Any callable that accepts <code>AuthContext</code> and returns <code>bool</code> can serve as an auth check. This enables authorization logic based on token claims, component metadata, or external systems.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import AuthCheck, AuthContext

mcp = FastMCP(&quot;Custom Auth Server&quot;)

def require_premium_user(ctx: AuthContext) -&gt; bool:
    &quot;&quot;&quot;Check for premium user status in token claims.&quot;&quot;&quot;
    if ctx.token is None:
        return False
    return ctx.token.claims.get(&quot;premium&quot;, False) is True

def require_access_level(minimum_level: int) -&gt; AuthCheck:
    &quot;&quot;&quot;Factory function for level-based authorization.&quot;&quot;&quot;
    def check(ctx: AuthContext) -&gt; bool:
        if ctx.token is None:
            return False
        user_level = ctx.token.claims.get(&quot;level&quot;, 0)
        return user_level &gt;= minimum_level
    return check

@mcp.tool(auth=require_premium_user)
def premium_feature() -&gt; str:
    &quot;&quot;&quot;Only for premium users.&quot;&quot;&quot;
    return &quot;Premium content&quot;

@mcp.tool(auth=require_access_level(5))
def advanced_feature() -&gt; str:
    &quot;&quot;&quot;Requires access level 5 or higher.&quot;&quot;&quot;
    return &quot;Advanced feature&quot;</code></pre><h3 id="async-auth-检查" tabindex="-1">Async Auth 检查 <a class="header-anchor" href="#async-auth-检查" aria-label="Permalink to &quot;Async Auth 检查&quot;">​</a></h3><p>Auth检查可以是 <code>async</code> 功能，当授权决定依赖于同步操作，如读取服务器状态或查询外部服务时，此功能是有用的。</p><details class="mcp-en"><summary>英文对照</summary><p>Auth checks can be <code>async</code> functions, which is useful when the authorization decision depends on asynchronous operations like reading server state or querying external services.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import AuthContext

mcp = FastMCP(&quot;Async Auth Server&quot;)

async def fetch_user_permissions(user_id: str | None) -&gt; set[str]:
    &quot;&quot;&quot;Look up a user&#39;s permissions in your own store.&quot;&quot;&quot;
    return set()

async def check_user_permissions(ctx: AuthContext) -&gt; bool:
    &quot;&quot;&quot;Async auth check that reads server state.&quot;&quot;&quot;
    if ctx.token is None:
        return False
    user_id = ctx.token.claims.get(&quot;sub&quot;)
    # Async operations work naturally in auth checks
    permissions = await fetch_user_permissions(user_id)
    return &quot;admin&quot; in permissions

@mcp.tool(auth=check_user_permissions)
def admin_tool() -&gt; str:
    return &quot;Admin action completed&quot;</code></pre><p>同步和同步检查可以自由合并在一个列表中——每个检查都按其类型处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Sync and async checks can be freely combined in a list — each check is handled according to its type.</p></details><h3 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h3><p>认证检查可以提出带有自定义消息的明文拒绝例外：</p><details class="mcp-en"><summary>英文对照</summary><p>Auth checks can raise exceptions for explicit denial with custom messages:</p></details><p>- <code>AuthorizationError</code> :用它的自定义信息传播，用于解释拒绝访问的原因</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>AuthorizationError</code>: Propagates with its custom message, useful for explaining why access was denied</p></details><p>- <code>InsufficientScopeError</code> :当否定是缺失范围时， <code>AuthMiddleware</code> 提出的 <code>AuthorizationError</code> 子类;它命名了调用者需要的范围</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>InsufficientScopeError</code>: A subclass of <code>AuthorizationError</code> raised by <code>AuthMiddleware</code> when the denial is a missing scope; it names the scopes the caller needs</p></details><p>-其他例外：为安全戴面具(内部记录，视为拒绝)</p><details class="mcp-en"><summary>英文对照</summary><p>- Other exceptions: Masked for security (logged internally, treated as denial)</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth import AuthContext
from fastmcp.exceptions import AuthorizationError

def require_verified_email(ctx: AuthContext) -&gt; bool:
    &quot;&quot;&quot;Require verified email with explicit denial message.&quot;&quot;&quot;
    if ctx.token is None:
        raise AuthorizationError(&quot;Authentication required&quot;)
    if not ctx.token.claims.get(&quot;email_verified&quot;):
        raise AuthorizationError(&quot;Email verification required&quot;)
    return True</code></pre><h2 id="构成部分一级授权" tabindex="-1">构成部分一级授权 <a class="header-anchor" href="#构成部分一级授权" aria-label="Permalink to &quot;构成部分一级授权&quot;">​</a></h2><p><code>auth</code> 关于装饰器的参数控制单个组件的可见度和访问。 当当前请求的验证检查失败时，组件会被隐藏在列表回复中，而直接访问返回则找不到。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>auth</code> parameter on decorators controls visibility and access for individual components. When auth checks fail for the current request, the component is hidden from list responses and direct access returns not-found.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import require_scopes

mcp = FastMCP(&quot;Component Auth Server&quot;)

@mcp.tool(auth=require_scopes(&quot;write&quot;))
def write_tool() -&gt; str:
    &quot;&quot;&quot;Only visible to users with &#39;write&#39; scope.&quot;&quot;&quot;
    return &quot;Written&quot;

@mcp.resource(&quot;secret://data&quot;, auth=require_scopes(&quot;read&quot;))
def secret_resource() -&gt; str:
    &quot;&quot;&quot;Only visible to users with &#39;read&#39; scope.&quot;&quot;&quot;
    return &quot;Secret data&quot;

@mcp.prompt(auth=require_scopes(&quot;admin&quot;))
def admin_prompt() -&gt; str:
    &quot;&quot;&quot;Only visible to users with &#39;admin&#39; scope.&quot;&quot;&quot;
    return &quot;Admin prompt content&quot;</code></pre><p><strong>说明</strong></p><p>组件级别 <code>auth</code> 既控制可见度(列表过滤)，也控制访问(直接查询返回，未发现未经授权的请求). 此外，使用 <code>AuthMiddleware</code> 来应用全服务器的授权规则，并获得对未经授权的行刑尝试的清晰的 <code>AuthorizationError</code> 回应。</p><details class="mcp-en"><summary>英文对照</summary><p>Component-level <code>auth</code> controls both visibility (list filtering) and access (direct lookups return not-found for unauthorized requests). Additionally use <code>AuthMiddleware</code> to apply server-wide authorization rules and get explicit <code>AuthorizationError</code> responses on unauthorized execution attempts.</p></details><h2 id="服务器级别授权" tabindex="-1">服务器级别授权 <a class="header-anchor" href="#服务器级别授权" aria-label="Permalink to &quot;服务器级别授权&quot;">​</a></h2><p>对于全服务器的授权执行，使用 <code>AuthMiddleware</code> . 这个中间软件将认证检查应用于全球所有组件——过滤列表回复，并用明确的 <code>AuthorizationError</code> 回复阻止未经授权的处决。 当拒绝是特别缺失的范畴时，错误会命名调用者需要的范畴。</p><details class="mcp-en"><summary>英文对照</summary><p>For server-wide authorization enforcement, use <code>AuthMiddleware</code>. This middleware applies auth checks globally to all components—filtering list responses and blocking unauthorized execution with explicit <code>AuthorizationError</code> responses. When the denial is specifically a missing scope, the error names the scopes the caller needs.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import require_scopes
from fastmcp.server.middleware import AuthMiddleware

mcp = FastMCP(
    &quot;Enforced Auth Server&quot;,
    middleware=[AuthMiddleware(auth=require_scopes(&quot;api&quot;))]
)

@mcp.tool
def any_tool() -&gt; str:
    &quot;&quot;&quot;Requires &#39;api&#39; scope to see AND call.&quot;&quot;&quot;
    return &quot;Protected&quot;</code></pre><h3 id="组件-auth-中件" tabindex="-1">组件 Auth + 中件 <a class="header-anchor" href="#组件-auth-中件" aria-label="Permalink to &quot;组件 Auth + 中件&quot;">​</a></h3><p>组件级 <code>auth</code> 和 <code>AuthMiddleware</code> 作为互补层一起工作。 中间软件对所有组件应用全服务器规则，而组件级的认证则会增加每个组件的要求。 检查两层，所有检查都必须通过。</p><details class="mcp-en"><summary>英文对照</summary><p>Component-level <code>auth</code> and <code>AuthMiddleware</code> work together as complementary layers. The middleware applies server-wide rules to all components, while component-level auth adds per-component requirements. Both layers are checked—all checks must pass.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import require_scopes, restrict_tag
from fastmcp.server.middleware import AuthMiddleware

mcp = FastMCP(
    &quot;Layered Auth Server&quot;,
    middleware=[
        AuthMiddleware(auth=restrict_tag(&quot;admin&quot;, scopes=[&quot;admin&quot;]))
    ]
)

# Requires &quot;write&quot; scope (component-level)
# Also requires &quot;admin&quot; scope if tagged &quot;admin&quot; (middleware-level)
@mcp.tool(auth=require_scopes(&quot;write&quot;), tags={&quot;admin&quot;})
def admin_write() -&gt; str:
    &quot;&quot;&quot;Requires both &#39;write&#39; AND &#39;admin&#39; scopes.&quot;&quot;&quot;
    return &quot;Admin write&quot;

# Requires &quot;write&quot; scope (component-level only)
@mcp.tool(auth=require_scopes(&quot;write&quot;))
def user_write() -&gt; str:
    &quot;&quot;&quot;Requires &#39;write&#39; scope.&quot;&quot;&quot;
    return &quot;User write&quot;</code></pre><h3 id="基于标签的全球授权" tabindex="-1">基于标签的全球授权 <a class="header-anchor" href="#基于标签的全球授权" aria-label="Permalink to &quot;基于标签的全球授权&quot;">​</a></h3><p>一个通用的图案使用 <code>restrict_tag</code> 和 <code>AuthMiddleware</code> ，以组件标记为基础应用范围要求。</p><details class="mcp-en"><summary>英文对照</summary><p>A common pattern uses <code>restrict_tag</code> with <code>AuthMiddleware</code> to apply scope requirements based on component tags.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import restrict_tag
from fastmcp.server.middleware import AuthMiddleware

mcp = FastMCP(
    &quot;Tag-Based Auth Server&quot;,
    middleware=[
        AuthMiddleware(auth=restrict_tag(&quot;admin&quot;, scopes=[&quot;admin&quot;])),
        AuthMiddleware(auth=restrict_tag(&quot;write&quot;, scopes=[&quot;write&quot;])),
    ]
)

@mcp.tool(tags={&quot;admin&quot;})
def delete_all_data() -&gt; str:
    &quot;&quot;&quot;Requires &#39;admin&#39; scope.&quot;&quot;&quot;
    return &quot;Deleted&quot;

@mcp.tool(tags={&quot;write&quot;})
def update_record(id: str, data: str) -&gt; str:
    &quot;&quot;&quot;Requires &#39;write&#39; scope.&quot;&quot;&quot;
    return f&quot;Updated {id}&quot;

@mcp.tool
def read_record(id: str) -&gt; str:
    &quot;&quot;&quot;No tag restrictions, accessible to all.&quot;&quot;&quot;
    return f&quot;Record {id}&quot;</code></pre><p>带有版本组件的中件会自行检查每个版本。 当它隐藏一个工具的最高版本，资源，或来自一个调用器的提示时，列表显示，调用器是他们被允许使用的最高版本，并且请求没有命名版本运行同一版本。</p><details class="mcp-en"><summary>英文对照</summary><p>With versioned components, the middleware checks each version on its own. When it hides the highest version of a tool, resource, or prompt from a caller, the list shows that caller the highest version they&#39;re allowed to use, and a request that names no version runs that same version.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/versioning.html">组件版本管理</a></p><h3 id="信号范围不足" tabindex="-1">信号范围不足 <a class="header-anchor" href="#信号范围不足" aria-label="Permalink to &quot;信号范围不足&quot;">​</a></h3><p><strong>引入版本</strong>　4.0.0</p><p>否认如果说能解决它的话，会更有用。 当 <code>AuthMiddleware</code> 因为信使缺少了范围而屏蔽了一个调用——而不是因为某些其他政策拒绝了它——它提出了 <code>InsufficientScopeError</code> ，它带有其 <code>required_scopes</code> 属性中被调用者需要的特定范围。 读错的代理人确切知道重新授权的范围，而不是盲目地对不透明的拒绝进行重复试验。</p><details class="mcp-en"><summary>英文对照</summary><p>A denial is more useful when it says what would fix it. When <code>AuthMiddleware</code> blocks a call because the token is missing scopes — rather than because some other policy rejected it — it raises <code>InsufficientScopeError</code>, which carries the specific scopes the caller needs in its <code>required_scopes</code> attribute. An agent that reads the error knows exactly which scopes to re-authorize for, instead of retrying blindly against an opaque refusal.</p></details><p><code>InsufficientScopeError</code> 子类 <code>AuthorizationError</code> ，因此，现有抓 <code>AuthorizationError</code> 的处理器继续抓它，而关于你的错误处理，则无需更改来采纳这个。</p><details class="mcp-en"><summary>英文对照</summary><p><code>InsufficientScopeError</code> subclasses <code>AuthorizationError</code>, so existing handlers that catch <code>AuthorizationError</code> keep catching it and nothing about your error handling has to change to adopt this.</p></details><p>只有瞄准镜指定了符号* 黑*，所以重新授权可以累积权限而不是替换权限。 打调用的人拿着 <code>read</code> 需要帮助 <code>read</code> 财务报告和已审计财务报表 <code>write</code> 被告知要获得 <code>write</code> 独自一人，并保持 <code>read</code> 透过重新授权。 当若干范围要求一次失败时，每个未达到的范围都一起报告——一个调用者在一轮中都给予它们，在重试中成功，而不是在获得第一个范围后才发现下一个缺失的范围。</p><details class="mcp-en"><summary>英文对照</summary><p>Only the scopes the token *lacks* are named, so re-authorizing accumulates permissions rather than replacing them. A caller holding <code>read</code> that needs <code>read</code> and <code>write</code> is told to obtain <code>write</code> alone, and keeps <code>read</code> through the re-authorization. When several scope requirements fail at once, every unmet scope is reported together — a caller granted them all in one round succeeds on the retry, instead of discovering the next missing scope only after obtaining the first.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.exceptions import InsufficientScopeError
from fastmcp.server.auth import require_scopes
from fastmcp.server.middleware import AuthMiddleware

mcp = FastMCP(
    &quot;Step-Up Server&quot;,
    middleware=[AuthMiddleware(auth=require_scopes(&quot;read&quot;, &quot;write&quot;))],
)

@mcp.tool
def update_record(id: str) -&gt; str:
    &quot;&quot;&quot;Requires both &#39;read&#39; and &#39;write&#39;.&quot;&quot;&quot;
    return f&quot;Updated {id}&quot;

# A token holding only &quot;read&quot; is denied with:
#   InsufficientScopeError(required_scopes=[&quot;write&quot;])</code></pre><p>这涉及若干 <code>AuthMiddleware</code> 个案例，而不仅仅是一个案例中的几个检查。 在基于标记的配置中，每个中间件贡献自己的要求，第一个找到缺口的则报告其他的与自己的要求一起的要求——所以一个重授权覆盖整个链条而不是一个层一次。</p><details class="mcp-en"><summary>英文对照</summary><p>This holds across several <code>AuthMiddleware</code> instances too, not just several checks within one. In the tag-based configuration each middleware contributes its own requirement, and the first to find a shortfall reports the requirements of the others alongside its own — so one re-authorization covers the whole chain rather than one layer at a time.</p></details><p>只有在范围要求是造成拒绝的实际原因时才报告存在短缺。 如果把检查和非范围检查结合起来，就拒绝要求——比如说，租户政策——拒绝保留一个平坦的 <code>AuthorizationError</code> ，并完全没有标注任何范围。 取消对调用者无法到达的部件的面积要求，将泄露有关其无权查看的部件的信息。</p><details class="mcp-en"><summary>英文对照</summary><p>A shortfall is reported only when the scope requirement is what actually caused the denial. If you combine checks and a non-scope check rejects the request — a tenant policy, say — the denial stays a plain <code>AuthorizationError</code> and names no scopes at all. Disclosing a scope requirement for a component the caller could not reach anyway would leak information about components they are not authorized to see.</p></details><p>这条规则也制约了总和。 合并要求只达到链条下方，因为请求本身会走的很远：它停留在第一层，进行自定义检查，因为该层是否在运行之前就承认调用者，而且运行早会触发请求尚未达到的授权逻辑。 有关要求在那个地点或以后，放在一个未经核实的大门后面，被排除在外。</p><details class="mcp-en"><summary>英文对照</summary><p>That rule also bounds what gets aggregated. Combining requirements only reaches as far down the chain as the request itself would have gone: it stops at the first layer holding a custom check, since whether that layer would admit the caller is unknown until it runs, and running it early would trigger authorization logic the request had not reached yet. Requirements at or beyond that point sit behind an unverified gate and are left out.</p></details><p>因此链条早期的自定义检查使得所报道的集部分化，一个调用者可能需要不止一个回合才能满足一切。 报告的内容是完整的，如果前面的层是只限范围，而保守的，否则：它可能比整个链条所要求的范围更小，但它从来不会为可能拒绝调用者的政策背后的范畴命名。</p><details class="mcp-en"><summary>英文对照</summary><p>So a custom check early in the chain makes the reported set partial, and a caller may need more than one round to satisfy everything. The reported set is complete when the layers ahead are scope-only and conservative otherwise: it may name fewer scopes than the full chain requires, but it never names scopes behind a policy that might reject the caller regardless.</p></details><p><strong>说明</strong></p><p>此选项命名了错误中缺失的瞄准镜，而不是排放 HTTP <code>403</code> 挑战。 每工具拒绝是 JSON-RPC 个在 <code>200</code> 个响应中携带的错误，因此该层没有HTTP状态可以附加一个 <code>WWW-Authenticate</code> 个头。 Token级范围失败——当符号不能满足服务器自身 <code>required_scopes</code> 时，是传输中间软件处理的一个单独关切，它确实将一个光谱校正 <code>403</code> 与 <code>insufficient_scope</code> 挑战返回。</p><details class="mcp-en"><summary>英文对照</summary><p>This names the missing scopes in the error rather than emitting an HTTP <code>403</code> challenge. A per-tool denial is a JSON-RPC error carried inside a <code>200</code> response, so there is no HTTP status at that layer to attach a <code>WWW-Authenticate</code> header to. Token-level scope failures — where the token does not satisfy the server&#39;s own <code>required_scopes</code> — are a separate concern handled by the transport middleware, which does return a spec-correct <code>403</code> with an <code>insufficient_scope</code> challenge.</p></details><h2 id="访问工具中的托肯" tabindex="-1">访问工具中的托肯 <a class="header-anchor" href="#访问工具中的托肯" aria-label="Permalink to &quot;访问工具中的托肯&quot;">​</a></h2><p>工具可以使用 <code>get_access_token()</code> 从 <code>fastmcp.server.dependencies</code> 访问当前认证符。 这使得各种工具能够根据用户身份或权限作出决定，而不只是简单的授权检查。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools can access the current authentication token using <code>get_access_token()</code> from <code>fastmcp.server.dependencies</code>. This enables tools to make decisions based on user identity or permissions beyond simple authorization checks.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.dependencies import get_access_token

mcp = FastMCP(&quot;Token Access Server&quot;)

@mcp.tool
def personalized_greeting() -&gt; str:
    &quot;&quot;&quot;Greet the user based on their token claims.&quot;&quot;&quot;
    token = get_access_token()

    if token is None:
        return &quot;Hello, guest!&quot;

    name = token.claims.get(&quot;name&quot;, &quot;user&quot;)
    return f&quot;Hello, {name}!&quot;

@mcp.tool
def user_dashboard() -&gt; dict:
    &quot;&quot;&quot;Return user-specific data based on token.&quot;&quot;&quot;
    token = get_access_token()

    if token is None:
        return {&quot;error&quot;: &quot;Not authenticated&quot;}

    return {
        &quot;client_id&quot;: token.client_id,
        &quot;scopes&quot;: token.scopes,
        &quot;claims&quot;: token.claims,
    }</code></pre><h2 id="参考" tabindex="-1">参考 <a class="header-anchor" href="#参考" aria-label="Permalink to &quot;参考&quot;">​</a></h2><h3 id="accesstoken" tabindex="-1">AccessToken <a class="header-anchor" href="#accesstoken" aria-label="Permalink to &quot;AccessToken&quot;">​</a></h3><p><code>AccessToken</code> 对象包含从 OAuth 符中提取的信息。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>AccessToken</code> object contains information extracted from the OAuth token.</p></details><table><tbody><tr><th>财产</th><th>类型</th><th>描述</th></tr><tr><td><code>token</code></td><td><code>str</code></td><td>原始符号字符串</td></tr><tr><td><code>client_id</code></td><td><code>str</code></td><td>OAuth 客户端标识符</td></tr><tr><td><code>scopes</code></td><td><code>list[str]</code></td><td>OAuth 授予范围</td></tr><tr><td><code>expires_at</code></td><td><code>int \\| None</code></td><td>以秒计的 Unix 时间戳表示过期</td></tr><tr><td><code>claims</code></td><td><code>dict[str, Any]</code></td><td>JWT 的所有索赔或自定义的代号数据</td></tr></tbody></table><h3 id="authcontext" tabindex="-1">AuthContext <a class="header-anchor" href="#authcontext" aria-label="Permalink to &quot;AuthContext&quot;">​</a></h3><p><code>AuthContext</code> 数据类被传递到所有认证检查函数。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>AuthContext</code> dataclass is passed to all auth check functions.</p></details><table><tbody><tr><th>财产</th><th>类型</th><th>描述</th></tr><tr><td><code>token</code></td><td><code>AccessToken \\| None</code></td><td>当前访问符，或者 <code>None</code> 如果未认证</td></tr><tr><td><code>component</code></td><td><code>Tool \\| Resource \\| Prompt</code></td><td>正在访问的组件</td></tr></tbody></table><p>访问组件对象可以使根据标记、名称或自定义属性等元数据作出授权决定。</p><details class="mcp-en"><summary>英文对照</summary><p>Access to the component object enables authorization decisions based on metadata like tags, name, or custom properties.</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth import AuthContext

def require_matching_tag(ctx: AuthContext) -&gt; bool:
    &quot;&quot;&quot;Require a scope matching each of the component&#39;s tags.&quot;&quot;&quot;
    if ctx.token is None:
        return False
    user_scopes = set(ctx.token.scopes)
    return ctx.component.tags.issubset(user_scopes)</code></pre><h3 id="进口" tabindex="-1">进口 <a class="header-anchor" href="#进口" aria-label="Permalink to &quot;进口&quot;">​</a></h3><p><code>python</code></p><pre><code>from fastmcp.server.auth import (
    AccessToken,       # Token with .token, .client_id, .scopes, .expires_at, .claims
    AuthContext,       # Context with .token, .component
    AuthCheck,         # Type alias: sync or async Callable[[AuthContext], bool]
    require_scopes,    # Built-in: requires specific scopes
    require_roles,     # Built-in: requires roles read from token claims
    restrict_tag,      # Built-in: tag-based scope requirements
    run_auth_checks,   # Utility: run checks with AND logic
)

from fastmcp.exceptions import (
    AuthorizationError,        # Denial with a custom message
    InsufficientScopeError,    # Subclass of AuthorizationError; has .required_scopes
)

from fastmcp.server.middleware import AuthMiddleware</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,155)])])}const m=t(s,[["render",n]]);export{h as __pageData,m as default};
