---
title: "fastmcp.server.auth.redirect_validation"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.redirect_validation

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-redirect_validation.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-redirect_validation)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于验证客户端重定向 OAuth 流中的 URI 的通用功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Utilities for validating client redirect URIs in OAuth flows.</p></details>

<p v-pre>本模块提供安全重定向的 URI 验证，并配有通配符支持，防止基于用户的绕行攻击，如 http://localhost@evil.com.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides secure redirect URI validation with wildcard support, protecting against userinfo-based bypass attacks like http://localhost@evil.com.</p></details>

## 函数

### `add_query_params`

`python`

<pre v-pre><code>add_query_params(url: str, params: dict[str, str]) -&gt; str</code></pre>

<p v-pre>在保留现有参数的同时，将查询参数添加到一个 URL 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Append query parameters to a URL while preserving existing parameters.</p></details>

<p v-pre>现有的查询字符串被附加到逐字记录中，而不是解码和重新序列化，因为注册的重定向URI可能带有不透明或签名的查询字符串，而其准确的字节对接收客户端来说是物质(例如，一个无值 <code>?flag</code> 不能变成 <code>?flag=</code> ), 并且不得替换非UTF-8%编码序列)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The existing query string is appended to verbatim rather than decoded and re-serialized, since registered redirect URIs may carry opaque or signed query strings whose exact bytes matter to the receiving client (for example, a valueless <code>?flag</code> must not become <code>?flag=</code>, and non-UTF-8 percent-encoded sequences must not be replaced).</p></details>

### `replace_query_param`

`python`

<pre v-pre><code>replace_query_param(url: str, key: str, value: str) -&gt; str</code></pre>

<p v-pre>替换在 URL 查询字符串中首次出现的 <code>key</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Replace the first occurrence of <code>key</code> in a URL's query string in place.</p></details>

<p v-pre>如 <code>add_query_params</code> ，这不会通过 <code>parse_qsl</code> / <code>urlencode</code> 来绕行查询：除了匹配的一段之外，每个段都会通过字节换字节传递，因此在查询中其它部分不透明或非UTF-8%编码的值都未受影响。 只有匹配的段编码被替换(用 <code>key=value</code> ，新写 <code>urlencode</code> d). 如果 <code>key</code> 不存在，则附加，匹配 <code>add_query_params</code> 的行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Like <code>add_query_params</code>, this does not round-trip the query through <code>parse_qsl</code>/<code>urlencode</code>: every segment other than the matched one is passed through byte-for-byte, so opaque or non-UTF-8 percent-encoded values elsewhere in the query are left untouched. Only the matched segment's encoding is replaced (with <code>key=value</code>, freshly <code>urlencode</code>d). If <code>key</code> is not present, it is appended, matching <code>add_query_params</code>'s behavior.</p></details>

### `build_client_redirect`

`python`

<pre v-pre><code>build_client_redirect(url: str, params: dict[str, str]) -&gt; str</code></pre>

<p v-pre>构建一个完全携带一个 <code>iss</code> 的客户端授权重定向。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build a client-facing authorization redirect that carries exactly one <code>iss</code>.</p></details>

