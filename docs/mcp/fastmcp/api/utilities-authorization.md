---
title: "fastmcp.utilities.authorization"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.authorization

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-authorization.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-authorization)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 组件的授权检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization checks for FastMCP components.</p></details>

<p v-pre>认证检查是接收 <code>AuthContext</code> 的可调用程序，并返回True 允许访问或 False 拒绝访问。 他们也可以举 <code>AuthorizationError</code> 以自定义消息拒绝;其他例外被掩盖，并被作为拒绝对待。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auth checks are callables that receive an <code>AuthContext</code> and return True to allow access or False to deny it. They can also raise <code>AuthorizationError</code> to deny with a custom message; other exceptions are masked and treated as denial.</p></details>

## 函数

### `require_scopes`

`python`

<pre v-pre><code>require_scopes(*scopes: str) -&gt; AuthCheck</code></pre>

<p v-pre>需要所有给定的 OAuth 范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Require all of the given OAuth scopes.</p></details>

### `require_roles`

`python`

<pre v-pre><code>require_roles(*roles: str) -&gt; AuthCheck</code></pre>

<p v-pre>要求所有给定的角色，从符号的声称读取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Require all of the given roles, read from the token's claims.</p></details>

<p v-pre>角色和团体不属于OIDC，因此每个身份提供者都把它们放在不同的地方： <code>realm_access.roles</code> 在Keycloak, <code>roles</code> 在Microsoft Entra, <code>cognito:groups</code> 在AWS Cognito, <code>permissions</code> 或在Auth0上命名空格自定义索赔。 <code>extract</code> 接收了信使的诉求，并返回了打调用者的角色，这使得该提供商特有的知识留在了调用站点，而不是在这里猜测。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Roles and groups are not part of OIDC, so every identity provider puts them somewhere different: <code>realm_access.roles</code> on Keycloak, <code>roles</code> on Microsoft Entra, <code>cognito:groups</code> on AWS Cognito, <code>permissions</code> or a namespaced custom claim on Auth0. <code>extract</code> receives the token's claims and returns the caller's roles, which keeps that provider-specific knowledge at the call site instead of guessing it here.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth import require_roles&#10;&#10;keycloak = require_roles("admin", extract=lambda c: c["realm_access"]["roles"])&#10;cognito = require_roles("admins", extract=lambda c: c["cognito:groups"])</code></pre>

<p v-pre>完全没有索赔要求的标志被否定，而不是当作错误处理，因此 <code>extract</code> 可以不设防地将索赔要求索引入帐。 将一个赤色的字符串还原的提取器作为一个角色处理，因为存储一个单一角色作为scalar的提供者是常见的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A token missing the claim entirely is denied rather than treated as an error, so <code>extract</code> may index into the claims without guarding. An extractor returning a bare string is treated as one role, since a provider that stores a single role as a scalar is common.</p></details>

<p v-pre>与 <code>require_scopes</code> 不同，此检查不能表示一个缺额： OAuth 没有办法请求角色，所以没有 <code>insufficient_scope</code> 的挑战可以发出。 因此，否认角色被报道为平板 <code>AuthorizationError</code> ，它压制了与之并存的任何范围不足——一个被角色所阻拦的调用者决不能被告知去获得一个不会有所帮助的范围。 范围不足的情况通常在角色检查结束后才报告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unlike <code>require_scopes</code>, this check cannot signal a shortfall: OAuth has no way to request a role, so there is no <code>insufficient_scope</code> challenge to emit. A role denial is therefore reported as a plain <code>AuthorizationError</code>, and it suppresses any scope shortfall alongside it — a caller blocked by their role must not be told to go obtain a scope that would not help. Scope shortfalls are still reported normally whenever the role check passes.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>*roles</code> :调用者必须持有的角色。 所有这些都需要(AND逻辑)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>*roles</code>: Roles the caller must hold. All are required (AND logic).</p></details>

<p v-pre>- <code>extract</code> :可调用图解信物对召客角色的诉求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>extract</code>: Callable mapping the token's claims to the caller's roles.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果不给角色，那么这就可以允许任何经认证的来电者，并且更可能是错误而不是意图。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If no roles are given, which would allow any authenticated caller and is more likely a mistake than an intent.</p></details>

### `restrict_tag`

`python`

<pre v-pre><code>restrict_tag(tag: str) -&gt; AuthCheck</code></pre>

<p v-pre>当访问组件有特定标记时，需要范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Require scopes when the accessed component has a specific tag.</p></details>

### `scope_requirements`

`python`

<pre v-pre><code>scope_requirements(checks: AuthCheck | list[AuthCheck], ctx: AuthContext) -&gt; list[str] | None</code></pre>

