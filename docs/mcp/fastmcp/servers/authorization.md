---
title: "授权"
editLink: false
prev: false
next: false
outline: 2
---

# 授权

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/authorization.mdx) · [中文站对照](https://fastmcp.cn/servers/authorization)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用可调用的授权检查控制组件的访问，通过过滤可见度和执行权限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Control access to components using callable-based authorization checks that filter visibility and enforce permissions.</p></details>

**引入版本**　3.0.0

<p v-pre>授权控制被认证用户可以对您的 FastMCP 服务器做什么。 在认证验证身份(你是谁)的同时，授权决定访问(你能够做什么). FastMCP 提供一种基于可调用的授权系统，既在组件层面运作，也在全球通过中间软件运作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization controls what authenticated users can do with your FastMCP server. While authentication verifies identity (who you are), authorization determines access (what you can do). FastMCP provides a callable-based authorization system that works at both the component level and globally via middleware.</p></details>

[身份认证](/mcp/fastmcp/servers/auth/authentication)

<p v-pre>授权模式以一个简单的概念为中心：接收当前请求的上下文并返回的可调用功能 <code>True</code> 允许访问或 <code>False</code> 拒绝访问。 多重检查与逻辑相结合，意味着所有检查都必须通过才能获准访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The authorization model centers on a simple concept: callable functions that receive context about the current request and return <code>True</code> to allow access or <code>False</code> to deny it. Multiple checks combine with AND logic, meaning all checks must pass for access to be granted.</p></details>

**说明**

<p v-pre>授权依赖于 OAuth 仅可用HTTP 运算的符号(SSE, Streamable HTTP ). 在STDIO模式中，没有 OAuth 机制，因此 <code>get_access_token()</code> 返回 <code>None</code> ，所有认证检查都会跳过。 STDIO访问由本地执行环境控制;组件验证检查并不限制通过STDIO连接的进程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization relies on OAuth tokens which are only available with HTTP transports (SSE, Streamable HTTP). In STDIO mode, there's no OAuth mechanism, so <code>get_access_token()</code> returns <code>None</code> and all auth checks are skipped. STDIO access is controlled by the local execution environment; component auth checks do not restrict the process connected over STDIO.</p></details>

**说明**

<p v-pre>当一个 <code>AuthProvider</code> 配置时，对 MCP 端点的所有请求都必须携带有效的符号——未经认证的请求在任何验证检查运行前在传输级别被拒绝。 因此，授权检查根据其范围和要求区分经认证的用户，而不是经认证的用户和未经认证的用户。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When an <code>AuthProvider</code> is configured, all requests to the MCP endpoint must carry a valid token—unauthenticated requests are rejected at the transport level before any auth checks run. Authorization checks therefore differentiate between authenticated users based on their scopes and claims, not between authenticated and unauthenticated users.</p></details>

## 认证检查

<p v-pre>认证检查是任何接受 <code>AuthContext</code> 并返回布尔的可调用检查。 认证检查可以是同步的，也可以是同步的，因此需要执行Aync操作(如读取服务器状态或调用外部服务)的检查自然会起作用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An auth check is any callable that accepts an <code>AuthContext</code> and returns a boolean. Auth checks can be synchronous or asynchronous, so checks that need to perform async operations (like reading server state or calling external services) work naturally.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth import AuthContext&#10;&#10;def my_custom_check(ctx: AuthContext) -&gt; bool:&#10;    # ctx.token is AccessToken | None&#10;    # ctx.component is the Tool, Resource, or Prompt being accessed&#10;    return ctx.token is not None and "special" in ctx.token.scopes</code></pre>

<p v-pre>FastMCP 提供三种内置的认证检查，涵盖共同的授权模式： <code>require_scopes</code> , <code>require_roles</code> , <code>restrict_tag</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides three built-in auth checks that cover common authorization patterns: <code>require_scopes</code>, <code>require_roles</code>, and <code>restrict_tag</code>.</p></details>

### 需要的显示器(_S)

<p v-pre>基于范围的授权检查，指代包含所有指定的 OAuth 范围。 当提供多个范围时，所有范围都必须存在(AND逻辑).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scope-based authorization checks that the token contains all specified OAuth scopes. When multiple scopes are provided, all must be present (AND logic).</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_scopes&#10;&#10;mcp = FastMCP("Scoped Server")&#10;&#10;@mcp.tool(auth=require_scopes("admin"))&#10;def admin_operation() -&gt; str:&#10;    """Requires the 'admin' scope."""&#10;    return "Admin action completed"&#10;&#10;@mcp.tool(auth=require_scopes("read", "write"))&#10;def read_write_operation() -&gt; str:&#10;    """Requires both 'read' AND 'write' scopes."""&#10;    return "Read/write action completed"</code></pre>

### 需要的动因(_R)

**引入版本**　4.0.0

<p v-pre>范围标准化，因此 <code>require_scopes</code> 在各地都一样工作。 角色和团体不是国际身份证组织的一部分，因此每个身份提供者都将其置于不同的主张之下。 <code>require_roles</code> 处理比较并取一个 <code>extract</code> 调用，说明它在哪里看。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes are standardized, so <code>require_scopes</code> works the same everywhere. Roles and groups are not part of OIDC, so every identity provider puts them under a different claim. <code>require_roles</code> handles the comparison and takes an <code>extract</code> callable that tells it where to look.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_roles&#10;&#10;def keycloak_roles(claims: dict) -&gt; list[str]:&#10;    return claims["realm_access"]["roles"]&#10;&#10;mcp = FastMCP("Role Server")&#10;&#10;@mcp.tool(auth=require_roles("admin", extract=keycloak_roles))&#10;def admin_operation() -&gt; str:&#10;    """Requires the 'admin' role."""&#10;    return "Admin action completed"&#10;&#10;@mcp.tool(auth=require_roles("admin", "auditor", extract=keycloak_roles))&#10;def audited_admin_operation() -&gt; str:&#10;    """Requires both the 'admin' AND 'auditor' roles."""&#10;    return "Audited admin action"</code></pre>

<p v-pre>多个角色需要一起，匹配 <code>require_scopes</code> . 一种其主张缺乏路径的标志被完全否定而不是提出，因此提取器可以直接索引。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Multiple roles are required together, matching <code>require_scopes</code>. A token whose claims lack the path entirely is denied rather than raising, so the extractor can index directly.</p></details>

<p v-pre>在调用地点保留索赔途径是指任何提供者的作品，包括形状不同寻常的作品。 共同地点：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keeping the claim path at the call site means any provider works, including ones with unusual shapes. Common locations:</p></details>

<table v-pre><tbody><tr><th>供应商</th><th>解析器</th></tr><tr><td>键盘</td><td><code>lambda c: c["realm_access"]["roles"]</code></td></tr><tr><td>微软环境</td><td><code>lambda c: c["roles"]</code></td></tr><tr><td>AWS Cognito</td><td><code>lambda c: c["cognito:groups"]</code></td></tr><tr><td>自动 0</td><td><code>lambda c: c["permissions"]</code></td></tr></tbody></table>

<p v-pre>申请表的填报，须先核实申请人的填报情况，然后才能进行。 Auth0的命名间隔自定义要求是每个租户配置的，而Entra根据应用表的不同而发出 <code>roles</code> 或 <code>groups</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify the claim against your own tenant before relying on it. Auth0's namespaced custom claims are configured per tenant, and Entra emits <code>roles</code> or <code>groups</code> depending on the app manifest.</p></details>

**说明**

<p v-pre><code>require_roles</code> 不能表示范围不足，因为 OAuth 无法请求角色。 角色否定表露为平面 <code>AuthorizationError</code> 而不是信号范围缺陷描述的 <code>insufficient_scope</code> 个挑战之一，它压制了随它而出现的任何范围缺陷——不应告诉被其角色阻拦的调用者去获得一个无法帮助他们的范围。 将 <code>require_roles</code> 与 <code>require_scopes</code> 合并，否则是细的：每当角色检查通过，都会像往常一样报告范围不足。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>require_roles</code> cannot signal a scope shortfall, because OAuth has no way to request a role. A role denial surfaces as a plain <code>AuthorizationError</code> rather than one of the <code>insufficient_scope</code> challenges described in Signaling Scope Shortfalls, and it suppresses any scope shortfall raised alongside it — a caller blocked by their role should not be told to go obtain a scope that would not help them. Combining <code>require_roles</code> with <code>require_scopes</code> is otherwise fine: whenever the role check passes, a scope shortfall is reported as usual.</p></details>

### 检查其他索赔

<p v-pre><code>require_roles</code> 是普通案件的一种方便。 <code>AccessToken.claims</code> 持有着每个从符号上得到的主张，所以在其它任何事物上进行拼贴不需要特殊的API——只是一个读它的授权检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>require_roles</code> is a convenience for the common case. <code>AccessToken.claims</code> holds every claim from the token, so gating on anything else needs no special API — just an auth check that reads it.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import AuthCheck, AuthContext&#10;&#10;mcp = FastMCP("Claim Server")&#10;&#10;def require_tenant(tenant_id: str) -&gt; AuthCheck:&#10;    """Require the token to come from a specific tenant."""&#10;    def check(ctx: AuthContext) -&gt; bool:&#10;        if ctx.token is None:&#10;            return False&#10;        return ctx.token.claims.get("tid") == tenant_id&#10;    return check&#10;&#10;@mcp.tool(auth=require_tenant("acme"))&#10;def tenant_operation() -&gt; str:&#10;    """Only callable by tokens issued for the acme tenant."""&#10;    return "Tenant action completed"</code></pre>

<p v-pre>同样的警告也是一样：这样的支票是不透明的，因此它抑制了对兄弟姐妹的范畴披露。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The same caveat applies: a check like this is opaque, so it suppresses scope disclosure for its siblings.</p></details>

### 限制标签(_T)

<p v-pre>基于标记的限制有条件地适用范围要求。 如果某个组件有指定的标记，则该符号必须具有所需的范围。 没有标记的组件不受影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tag-based restrictions apply scope requirements conditionally. If a component has the specified tag, the token must have the required scopes. Components without the tag are unaffected.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import restrict_tag&#10;from fastmcp.server.middleware import AuthMiddleware&#10;&#10;mcp = FastMCP(&#10;    "Tagged Server",&#10;    middleware=[&#10;        AuthMiddleware(auth=restrict_tag("admin", scopes=["admin"]))&#10;    ]&#10;)&#10;&#10;@mcp.tool(tags={"admin"})&#10;def admin_tool() -&gt; str:&#10;    """Tagged 'admin', so requires 'admin' scope."""&#10;    return "Admin only"&#10;&#10;@mcp.tool(tags={"public"})&#10;def public_tool() -&gt; str:&#10;    """Not tagged 'admin', so no scope required by the restriction."""&#10;    return "Anyone can access"</code></pre>

### 合并检查

<p v-pre>多个认证检查可以通过通过列表来合并。 所有检查都必须通过才能成功(AND逻辑).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Multiple auth checks can be combined by passing a list. All checks must pass for authorization to succeed (AND logic).</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_scopes&#10;&#10;mcp = FastMCP("Combined Auth Server")&#10;&#10;@mcp.tool(auth=[require_scopes("admin"), require_scopes("write")])&#10;def secure_admin_action() -&gt; str:&#10;    """Requires both 'admin' AND 'write' scopes."""&#10;    return "Secure admin action"</code></pre>

### 自定义认证检查

<p v-pre>任何接受 <code>AuthContext</code> 并返回 <code>bool</code> 的调用器都可以作为认证检查。 这样就可以根据象征性的主张、组件元数据或外部系统进行授权逻辑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Any callable that accepts <code>AuthContext</code> and returns <code>bool</code> can serve as an auth check. This enables authorization logic based on token claims, component metadata, or external systems.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import AuthCheck, AuthContext&#10;&#10;mcp = FastMCP("Custom Auth Server")&#10;&#10;def require_premium_user(ctx: AuthContext) -&gt; bool:&#10;    """Check for premium user status in token claims."""&#10;    if ctx.token is None:&#10;        return False&#10;    return ctx.token.claims.get("premium", False) is True&#10;&#10;def require_access_level(minimum_level: int) -&gt; AuthCheck:&#10;    """Factory function for level-based authorization."""&#10;    def check(ctx: AuthContext) -&gt; bool:&#10;        if ctx.token is None:&#10;            return False&#10;        user_level = ctx.token.claims.get("level", 0)&#10;        return user_level &gt;= minimum_level&#10;    return check&#10;&#10;@mcp.tool(auth=require_premium_user)&#10;def premium_feature() -&gt; str:&#10;    """Only for premium users."""&#10;    return "Premium content"&#10;&#10;@mcp.tool(auth=require_access_level(5))&#10;def advanced_feature() -&gt; str:&#10;    """Requires access level 5 or higher."""&#10;    return "Advanced feature"</code></pre>

### Async Auth 检查

<p v-pre>Auth检查可以是 <code>async</code> 功能，当授权决定依赖于同步操作，如读取服务器状态或查询外部服务时，此功能是有用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auth checks can be <code>async</code> functions, which is useful when the authorization decision depends on asynchronous operations like reading server state or querying external services.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import AuthContext&#10;&#10;mcp = FastMCP("Async Auth Server")&#10;&#10;async def fetch_user_permissions(user_id: str | None) -&gt; set[str]:&#10;    """Look up a user's permissions in your own store."""&#10;    return set()&#10;&#10;async def check_user_permissions(ctx: AuthContext) -&gt; bool:&#10;    """Async auth check that reads server state."""&#10;    if ctx.token is None:&#10;        return False&#10;    user_id = ctx.token.claims.get("sub")&#10;    # Async operations work naturally in auth checks&#10;    permissions = await fetch_user_permissions(user_id)&#10;    return "admin" in permissions&#10;&#10;@mcp.tool(auth=check_user_permissions)&#10;def admin_tool() -&gt; str:&#10;    return "Admin action completed"</code></pre>

<p v-pre>同步和同步检查可以自由合并在一个列表中——每个检查都按其类型处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sync and async checks can be freely combined in a list — each check is handled according to its type.</p></details>

### 错误处理

<p v-pre>认证检查可以提出带有自定义消息的明文拒绝例外：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auth checks can raise exceptions for explicit denial with custom messages:</p></details>

<p v-pre>- <code>AuthorizationError</code> :用它的自定义信息传播，用于解释拒绝访问的原因</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>AuthorizationError</code>: Propagates with its custom message, useful for explaining why access was denied</p></details>

<p v-pre>- <code>InsufficientScopeError</code> :当否定是缺失范围时， <code>AuthMiddleware</code> 提出的 <code>AuthorizationError</code> 子类;它命名了调用者需要的范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>InsufficientScopeError</code>: A subclass of <code>AuthorizationError</code> raised by <code>AuthMiddleware</code> when the denial is a missing scope; it names the scopes the caller needs</p></details>

<p v-pre>-其他例外：为安全戴面具(内部记录，视为拒绝)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Other exceptions: Masked for security (logged internally, treated as denial)</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth import AuthContext&#10;from fastmcp.exceptions import AuthorizationError&#10;&#10;def require_verified_email(ctx: AuthContext) -&gt; bool:&#10;    """Require verified email with explicit denial message."""&#10;    if ctx.token is None:&#10;        raise AuthorizationError("Authentication required")&#10;    if not ctx.token.claims.get("email_verified"):&#10;        raise AuthorizationError("Email verification required")&#10;    return True</code></pre>

## 构成部分一级授权

<p v-pre><code>auth</code> 关于装饰器的参数控制单个组件的可见度和访问。 当当前请求的验证检查失败时，组件会被隐藏在列表回复中，而直接访问返回则找不到。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>auth</code> parameter on decorators controls visibility and access for individual components. When auth checks fail for the current request, the component is hidden from list responses and direct access returns not-found.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_scopes&#10;&#10;mcp = FastMCP("Component Auth Server")&#10;&#10;@mcp.tool(auth=require_scopes("write"))&#10;def write_tool() -&gt; str:&#10;    """Only visible to users with 'write' scope."""&#10;    return "Written"&#10;&#10;@mcp.resource("secret://data", auth=require_scopes("read"))&#10;def secret_resource() -&gt; str:&#10;    """Only visible to users with 'read' scope."""&#10;    return "Secret data"&#10;&#10;@mcp.prompt(auth=require_scopes("admin"))&#10;def admin_prompt() -&gt; str:&#10;    """Only visible to users with 'admin' scope."""&#10;    return "Admin prompt content"</code></pre>

**说明**

<p v-pre>组件级别 <code>auth</code> 既控制可见度(列表过滤)，也控制访问(直接查询返回，未发现未经授权的请求). 此外，使用 <code>AuthMiddleware</code> 来应用全服务器的授权规则，并获得对未经授权的行刑尝试的清晰的 <code>AuthorizationError</code> 回应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Component-level <code>auth</code> controls both visibility (list filtering) and access (direct lookups return not-found for unauthorized requests). Additionally use <code>AuthMiddleware</code> to apply server-wide authorization rules and get explicit <code>AuthorizationError</code> responses on unauthorized execution attempts.</p></details>

## 服务器级别授权

<p v-pre>对于全服务器的授权执行，使用 <code>AuthMiddleware</code> . 这个中间软件将认证检查应用于全球所有组件——过滤列表回复，并用明确的 <code>AuthorizationError</code> 回复阻止未经授权的处决。 当拒绝是特别缺失的范畴时，错误会命名调用者需要的范畴。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For server-wide authorization enforcement, use <code>AuthMiddleware</code>. This middleware applies auth checks globally to all components—filtering list responses and blocking unauthorized execution with explicit <code>AuthorizationError</code> responses. When the denial is specifically a missing scope, the error names the scopes the caller needs.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_scopes&#10;from fastmcp.server.middleware import AuthMiddleware&#10;&#10;mcp = FastMCP(&#10;    "Enforced Auth Server",&#10;    middleware=[AuthMiddleware(auth=require_scopes("api"))]&#10;)&#10;&#10;@mcp.tool&#10;def any_tool() -&gt; str:&#10;    """Requires 'api' scope to see AND call."""&#10;    return "Protected"</code></pre>

### 组件 Auth + 中件

<p v-pre>组件级 <code>auth</code> 和 <code>AuthMiddleware</code> 作为互补层一起工作。 中间软件对所有组件应用全服务器规则，而组件级的认证则会增加每个组件的要求。 检查两层，所有检查都必须通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Component-level <code>auth</code> and <code>AuthMiddleware</code> work together as complementary layers. The middleware applies server-wide rules to all components, while component-level auth adds per-component requirements. Both layers are checked—all checks must pass.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_scopes, restrict_tag&#10;from fastmcp.server.middleware import AuthMiddleware&#10;&#10;mcp = FastMCP(&#10;    "Layered Auth Server",&#10;    middleware=[&#10;        AuthMiddleware(auth=restrict_tag("admin", scopes=["admin"]))&#10;    ]&#10;)&#10;&#10;# Requires "write" scope (component-level)&#10;# Also requires "admin" scope if tagged "admin" (middleware-level)&#10;@mcp.tool(auth=require_scopes("write"), tags={"admin"})&#10;def admin_write() -&gt; str:&#10;    """Requires both 'write' AND 'admin' scopes."""&#10;    return "Admin write"&#10;&#10;# Requires "write" scope (component-level only)&#10;@mcp.tool(auth=require_scopes("write"))&#10;def user_write() -&gt; str:&#10;    """Requires 'write' scope."""&#10;    return "User write"</code></pre>

### 基于标签的全球授权

<p v-pre>一个通用的图案使用 <code>restrict_tag</code> 和 <code>AuthMiddleware</code> ，以组件标记为基础应用范围要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A common pattern uses <code>restrict_tag</code> with <code>AuthMiddleware</code> to apply scope requirements based on component tags.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import restrict_tag&#10;from fastmcp.server.middleware import AuthMiddleware&#10;&#10;mcp = FastMCP(&#10;    "Tag-Based Auth Server",&#10;    middleware=[&#10;        AuthMiddleware(auth=restrict_tag("admin", scopes=["admin"])),&#10;        AuthMiddleware(auth=restrict_tag("write", scopes=["write"])),&#10;    ]&#10;)&#10;&#10;@mcp.tool(tags={"admin"})&#10;def delete_all_data() -&gt; str:&#10;    """Requires 'admin' scope."""&#10;    return "Deleted"&#10;&#10;@mcp.tool(tags={"write"})&#10;def update_record(id: str, data: str) -&gt; str:&#10;    """Requires 'write' scope."""&#10;    return f"Updated {id}"&#10;&#10;@mcp.tool&#10;def read_record(id: str) -&gt; str:&#10;    """No tag restrictions, accessible to all."""&#10;    return f"Record {id}"</code></pre>

<p v-pre>带有版本组件的中件会自行检查每个版本。 当它隐藏一个工具的最高版本，资源，或来自一个调用器的提示时，列表显示，调用器是他们被允许使用的最高版本，并且请求没有命名版本运行同一版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With versioned components, the middleware checks each version on its own. When it hides the highest version of a tool, resource, or prompt from a caller, the list shows that caller the highest version they're allowed to use, and a request that names no version runs that same version.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

### 信号范围不足

**引入版本**　4.0.0

<p v-pre>否认如果说能解决它的话，会更有用。 当 <code>AuthMiddleware</code> 因为信使缺少了范围而屏蔽了一个调用——而不是因为某些其他政策拒绝了它——它提出了 <code>InsufficientScopeError</code> ，它带有其 <code>required_scopes</code> 属性中被调用者需要的特定范围。 读错的代理人确切知道重新授权的范围，而不是盲目地对不透明的拒绝进行重复试验。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A denial is more useful when it says what would fix it. When <code>AuthMiddleware</code> blocks a call because the token is missing scopes — rather than because some other policy rejected it — it raises <code>InsufficientScopeError</code>, which carries the specific scopes the caller needs in its <code>required_scopes</code> attribute. An agent that reads the error knows exactly which scopes to re-authorize for, instead of retrying blindly against an opaque refusal.</p></details>

<p v-pre><code>InsufficientScopeError</code> 子类 <code>AuthorizationError</code> ，因此，现有抓 <code>AuthorizationError</code> 的处理器继续抓它，而关于你的错误处理，则无需更改来采纳这个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>InsufficientScopeError</code> subclasses <code>AuthorizationError</code>, so existing handlers that catch <code>AuthorizationError</code> keep catching it and nothing about your error handling has to change to adopt this.</p></details>

<p v-pre>只有瞄准镜指定了符号* 黑*，所以重新授权可以累积权限而不是替换权限。 打调用的人拿着 <code>read</code> 需要帮助 <code>read</code> 财务报告和已审计财务报表 <code>write</code> 被告知要获得 <code>write</code> 独自一人，并保持 <code>read</code> 透过重新授权。 当若干范围要求一次失败时，每个未达到的范围都一起报告——一个调用者在一轮中都给予它们，在重试中成功，而不是在获得第一个范围后才发现下一个缺失的范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Only the scopes the token *lacks* are named, so re-authorizing accumulates permissions rather than replacing them. A caller holding <code>read</code> that needs <code>read</code> and <code>write</code> is told to obtain <code>write</code> alone, and keeps <code>read</code> through the re-authorization. When several scope requirements fail at once, every unmet scope is reported together — a caller granted them all in one round succeeds on the retry, instead of discovering the next missing scope only after obtaining the first.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.exceptions import InsufficientScopeError&#10;from fastmcp.server.auth import require_scopes&#10;from fastmcp.server.middleware import AuthMiddleware&#10;&#10;mcp = FastMCP(&#10;    "Step-Up Server",&#10;    middleware=[AuthMiddleware(auth=require_scopes("read", "write"))],&#10;)&#10;&#10;@mcp.tool&#10;def update_record(id: str) -&gt; str:&#10;    """Requires both 'read' and 'write'."""&#10;    return f"Updated {id}"&#10;&#10;# A token holding only "read" is denied with:&#10;#   InsufficientScopeError(required_scopes=["write"])</code></pre>

<p v-pre>这涉及若干 <code>AuthMiddleware</code> 个案例，而不仅仅是一个案例中的几个检查。 在基于标记的配置中，每个中间件贡献自己的要求，第一个找到缺口的则报告其他的与自己的要求一起的要求——所以一个重授权覆盖整个链条而不是一个层一次。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This holds across several <code>AuthMiddleware</code> instances too, not just several checks within one. In the tag-based configuration each middleware contributes its own requirement, and the first to find a shortfall reports the requirements of the others alongside its own — so one re-authorization covers the whole chain rather than one layer at a time.</p></details>

<p v-pre>只有在范围要求是造成拒绝的实际原因时才报告存在短缺。 如果把检查和非范围检查结合起来，就拒绝要求——比如说，租户政策——拒绝保留一个平坦的 <code>AuthorizationError</code> ，并完全没有标注任何范围。 取消对调用者无法到达的部件的面积要求，将泄露有关其无权查看的部件的信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A shortfall is reported only when the scope requirement is what actually caused the denial. If you combine checks and a non-scope check rejects the request — a tenant policy, say — the denial stays a plain <code>AuthorizationError</code> and names no scopes at all. Disclosing a scope requirement for a component the caller could not reach anyway would leak information about components they are not authorized to see.</p></details>

<p v-pre>这条规则也制约了总和。 合并要求只达到链条下方，因为请求本身会走的很远：它停留在第一层，进行自定义检查，因为该层是否在运行之前就承认调用者，而且运行早会触发请求尚未达到的授权逻辑。 有关要求在那个地点或以后，放在一个未经核实的大门后面，被排除在外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That rule also bounds what gets aggregated. Combining requirements only reaches as far down the chain as the request itself would have gone: it stops at the first layer holding a custom check, since whether that layer would admit the caller is unknown until it runs, and running it early would trigger authorization logic the request had not reached yet. Requirements at or beyond that point sit behind an unverified gate and are left out.</p></details>

<p v-pre>因此链条早期的自定义检查使得所报道的集部分化，一个调用者可能需要不止一个回合才能满足一切。 报告的内容是完整的，如果前面的层是只限范围，而保守的，否则：它可能比整个链条所要求的范围更小，但它从来不会为可能拒绝调用者的政策背后的范畴命名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>So a custom check early in the chain makes the reported set partial, and a caller may need more than one round to satisfy everything. The reported set is complete when the layers ahead are scope-only and conservative otherwise: it may name fewer scopes than the full chain requires, but it never names scopes behind a policy that might reject the caller regardless.</p></details>

**说明**

<p v-pre>此选项命名了错误中缺失的瞄准镜，而不是排放 HTTP <code>403</code> 挑战。 每工具拒绝是 JSON-RPC 个在 <code>200</code> 个响应中携带的错误，因此该层没有HTTP状态可以附加一个 <code>WWW-Authenticate</code> 个头。 Token级范围失败——当符号不能满足服务器自身 <code>required_scopes</code> 时，是传输中间软件处理的一个单独关切，它确实将一个光谱校正 <code>403</code> 与 <code>insufficient_scope</code> 挑战返回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This names the missing scopes in the error rather than emitting an HTTP <code>403</code> challenge. A per-tool denial is a JSON-RPC error carried inside a <code>200</code> response, so there is no HTTP status at that layer to attach a <code>WWW-Authenticate</code> header to. Token-level scope failures — where the token does not satisfy the server's own <code>required_scopes</code> — are a separate concern handled by the transport middleware, which does return a spec-correct <code>403</code> with an <code>insufficient_scope</code> challenge.</p></details>

## 访问工具中的托肯

<p v-pre>工具可以使用 <code>get_access_token()</code> 从 <code>fastmcp.server.dependencies</code> 访问当前认证符。 这使得各种工具能够根据用户身份或权限作出决定，而不只是简单的授权检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools can access the current authentication token using <code>get_access_token()</code> from <code>fastmcp.server.dependencies</code>. This enables tools to make decisions based on user identity or permissions beyond simple authorization checks.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;mcp = FastMCP("Token Access Server")&#10;&#10;@mcp.tool&#10;def personalized_greeting() -&gt; str:&#10;    """Greet the user based on their token claims."""&#10;    token = get_access_token()&#10;&#10;    if token is None:&#10;        return "Hello, guest!"&#10;&#10;    name = token.claims.get("name", "user")&#10;    return f"Hello, {name}!"&#10;&#10;@mcp.tool&#10;def user_dashboard() -&gt; dict:&#10;    """Return user-specific data based on token."""&#10;    token = get_access_token()&#10;&#10;    if token is None:&#10;        return {"error": "Not authenticated"}&#10;&#10;    return {&#10;        "client_id": token.client_id,&#10;        "scopes": token.scopes,&#10;        "claims": token.claims,&#10;    }</code></pre>

## 参考

### AccessToken

<p v-pre><code>AccessToken</code> 对象包含从 OAuth 符中提取的信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>AccessToken</code> object contains information extracted from the OAuth token.</p></details>

<table v-pre><tbody><tr><th>财产</th><th>类型</th><th>描述</th></tr><tr><td><code>token</code></td><td><code>str</code></td><td>原始符号字符串</td></tr><tr><td><code>client_id</code></td><td><code>str</code></td><td>OAuth 客户端标识符</td></tr><tr><td><code>scopes</code></td><td><code>list[str]</code></td><td>OAuth 授予范围</td></tr><tr><td><code>expires_at</code></td><td><code>int \| None</code></td><td>以秒计的 Unix 时间戳表示过期</td></tr><tr><td><code>claims</code></td><td><code>dict[str, Any]</code></td><td>JWT 的所有索赔或自定义的代号数据</td></tr></tbody></table>

### AuthContext

<p v-pre><code>AuthContext</code> 数据类被传递到所有认证检查函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>AuthContext</code> dataclass is passed to all auth check functions.</p></details>

<table v-pre><tbody><tr><th>财产</th><th>类型</th><th>描述</th></tr><tr><td><code>token</code></td><td><code>AccessToken \| None</code></td><td>当前访问符，或者 <code>None</code> 如果未认证</td></tr><tr><td><code>component</code></td><td><code>Tool \| Resource \| Prompt</code></td><td>正在访问的组件</td></tr></tbody></table>

<p v-pre>访问组件对象可以使根据标记、名称或自定义属性等元数据作出授权决定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access to the component object enables authorization decisions based on metadata like tags, name, or custom properties.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth import AuthContext&#10;&#10;def require_matching_tag(ctx: AuthContext) -&gt; bool:&#10;    """Require a scope matching each of the component's tags."""&#10;    if ctx.token is None:&#10;        return False&#10;    user_scopes = set(ctx.token.scopes)&#10;    return ctx.component.tags.issubset(user_scopes)</code></pre>

### 进口

`python`

<pre v-pre><code>from fastmcp.server.auth import (&#10;    AccessToken,       # Token with .token, .client_id, .scopes, .expires_at, .claims&#10;    AuthContext,       # Context with .token, .component&#10;    AuthCheck,         # Type alias: sync or async Callable[[AuthContext], bool]&#10;    require_scopes,    # Built-in: requires specific scopes&#10;    require_roles,     # Built-in: requires roles read from token claims&#10;    restrict_tag,      # Built-in: tag-based scope requirements&#10;    run_auth_checks,   # Utility: run checks with AND logic&#10;)&#10;&#10;from fastmcp.exceptions import (&#10;    AuthorizationError,        # Denial with a custom message&#10;    InsufficientScopeError,    # Subclass of AuthorizationError; has .required_scopes&#10;)&#10;&#10;from fastmcp.server.middleware import AuthMiddleware</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