<p v-pre>每次重定向此服务器都会发回到一个 OAuth 授权端点的客户端 -- -- 成功(载运) <code>code</code> )或错误(载运) <code>error</code> ) --必须携带代理机 RFC 9207 发行方一次( 准确) RFC 6749 §3.1禁止一个响应参数不止一次出现). 注册重定向_uri可以合法地携带自己的 <code>iss</code> 查询参数已经(例如。 <code>https://client.example/callback?iss=tenant</code> )，所以盲目地将服务器的发行商附加在上面，这样会重复——这是每个客户端的调制网站必须正确处理的，这个帮助者之所以存在，而不是五个调制站，每个调制站手动重用同样的不变化的调制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every redirect this server sends back to an OAuth client from the authorization endpoint -- success (carrying <code>code</code>) or error (carrying <code>error</code>) -- must carry the proxy's RFC 9207 issuer exactly once (RFC 6749 §3.1 forbids a response parameter from appearing more than once). A registered redirect_uri can legitimately carry its own <code>iss</code> query parameter already (e.g. <code>https://client.example/callback?iss=tenant</code>), so blindly appending the server's issuer on top of that would duplicate it -- this is what every client-facing redirect site must get right, and the reason this helper exists instead of five call sites each reimplementing the same invariant by hand.</p></details>

<p v-pre><code>params</code> ，然后 <code>iss</code> ，每条都通过 <code>replace_query_param</code> (不重新编码其余现有查询):一个已有的发生 -- -- 无论是由注册的重定向_uri还是 <code>url</code> 中已经存在 -- -- 被覆盖;否则，该参数会被附加。 任何* 进一步* 发生重定向_ uri 被丢弃(见 <code>_drop_repeated_query_param</code> )，因此结果完全保留每个参数一次。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each of <code>params</code>, then <code>iss</code>, is set idempotently via <code>replace_query_param</code> (without re-encoding the rest of the existing query): an existing occurrence -- whether contributed by the registered redirect_uri or already present in <code>url</code> -- is overwritten; otherwise the parameter is appended. Any *further* occurrence the redirect_uri carried is dropped (see <code>_drop_repeated_query_param</code>), so the result holds each parameter exactly once.</p></details>

<p v-pre><code>iss</code> 是关键词，并且需要这样一个调用者不能忘记通过。 <code>params</code> 本身必须不包含 <code>"iss"</code> 键——通过 <code>iss</code> 关键词传递，所以该值可以来自一个完全的地方。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>iss</code> is keyword-only and required so a caller cannot forget to pass it. <code>params</code> must not itself contain an <code>"iss"</code> key -- pass it via the <code>iss</code> keyword instead, so there is exactly one place the value can come from.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>url</code> :重定向目标——通常客户端注册重定向_uri.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>url</code>: The redirect target -- normally the client's registered redirect_uri.</p></details>

<p v-pre>- <code>params</code> :附件的反应参数(例如： <code>code</code> / <code>state</code> ，或 <code>error</code> / <code>error_description</code> . 不得包括 <code>"iss"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>params</code>: The response parameters to append (e.g. <code>code</code>/<code>state</code>, or <code>error</code>/<code>error_description</code>). Must not include <code>"iss"</code>.</p></details>

<p v-pre>- <code>iss</code> : 规范动物 RFC 9207 的字节表示为 <code>issuer</code> ( <code>str(self.base_url)</code> / <code>self._issuer</code> - 从来没有 rstripped <code>self._base_url</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>iss</code>: The canonical RFC 9207 issuer, byte-for-byte equal to the discovery document's <code>issuer</code> (<code>str(self.base_url)</code> / <code>self._issuer</code> -- never the rstripped <code>self._base_url</code>).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- <code>url</code> 附有 <code>params</code> 和确切的 <code>iss</code> 查询参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>url</code> with <code>params</code> appended and exactly one <code>iss</code> query parameter</p></details>

<p v-pre>- 准备 <code>iss</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- set to <code>iss</code>.</p></details>

### `is_loopback_host`

`python`

<pre v-pre><code>is_loopback_host(host: str | None) -&gt; bool</code></pre>

<p v-pre>检查主机是否是一个回路地址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a host is a loopback address.</p></details>

<p v-pre>Per RFC 8252 §7.3，回旋覆盖整个保留回旋范围，而不只是两个熟悉的字面：IPv4 <code>127.0.0.0/8</code> (因此 <code>127.0.0.2</code> 和 <code>127.5.5.5</code> 的回旋范围与 <code>127.0.0.1</code> 一样多)和IPv6 <code>::1</code> . 因此IP主机被分类为 <code>ipaddress.ip_address().is_loopback</code> 而不是字符串平等——只检查 <code>127.0.0.1</code> 会让一个网络客户端注册 <code>https://127.0.0.2/callback</code> ，并滑过非浏览要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Per RFC 8252 §7.3, loopback covers the whole reserved loopback range, not just the two familiar literals: IPv4 <code>127.0.0.0/8</code> (so <code>127.0.0.2</code> and <code>127.5.5.5</code> are loopback just as much as <code>127.0.0.1</code>) and IPv6 <code>::1</code>. IP hosts are therefore classified with <code>ipaddress.ip_address().is_loopback</code> rather than string equality — checking only <code>127.0.0.1</code> would let a web client register <code>https://127.0.0.2/callback</code> and slip past the non-loopback requirement.</p></details>

<p v-pre>名称按 RFC 6761 §6.3处理，该词为本地机器保留了整个 <code>localhost</code> 命名空间：确切名称 <code>localhost</code> *和*其中的任何子域( <code>app.localhost</code> , <code>api.app.localhost</code> ). <code>.localhost</code> 是一个无法注册的保留的TLD，所以它的一个子域总是解决回路接口，必须算作双向回路——否则一个网络客户端可以注册 <code>https://app.localhost/callback</code> ，并滑过非回路要求， 使用 <code>http://app.localhost:3000/callback</code> 的本地客户端会被错误地拒绝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Names are handled per RFC 6761 §6.3, which reserves the entire <code>localhost</code> namespace for the local machine: the exact name <code>localhost</code> *and* any subdomain of it (<code>app.localhost</code>, <code>api.app.localhost</code>). <code>.localhost</code> is a reserved TLD that cannot be registered, so a subdomain of it always resolves to the loopback interface and must count as loopback in both directions — otherwise a web client could register <code>https://app.localhost/callback</code> and slip past the non-loopback requirement, while a native client using <code>http://app.localhost:3000/callback</code> would be wrongly rejected.</p></details>

<p v-pre>后缀测试基于一个线索点，因此不能被一个可注册域所淹没： <code>localhost.evil.com</code> 和 <code>notlocalhost</code> 是普通的公称，并且是*not* 循环回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The suffix test is anchored on a leading dot so it cannot be spoofed by a registrable domain: <code>localhost.evil.com</code> and <code>notlocalhost</code> are ordinary public names and are *not* loopback.</p></details>

<p v-pre>主机在分类前也实现正常化：括号内的IPv6升( <code>[::1]</code> )未被包装，并有一个跟踪点(绝对/FQDN形式，例如。 <code>localhost.</code> 或 <code>127.0.0.1.</code> )被剥离，因为它表示的是同一个宿主。 非IP主机在不提升的情况下倒向名称检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hosts are also normalized before classification: bracketed IPv6 literals (<code>[::1]</code>) are unwrapped, and a single trailing dot (the absolute/FQDN form, e.g. <code>localhost.</code> or <code>127.0.0.1.</code>) is stripped, since it denotes the same host. Non-IP hosts fall through to the name check without raising.</p></details>

### `matches_allowed_pattern`

`python`

<pre v-pre><code>matches_allowed_pattern(uri: str, pattern: str) -&gt; bool</code></pre>

<p v-pre>安全检查一个 URI 是否匹配一个允许的图案并配有通配符支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Securely check if a URI matches an allowed pattern with wildcard support.</p></details>

<p v-pre>此函数将 URI 和图案都解析为 URL，将每个组件分别比较，以防止像用户info 注射这样的绕行攻击。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This function parses both the URI and pattern as URLs, comparing each component separately to prevent bypass attacks like userinfo injection.</p></details>

<p v-pre>模式支持通配符：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Patterns support wildcards:</p></details>

<p v-pre>- http://localhost:* 匹配任何本地主机端口</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- http://localhost:* matches any localhost port</p></details>

<p v-pre>- http://127.0.0.1:* 匹配任意 127.0.0.1 端口</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- http://127.0.0.1:* matches any 127.0.0.1 port</p></details>

<p v-pre>- https://*.example.com/* 匹配任何子域的示例。com</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- https://*.example.com/* matches any subdomain of example.com</p></details>

<p v-pre>- https://app.example.com/auth/* 与/auth/ 下的任何路径匹配</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- https://app.example.com/auth/* matches any path under /auth/</p></details>

<p v-pre>查询组件还必须与图案的查询完全匹配( RFC 6749 §3.1.2]——除非图案是通配符模式，没有自己的查询，在这种情况下任何查询都被接受，所以使用通配符模式的操作员不会无声破解。 带有查询的图案，或者根本没有通配符的图案，总是比较查询字节换字节。 没有回转特殊例： <code>http://localhost:*</code> 接受任何查询，因为它是通配符模式，没有查询，而 <code>http://localhost/callback?x=1</code> 拒绝 <code>?x=2</code> ，因为它没有通配符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The query component must also match the pattern's query exactly (RFC 6749 §3.1.2) — unless the pattern is a wildcard pattern with no query of its own, in which case any query is accepted, so operators using wildcard patterns do not break silently. A pattern that carries a query, or that has no wildcard at all, always compares queries byte-for-byte. There is no loopback special case: <code>http://localhost:*</code> accepts any query because it is a wildcard pattern without a query, while <code>http://localhost/callback?x=1</code> rejects <code>?x=2</code> because it has no wildcard.</p></details>

<p v-pre>重定向的URI绝对不能携带碎片( RFC 6749 §3.1.2]，所以注册的图案从没有过，任何带有碎片的URI都被拒绝，包含回回转图案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A redirect URI must not carry a fragment at all (RFC 6749 §3.1.2), so a registered pattern never has one and any URI with a fragment is rejected, loopback patterns included.</p></details>

<p v-pre>安全性：拒绝用户信息( 用户：pass@ host) 的 URI，它可以绕过天真的字符串匹配(例如， http://localhost@evil.com )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Security: Rejects URIs with userinfo (user:pass@host) which could bypass naive string matching (e.g., http://localhost@evil.com).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> : 重新定向的URI以验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The redirect URI to validate</p></details>

<p v-pre>- <code>pattern</code> :允许的图案(可能包含通配符)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>pattern</code>: The allowed pattern (may contain wildcards)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果URI符合模式，那么就是真的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if the URI matches the pattern</p></details>

### `is_redirect_uri_allowed_for_application_type`

`python`

<pre v-pre><code>is_redirect_uri_allowed_for_application_type(redirect_uri: str | AnyUrl, application_type: str | None) -&gt; bool</code></pre>

<p v-pre>请检查access-date=中的日期值 (帮助) RFC 7591 / SEP -837 <code>application_type</code> 规则。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check a redirect URI against RFC 7591 / SEP-837 <code>application_type</code> rules.</p></details>

<p v-pre><code>application_type</code> 管理一个动态注册客户端可使用的铀RI的重定向( RFC 7591 §2, OpenID Connect 动态客户注册§2:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>application_type</code> governs which redirect URIs a Dynamically Registered Client may use (RFC 7591 §2, OpenID Connect Dynamic Client Registration §2):</p></details>

<p v-pre>- <code>"web"</code> 客户端必须使用 <code>https</code> 重定向 URI在非loopback主机上。 循环回 <code>http</code> , <code>https://localhost</code> ，以及app/custom计划被否决。 这是 SEP -837实际上要求的限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"web"</code> clients must use <code>https</code> redirect URIs on a non-loopback host. Loopback <code>http</code>, <code>https://localhost</code>, and app/custom schemes are rejected. This is the restriction SEP-837 actually asks for.</p></details>

<p v-pre>- <code>"native"</code> 客户端保留了已经允许的每个方案 FastMCP ，只是 <code>http</code> 被限制在回回转主机( RFC 8252 §7.3，任何端口). 应用和私用计划通过未受污染： <code>vscode://</code> , <code>com.example.app:/callback</code> , <code>myapp://callback</code> , <code>urn:ietf:wg:oauth:2.0:oob</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"native"</code> clients keep every scheme FastMCP already allowed, except that <code>http</code> is restricted to loopback hosts (RFC 8252 §7.3, any port). App and private-use schemes pass through untouched: <code>vscode://</code>, <code>com.example.app:/callback</code>, <code>myapp://callback</code>, <code>urn:ietf:wg:oauth:2.0:oob</code>.</p></details>

<p v-pre>故意缺席：任何试图将本地客户端的计划归类为"私人使用"与"网络传输". 没有声音测试。 IANA注册公司不能将它们分开—— <code>vscode</code> 是注册的*，因为它是一个app-dissach 计划，与 <code>coap</code> 和 <code>smb</code> 这样的传输同时存在——而且反向域名也失败了，因为 <code>iris.beep</code> 和 <code>microsoft.windows.camera</code> 是注册的，而 <code>myapp</code> 不是。 每个配方要么拒绝真正的计划 MCP 客户依赖或承认它想要排除的计划，因此本土计划过滤被留待下面的不安全计划检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deliberately absent: any attempt to classify a native client's scheme as "private-use" versus "a network transport". There is no sound test. The IANA registry cannot separate them — <code>vscode</code> is registered *because* it is an app-dispatch scheme, alongside transports like <code>coap</code> and <code>smb</code> — and reverse-domain notation fails too, since <code>iris.beep</code> and <code>microsoft.windows.camera</code> are registered while <code>myapp</code> is not. Every formulation either rejects schemes real MCP clients depend on or admits the ones it meant to exclude, so native scheme filtering is left to the unsafe-scheme check below.</p></details>

<p v-pre>不安全的浏览器计划( <code>javascript:</code> , <code>data:</code> , <code>file:</code> , <code>vbscript:</code> )总是被否决，不管 <code>application_type</code> . 此检查早于此函数，且未更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unsafe browser schemes (<code>javascript:</code>, <code>data:</code>, <code>file:</code>, <code>vbscript:</code>) are always rejected regardless of <code>application_type</code>. That check predates this function and is unchanged by it.</p></details>

<p v-pre>MCP SDK默认 <code>application_type</code> 至 <code>"native"</code> ，因为 MCP 客户端通常会注册回路重定向URI，所以省略字段会保留此检查存在之前依赖的行为客户端。 <code>None</code> ——在字段从未设置时，注册客户记录所携带的——则受到同样的对待。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP SDK defaults <code>application_type</code> to <code>"native"</code> because MCP clients typically register loopback redirect URIs, so omitting the field preserves the behavior clients relied on before this check existed. <code>None</code> — which a registered-client record carries when the field was never set — is treated the same way.</p></details>

### `validate_redirect_uri`

`python`

<pre v-pre><code>validate_redirect_uri(redirect_uri: str | AnyUrl | None, allowed_patterns: list[str] | None) -&gt; bool</code></pre>

<p v-pre>对照允许的模式验证一个方向调整的 URI。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate a redirect URI against allowed patterns.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>redirect_uri</code> : 重新定向的URI以验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>redirect_uri</code>: The redirect URI to validate</p></details>

<p v-pre>- <code>allowed_patterns</code> :允许的图案列表。 如果无，则允许普通的URI进行DCR兼容性，而不安全的浏览器方案则被拒绝。 如果列表为空，则不允许使用 URI。 仅限本地主机，明确通过DEFAULT_LOCALHOST_PATERNS.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>allowed_patterns</code>: List of allowed patterns. If None, ordinary URIs are allowed for DCR compatibility, while unsafe browser schemes are rejected. If empty list, no URIs are allowed. To restrict to localhost only, explicitly pass DEFAULT_LOCALHOST_PATTERNS.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果允许重定向 URI，则为真</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if the redirect URI is allowed</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