<p v-pre>范围检查列表需要，但缺少符号，而不运行它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes a check list requires but the token lacks, without running it.</p></details>

<p v-pre>当列表包含任何不透明(非镜像)检查时返回 <code>None</code> 。 这种检查可能出于与范围无关的原因而否定，在此评估它将在其正常的链条位置之外，使用授权逻辑——不管它带什么副作用。 由于判决不明，其兄弟姐妹的范围也不得透露，因此整个名单不予公布。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns <code>None</code> when the list contains any opaque (non-scope) check. Such a check might deny for a reason unrelated to scopes, and evaluating it here would run authorization logic — with whatever side effects it carries — outside its normal place in the chain. Since its verdict is unknown, its siblings' scopes must not be disclosed either, so the whole list is withheld.</p></details>

<p v-pre>当每次检查都意识到范围时，结果是它们的综合不足，完全从符号和组件计算(空列表表示清单已经满足). 这样就可以在授权层之间汇总一个缺口，而不评估本来可以跳过的任何问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When every check is scope-aware, the result is their combined shortfall, computed purely from the token and component (an empty list means the list is already satisfied). This lets a shortfall be aggregated across authorization layers without evaluating anything that would otherwise be skipped.</p></details>

### `run_auth_checks_with_shortfall`

`python`

<pre v-pre><code>run_auth_checks_with_shortfall(checks: AuthCheck | list[AuthCheck], ctx: AuthContext) -&gt; tuple[bool, list[str]]</code></pre>

<p v-pre>使用和逻辑进行认证检查，分类拒绝原因。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run auth checks with AND logic, classifying the denial cause.</p></details>

<p v-pre>回归 <code>(authorized, missing_scopes)</code> . <code>missing_scopes</code> 点名调用者必须获得的每一个范围，以满足*所有*范围要求一次：每一个范围识别检查的不足的结合，而不仅仅是第一个失败的。 只有第一个报告会把一个调用者挤进一个渐进的循环——它得到这个范围，重复，并且再次被拒绝下一个——所以，工会是单一重新授权的趋同因素。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns <code>(authorized, missing_scopes)</code>. <code>missing_scopes</code> names every scope the caller must obtain to satisfy *all* scope requirements at once: the union of the shortfalls across every scope-aware check, not just the first one to fail. Reporting only the first would strand a caller in a step-up loop — it obtains that scope, retries, and is denied again for the next — so the union is what makes a single re-authorization converge.</p></details>

<p v-pre>挑战被完全扣下(一个空列表，调用者将它表面看成平原 <code>AuthorizationError</code> )，除非每个非镜检查通过。 绝不能将拒绝实行海关政策——例如租户支票——作为 <code>insufficient_scope</code> 的短缺报告，也绝不应指明打调用者无法以其他方式到达的部件的范围。 为确保这一点，在披露任何范围之前，都要对不透明的检查进行评估;只有在检查全部通过之后，才报告短缺情况。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The challenge is withheld entirely (an empty list, which the caller surfaces as a plain <code>AuthorizationError</code>) unless every non-scope check passes. A custom policy denial — a tenant check, say — must never be reported as an <code>insufficient_scope</code> shortfall, and must never name the scopes of a component the caller could not otherwise reach. To guarantee that, the opaque checks are all evaluated before any scope is disclosed; a shortfall is only reported once they have all passed.</p></details>

<p v-pre><code>AuthorizationError</code> 由支票提出的一个字没有改变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An <code>AuthorizationError</code> raised by a check propagates unchanged.</p></details>

### `run_auth_checks`

`python`

<pre v-pre><code>run_auth_checks(checks: AuthCheck | list[AuthCheck], ctx: AuthContext) -&gt; bool</code></pre>

<p v-pre>运行验证检查和逻辑，在第一次失败时停止。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run auth checks with AND logic, stopping at the first failure.</p></details>

## 类

### `AuthContext`

<p v-pre>上下文传递给验证的可调用文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Context passed to auth check callables.</p></details>

<p v-pre>属性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attributes:</p></details>

<p v-pre>- <code>token</code> :当前访问符，或者无认证的无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: The current access token, or None if unauthenticated.</p></details>

<p v-pre>- <code>component</code> :工具，资源，资源模板，或被及时访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>component</code>: The tool, resource, resource template, or prompt being accessed.</p></details>

<p v-pre>- <code>tool</code> :当组件是工具时，其向后兼容的别名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool</code>: Backwards-compatible alias for component when it is a Tool.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `tool`

`python`

<pre v-pre><code>tool(self) -&gt; Tool | None</code></pre>

<p v-pre>向后兼容访问组件作为工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Backwards-compatible access to the component as a Tool.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
