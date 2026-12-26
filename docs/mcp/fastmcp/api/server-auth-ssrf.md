---
title: "fastmcp.server.auth.ssrf"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.ssrf

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-ssrf.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-ssrf)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>SSRF-安全HTTP通用功能 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>SSRF-safe HTTP utilities for FastMCP.</p></details>

<p v-pre>这个模块提供SSF保护的HTTP获取方式，其内容包括：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides SSRF-protected HTTP fetching with:</p></details>

<p v-pre>- DNS分辨率和IP验证在请求前</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- DNS resolution and IP validation before requests</p></details>

<p v-pre>- 防止重新装订TOCTOU攻击的DNS针锋相对</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- DNS pinning to prevent rebinding TOCTOU attacks</p></details>

<p v-pre>- 支持计算机辅助数据交换和JWKS获取</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Support for both CIMD and JWKS fetches</p></details>

<p v-pre>当设定 <code>FASTMCP_SSRF_TRUST_PROXY</code> 时，DNS 分辨率和 IP 块列表被跳过，并通过配置的 HTTPS_PROXY/ALL_PROXY 向主机名 URL 发出单一请求，将 DNS 和 egress 委托给该信任的代理机(仍然适用此方案和主机名检查). 代理URL从环境读取，并明确与 <code>trust_env</code> 禁用一同传递到httpx2，因此请求通过代理可证明路由而非预测——NO_PROXY不在此模式下评价。 如果没有配置代理，则拒绝获取，而不是直接发送与块列表已禁用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>FASTMCP_SSRF_TRUST_PROXY</code> is set, DNS resolution and the IP blocklist are skipped and a single request is made to the hostname URL through the configured HTTPS_PROXY/ALL_PROXY, delegating DNS and egress to that trusted proxy (the scheme and hostname checks still apply). The proxy URL is read from the environment and passed to httpx2 explicitly with <code>trust_env</code> disabled, so the request is provably routed through the proxy rather than predicted to be — NO_PROXY is not evaluated in this mode. If no proxy is configured, the fetch is refused rather than sent direct with the blocklist disabled.</p></details>

<p v-pre>代理信任模式移除 FastMCP 的DNS/IP检查和针头。 SSRF的保护随后取决于代理的目的地限制， FastMCP 并不验证;单是配置代理并不能建立同等的保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Proxy-trust mode removes FastMCP's DNS/IP checks and pinning. SSRF protection then depends on the proxy's destination restrictions, which FastMCP does not verify; configuring a proxy alone does not establish equivalent protection.</p></details>

## 函数

### `format_ip_for_url`

`python`

<pre v-pre><code>format_ip_for_url(ip_str: str) -&gt; str</code></pre>

<p v-pre>格式化 IP 地址，用于 URL (bracket IPv6 地址).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Format IP address for use in URL (bracket IPv6 addresses).</p></details>

<p v-pre>IPv6地址必须在URL中加括号，以区分地址与端口分隔符。 例如： https://[2001:db8::1]:443/path</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>IPv6 addresses must be bracketed in URLs to distinguish the address from the port separator. For example: https://[2001:db8::1]:443/path</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>ip_str</code> : IP地址字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ip_str</code>: IP address string</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 适合URL的IP字符串(IPv6地址为括号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- IP string suitable for URL (IPv6 addresses are bracketed)</p></details>

### `is_ip_allowed`

`python`

<pre v-pre><code>is_ip_allowed(ip_str: str) -&gt; bool</code></pre>

<p v-pre>检查是否允许IP地址( 必须是全球的 routable unicast)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if an IP address is allowed (must be globally routable unicast).</p></details>

<p v-pre>捕获的 ip.is_ global 使用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses ip.is_global which catches:</p></details>

<p v-pre>- 私人(10.x,172.16-31.x,192.168.x)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Private (10.x, 172.16-31.x, 192.168.x)</p></details>

<p v-pre>- 循环(127.x,*1)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Loopback (127.x, ::1)</p></details>

<p v-pre>- Link-local (169.254.x, fe80:):) - 包括AWS元数据!</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Link-local (169.254.x, fe80::) - includes AWS metadata!</p></details>

<p v-pre>- 保留，未具体说明</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Reserved, unspecified</p></details>

<p v-pre>- RFC6598 载体-Grade NAT(100.64.0.0/10) -可以指：内部网络</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- RFC6598 Carrier-Grade NAT (100.64.0.0/10) - can point to internal networks</p></details>

<p v-pre>- 嵌入被封锁的IPv4目标的IPv6过渡表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- IPv6 transition forms that embed blocked IPv4 targets</p></details>

<p v-pre>此外，块块多播地址(不为 is_ global 所捕获)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Additionally blocks multicast addresses (not caught by is_global).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>ip_str</code> :要检查的IP地址字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ip_str</code>: IP address string to check</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果允许IP(公共独播互联网)，如果被封锁则虚假，则真实性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if the IP is allowed (public unicast internet), False if blocked</p></details>

