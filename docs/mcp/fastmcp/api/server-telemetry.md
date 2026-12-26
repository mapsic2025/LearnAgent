---
title: "fastmcp.server.telemetry"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.telemetry

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-telemetry.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-telemetry)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>服务器侧遥测辅助器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-side telemetry helpers.</p></details>

## 函数

### `get_auth_span_attributes`

`python`

<pre v-pre><code>get_auth_span_attributes() -&gt; dict[str, str]</code></pre>

<p v-pre>如果认证，则获取当前请求的认证属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get auth attributes for the current request, if authenticated.</p></details>

### `get_session_span_attributes`

`python`

<pre v-pre><code>get_session_span_attributes() -&gt; dict[str, str]</code></pre>

<p v-pre>获取当前请求的会话属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get session attributes for the current request.</p></details>

### `get_protocol_span_attributes`

`python`

<pre v-pre><code>get_protocol_span_attributes() -&gt; dict[str, str]</code></pre>

<p v-pre>获取当前请求的协议属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the protocol attributes for the current request.</p></details>

<p v-pre>镜像 <code>mcp.protocol.version</code> 和 <code>jsonrpc.request.id</code> 属性 SDK 自己的 <code>OpenTelemetryMiddleware</code> 集—— FastMCP 将中间软件放下以避免重复的 SERVER 跨度，因此这可以将它们恢复到 FastMCP 的跨度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mirrors the <code>mcp.protocol.version</code> and <code>jsonrpc.request.id</code> attributes the SDK's own <code>OpenTelemetryMiddleware</code> sets — FastMCP drops that middleware to avoid a duplicate SERVER span, so this restores them on FastMCP's span.</p></details>

### `get_network_span_attributes`

`python`

<pre v-pre><code>get_network_span_attributes() -&gt; dict[str, str]</code></pre>

<p v-pre>获取当前请求的传输 <code>network.*</code> 属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the <code>network.*</code> attributes for the current request's transport.</p></details>

<p v-pre>HTTP要求报告 <code>tcp</code> 加上HTTP版本; stdio 报告 <code>pipe</code> . 内存请求没有网络传输，所以没有。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>HTTP requests report <code>tcp</code> plus the HTTP version; stdio reports <code>pipe</code>. In-memory requests have no network transport, so they get none.</p></details>

### `record_span_exception`

`python`

<pre v-pre><code>record_span_exception(span: Span, e: Exception) -&gt; None</code></pre>

<p v-pre>记录一个例外和错误状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Record an exception and error status on a span.</p></details>

### `seam_span`

`python`

<pre v-pre><code>seam_span(method: str, server_name: str) -&gt; Generator[Span, None, None]</code></pre>

<p v-pre>在 FastMCP 中件缝合处打开每件请求的SERVER跨度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Open the per-request SERVER span at the FastMCP middleware seam.</p></details>

<p v-pre>跨度以方法命名，并携带基 MCP 属性( <code>mcp.method.name</code> , <code>fastmcp.server.name</code> ,auth/session上下文)，因此仅连接的方法( <code>logging/setLevel</code> , <code>tasks/*</code> , <code>ping</code> , <code>initialize</code> ,.)虽然从未达到高阶路径，但完全归属。 它被标记为 <code>SEAM_SPAN_MARKER</code> ，因此在高级路径中的后 <code>server_span</code> 调用可以以组件属性丰富这一跨度，而不是打开第二个属性。 任何在接缝以下提出的例外——包括拒绝*在否则完全不会产生任何SERVER跨度的高水平途径(自动、未找到的中间软件否决权)之前提出的例外——在此记录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The span is named after the method and carries the base MCP attributes (<code>mcp.method.name</code>, <code>fastmcp.server.name</code>, auth/session context) so seam-only methods (<code>logging/setLevel</code>, <code>tasks/*</code>, <code>ping</code>, <code>initialize</code>, ...) are fully attributed even though they never reach the high-level path. It is marked with <code>SEAM_SPAN_MARKER</code> so a later <code>server_span</code> call in the high-level path enriches this span with component attributes instead of opening a second one. Exceptions raised anywhere below the seam — including rejections *before* the high-level path (auth, not-found, middleware vetoes) that would otherwise produce no SERVER span at all — are recorded here.</p></details>

<p v-pre>在 <code>propagation_only</code> 模式中，完全不打开跨度——这是必须知道差异的一个地方，因为接合处是将输入的 <code>_meta</code> 父上下文应用于整个请求的地方。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In <code>propagation_only</code> mode no span is opened at all — this is the one place that has to know the difference, because the seam is where the incoming <code>_meta</code> parent context is applied for the whole request.</p></details>

### `server_span`

`python`

<pre v-pre><code>server_span(name: str, method: str, server_name: str, component_type: str, component_key: str, resource_uri: str | None = None, tool_name: str | None = None, prompt_name: str | None = None) -&gt; Generator[Span, None, None]</code></pre>

<p v-pre>以标准 MCP 属性和认证上下文来释放或丰富一个SERVER跨度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Emit or enrich a SERVER span with standard MCP attributes and auth context.</p></details>

<p v-pre>当当前活动跨度是请求的接合跨度(由 <code>FastMCPServerMiddleware</code> 打开，并用 <code>SEAM_SPAN_MARKER</code> 标记)时， 它将组件属性设定在该跨度上，并产生该跨度*不* 开始第二个跨度——因此，在此点之前，失败被否决，成功的高调调共用一个属性丰富的SERVER跨度。 否则(非封存上下文，如在进程 <code>mcp.call_tool()</code> 调用绕过调度器)，它会像以前一样打开一个新的SERVER跨度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the current active span is the request's seam span (opened by <code>FastMCPServerMiddleware</code> and marked with <code>SEAM_SPAN_MARKER</code>), this sets the component attributes on that span and yields it *without* starting a second span — so failures rejected before this point and the successful high-level call share one richly-attributed SERVER span. Otherwise (non-seam contexts, e.g. in-process <code>mcp.call_tool()</code> calls that bypass the dispatcher) it opens a new SERVER span as before.</p></details>

<p v-pre>在一个内嵌在该跨度的调用，通过一个挂载服务器或一个工具调用 <code>ctx.fastmcp.call_tool</code> ，在当前的一个下获得一个INNAL的跨度，因此一个请求有一个完全的SERVER的跨度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A call nested inside that span, through a mounted server or a tool calling <code>ctx.fastmcp.call_tool</code>, gets an INTERNAL span under the current one, so a request has exactly one SERVER span.</p></details>

<p v-pre>自动记录任何跨度的例外并设置错误状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Automatically records any exception on the span and sets error status.</p></details>

<p v-pre>在 <code>propagation_only</code> 模式中，没有打开或丰富跨度。 接合器通常已经为此请求附加了即将到来的母上下文，因此活动上下文(包括中间软件跨度)被保留。 绕过调度器的调用仍然可以在此附加来源上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In <code>propagation_only</code> mode no span is opened or enriched. The seam has normally already attached the incoming parent context for this request, so the active context (including middleware spans) is preserved. Calls that bypass the dispatcher can still attach incoming context here.</p></details>

### `delegate_span`

`python`

<pre v-pre><code>delegate_span(name: str, provider_type: str, component_key: str, method: str | None = None) -&gt; Generator[Span, None, None]</code></pre>

<p v-pre>为提供者授权创建国际国家互联网服务跨度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an INTERNAL span for provider delegation.</p></details>

<p v-pre>FastMCPProvider在授权给挂载服务器时使用。 自动记录任何跨度的例外并设置错误状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Used by FastMCPProvider when delegating to mounted servers. Automatically records any exception on the span and sets error status.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