### `resolve_hostname`

`python`

<pre v-pre><code>resolve_hostname(hostname: str, port: int = 443) -&gt; list[str]</code></pre>

<p v-pre>使用 DNS 解析主机名到 IP 地址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve hostname to IP addresses using DNS.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>hostname</code> :要解决的主机名</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>hostname</code>: Hostname to resolve</p></details>

<p v-pre>- <code>port</code> :端口号(用于获取addrinfo)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>port</code>: Port number (used for getaddrinfo)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 已解决的IP地址清单</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of resolved IP addresses</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>SSRFError</code> :如果解析失败</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>SSRFError</code>: If resolution fails</p></details>

### `validate_url`

`python`

<pre v-pre><code>validate_url(url: str, require_path: bool = False) -&gt; ValidatedURL</code></pre>

<p v-pre>验证 SSRF 的 URL 并解析到 IP。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate URL for SSRF and resolve to IPs.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>url</code> : 验证的 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>url</code>: URL to validate</p></details>

<p v-pre>- <code>require_path</code> :如果真，则需要非根径(用于CIMD)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>require_path</code>: If True, require non-root path (for CIMD)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 已验证的URL 已解决的执行伙伴</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ValidatedURL with resolved IPs</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>SSRFError</code> :如果URL无效，则解决被封杀的IP，或启用代理信任模式，但没有配置的代理将引导请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>SSRFError</code>: If the URL is invalid, resolves to blocked IPs, or proxy-trust mode is enabled but no configured proxy will route the request.</p></details>

### `ssrf_safe_fetch`

`python`

<pre v-pre><code>ssrf_safe_fetch(url: str) -&gt; bytes</code></pre>

<p v-pre>获取 URL，并配有 SSRF 保护及 DNS 针头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch URL with comprehensive SSRF protection and DNS pinning.</p></details>

<p v-pre>安全措施：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Security measures:</p></details>

<p v-pre>1. 仅限HTTPS</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. HTTPS only</p></details>

<p v-pre>2. IP 验证的 DNS 分辨率</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. DNS resolution with IP validation</p></details>

<p v-pre>3. 直接连接到已验证的 IP( DNS 披针形)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Connects to validated IP directly (DNS pinning prevents rebinding)</p></details>

<p v-pre>4. 响应大小限制</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Response size limit</p></details>

<p v-pre>5. 已禁用的方向</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Redirects disabled</p></details>

<p v-pre>6. 总体超时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>6. Overall timeout</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>url</code> :要获取的 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>url</code>: URL to fetch</p></details>

<p v-pre>- <code>require_path</code> :如果真，则需要非根径路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>require_path</code>: If True, require non-root path</p></details>

<p v-pre>- <code>max_size</code> : 最大响应大小，以字节计( 默认 5KB)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_size</code>: Maximum response size in bytes (default 5KB)</p></details>

<p v-pre>- <code>timeout</code> :操作超时数秒</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout</code>: Per-operation timeout in seconds</p></details>

<p v-pre>- <code>overall_timeout</code> :整个运营的总体超时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>overall_timeout</code>: Overall timeout for entire operation</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 响应体，作为字节</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Response body as bytes</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>SSRFError</code> :如果SSF验证失败</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>SSRFError</code>: If SSRF validation fails</p></details>

<p v-pre>- <code>SSRFFetchError</code> :如果获取失败</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>SSRFFetchError</code>: If fetch fails</p></details>

### `ssrf_safe_fetch_response`

`python`

<pre v-pre><code>ssrf_safe_fetch_response(url: str) -&gt; SSRFFetchResponse</code></pre>

<p v-pre>以 SSRF 保护获取 URL 并返回响应元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch URL with SSRF protection and return response metadata.</p></details>

<p v-pre>这相当于：func: <code>ssrf_safe_fetch</code> ，但返回响应头和状态代码，并支持有条件的请求头。 整个最后期限包括DNS分辨率。 取消解析器等待无法停止一个操作系统 <code>getaddrinfo</code> 已经运行在执行器线索中的调用，但这个coroutine在最后期限时停止等待。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is equivalent to :func:<code>ssrf_safe_fetch</code> but returns response headers and status code, and supports conditional request headers. The overall deadline includes DNS resolution. Cancelling the resolver await cannot stop an operating-system <code>getaddrinfo</code> call already running in an executor thread, but this coroutine stops waiting for it at the deadline.</p></details>

## 类

### `SSRFError`

<p v-pre>安全局保护检查失败时升职</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raised when an SSRF protection check fails.</p></details>

### `SSRFFetchError`

<p v-pre>安全安全获取失败时升起。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raised when SSRF-safe fetch fails.</p></details>

### `ValidatedURL`

<p v-pre>已验证的 SSRF URL 已解析IP。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A URL that has been validated for SSRF with resolved IPs.</p></details>

### `SSRFFetchResponse`

<p v-pre>安全回收机的应答载荷</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Response payload from an SSRF-safe fetch.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
