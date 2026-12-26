---
title: "fastmcp.telemetry"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.telemetry

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-telemetry.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-telemetry)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OpenTelemetry 仪器为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OpenTelemetry instrumentation for FastMCP.</p></details>

<p v-pre>本模块为 FastMCP 服务器和客户端提供本土 OpenTelemetry 集成。 它只使用开远计量-api包，因此遥测是无操作的，除非用户安装一个 OpenTelemetry SDK并配置导出者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides native OpenTelemetry integration for FastMCP servers and clients. It uses only the opentelemetry-api package, so telemetry is a no-op unless the user installs an OpenTelemetry SDK and configures exporters.</p></details>

<p v-pre>SDK 的示例使用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example usage with SDK:</p></details>

`python`

<pre v-pre><code>from opentelemetry import trace&#10;from opentelemetry.sdk.trace import TracerProvider&#10;from opentelemetry.sdk.trace.export import ConsoleSpanExporter, SimpleSpanProcessor&#10;&#10;# Configure the SDK (user responsibility)&#10;provider = TracerProvider()&#10;provider.add_span_processor(SimpleSpanProcessor(ConsoleSpanExporter()))&#10;trace.set_tracer_provider(provider)&#10;&#10;# Now FastMCP will emit traces&#10;from fastmcp import FastMCP&#10;mcp = FastMCP("my-server")</code></pre>

## 函数

### `telemetry_mode`

`python`

<pre v-pre><code>telemetry_mode() -&gt; 'TelemetryMode'</code></pre>

<p v-pre>解决当前背景的有效遥测模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve the effective telemetry mode for the current context.</p></details>

<p v-pre>这是 <code>fastmcp.settings.telemetry_mode</code> ，但活动 <code>suppress_fastmcp_telemetry()</code> 块降级 <code>native</code> 到 <code>propagation_only</code> . 压制永远不升级或超载 <code>off</code> : <code>off</code> 表示 FastMCP 触摸无物，而一个较窄的跳过 FastMCP '的跨度请求不能重新启用上下文传播 <code>off</code> 故意省略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is <code>fastmcp.settings.telemetry_mode</code>, except that an active <code>suppress_fastmcp_telemetry()</code> block downgrades <code>native</code> to <code>propagation_only</code>. Suppression never upgrades or overrides <code>off</code>: <code>off</code> means FastMCP touches nothing, and a narrower request to skip FastMCP's spans cannot re-enable the context propagation <code>off</code> deliberately omits.</p></details>

### `native_spans_enabled`

`python`

<pre v-pre><code>native_spans_enabled() -&gt; bool</code></pre>

<p v-pre>FastMCP 是否应该建立自己的跨度，现在。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether FastMCP should create its own spans right now.</p></details>

### `suppress_fastmcp_telemetry`

`python`

<pre v-pre><code>suppress_fastmcp_telemetry() -&gt; Generator[None, None, None]</code></pre>

<p v-pre>禁止 FastMCP 自己的跨度，不会使痕量传播失效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Suppress FastMCP's own spans without disabling trace propagation.</p></details>

<p v-pre>范围等效于 <code>telemetry_mode="propagation_only"</code> ，指嵌入 FastMCP 于自己仪器堆栈中，并想拥有 MCP 跨级的某个特定块的调用者。 窄于 OpenTelemetry 的全球仪器压制：只有 FastMCP 的跨度被跳过，所以嵌入式仪器(HTTP客户端，数据库)会持续排放，而痕量上下文仍然流经 <code>_meta</code> ，因此这些跨度被正确归为正。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scoped equivalent of <code>telemetry_mode="propagation_only"</code>, for callers that embed FastMCP inside their own instrumented stack and want to own the MCP span hierarchy for a specific block. Narrower than OpenTelemetry's global instrumentation suppression: only FastMCP's spans are skipped, so nested instrumentation (HTTP clients, databases) keeps emitting, and trace context still flows through <code>_meta</code> so those spans are parented correctly.</p></details>

<p v-pre>何时没有效果 <code>telemetry_mode</code> 已经 <code>off</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Has no effect when <code>telemetry_mode</code> is already <code>off</code>.</p></details>

### `get_tracer`

`python`

<pre v-pre><code>get_tracer(version: str | None = None) -&gt; Tracer</code></pre>

<p v-pre>获取 FastMCP 追踪器用于创建跨度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the FastMCP tracer for creating spans.</p></details>

<p v-pre>仪器是默认的。 FastMCP 只使用 OpenTelemetry API，所以跨度创建是非Op，除非配置了 OpenTelemetry SDK 和输出方，否则其间接费用可以忽略不计。 当 <code>fastmcp.settings.telemetry_mode</code> 是 <code>propagation_only</code> 或 <code>off</code> ——或调用者在一个 <code>suppress_fastmcp_telemetry()</code> 块内——这返回一个不产生横断面的通过跟踪器，即使一个SDK配置了，也使当前的OTel上下文没有被触及。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Instrumentation is on by default. FastMCP uses only the OpenTelemetry API, so span creation is a no-op with negligible overhead unless an OpenTelemetry SDK and exporter are configured. When <code>fastmcp.settings.telemetry_mode</code> is <code>propagation_only</code> or <code>off</code> — or the caller is inside a <code>suppress_fastmcp_telemetry()</code> block — this returns a pass-through tracer that creates no spans and leaves the current OTel context untouched even when an SDK is configured.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>version</code> :用于仪器的可选版本字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Optional version string for the instrumentation</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 追踪器 当返回不附带的通过跟踪器时返回</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A tracer instance. Returns a non-attaching pass-through tracer when</p></details>

<p v-pre>- FastMCP 自身跨度被禁用; 跨度创建否则是禁用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCP's own spans are disabled; span creation is otherwise a no-op</p></details>

<p v-pre>-除非SDK配置好了 - 打开了 - Out another a SDK is confitting.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- unless an SDK is configured.</p></details>

### `inject_trace_context`

`python`

<pre v-pre><code>inject_trace_context(meta: dict[str, Any] | None = None) -&gt; dict[str, Any] | None</code></pre>

<p v-pre>将当前微量上下文输入元指令，用于 MCP 请求传播。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inject current trace context into a meta dict for MCP request propagation.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>meta</code> :可选的现有元数据与微量上下文合并</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Optional existing meta dict to merge with trace context</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 包含原始元(如果有)加上微量上下文键的新命令，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A new dict containing the original meta (if any) plus trace context keys,</p></details>

<p v-pre>-如果没有可注入和元的微量上下文，则无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- or None if no trace context to inject and meta was None</p></details>

### `error_span_attributes`

`python`

<pre v-pre><code>error_span_attributes(exception: BaseException) -&gt; dict[str, str]</code></pre>

<p v-pre>将一个失败的 MCP 跨度的例外映射到 <code>error.type</code> 属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Map an exception to the <code>error.type</code> attributes for a failed MCP span.</p></details>

<p v-pre>根据 MCP 语义惯例，一个 JSON-RPC 错误报告它的代码为 <code>error.type</code> 和 <code>rpc.response.status_code</code> ;一个工具错误报告 <code>tool_error</code> ;其他任何信息报告它的类名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Per the MCP semantic conventions, a JSON-RPC error reports its code as both <code>error.type</code> and <code>rpc.response.status_code</code>; a tool error reports <code>tool_error</code>; anything else reports its class name.</p></details>

### `record_span_error`

`python`

<pre v-pre><code>record_span_error(span: Span, exception: BaseException) -&gt; None</code></pre>

<p v-pre>在间距上记录一个例外并设置错误状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Record an exception on a span and set error status.</p></details>

### `restore_dropped_attributes`

`python`

<pre v-pre><code>restore_dropped_attributes(span: Span, attrs: Mapping[str, otel_types.AttributeValue]) -&gt; None</code></pre>

<p v-pre>return FastMCP 属性为非前置采样器完全抛出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Restore FastMCP attributes a non-forwarding sampler dropped entirely.</p></details>

<p v-pre><code>Tracer.start_span</code> 从 <code>SamplingResult.attributes</code> 建立跨度，而不是它被赋予创建的 <code>attributes=</code> kwarg——一种习惯 <code>Sampler</code> ，其 <code>SamplingResult.attributes</code> 默认到 <code>None</code> 默默地抛弃了在创建时间通过的每一个属性 FastMCP . 创作结束后立即拨打这个调用，以从这个案子中恢复过来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Tracer.start_span</code> builds the span from <code>SamplingResult.attributes</code>, not the <code>attributes=</code> kwarg it was given for creation — a custom <code>Sampler</code> whose <code>SamplingResult.attributes</code> defaults to <code>None</code> silently discards every attribute FastMCP passed at creation time. Call this immediately after span creation to recover from that case.</p></details>

<p v-pre>唯一恢复的火灾是整个时间段没有属性并且SDK没有驱逐任何东西 <code>dropped_attributes == 0</code> ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The restore only fires when the span has *no* attributes at all AND the SDK hasn't evicted anything (<code>dropped_attributes == 0</code>):</p></details>

<p v-pre>-一个赤裸的，非向前的采样器(这个存在用来修复的回归)，留下一个空属性映射的跨度，所以所有的东西都被恢复了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A bare, non-forwarding sampler (the regression this exists to fix) leaves the span with an empty attribute mapping, so everything is restored.</p></details>

<p v-pre>- 提供自身任何属性的采样者——无论是通过转发我们未触及的、编辑的还是替换我们的一些价值，还是完全取代自己的属性(例如，为隐私或支配性控制而剥离组件名称或资源URI)——离开范围，因此它完全被置之不理。 这使得门的精确性：故意只提供自身属性的采样器决不能被一个假设"没有 FastMCP 键"的恢复所打乱，意思是"样本转发失败".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A sampler that supplied any attributes of its own — whether by forwarding ours untouched, redacting or replacing some of our values, or substituting its own attributes entirely (e.g. to strip component names or resource URIs for privacy or cardinality control) — leaves the span non-empty, so it is left alone entirely. This is what makes the gate precise: a sampler that deliberately supplies only its own attributes must not have them clobbered by a restore that assumes "no FastMCP keys" means "sampler forwarding failed."</p></details>

<p v-pre>-一个样本员，它转发了我们的大部分属性，但故意掉下一个属性，仍然是不空的，所以它被同一个"离开单独"分支覆盖——这里的丢弃键与SDK的边界属性地图驱逐它是分不开的， 重新插入它只会推动地图的束缚并驱逐一个“不同 ” 保留键，它的属性生存而不改变损失的多少。 并不试图恢复单个缺失的密钥; 大门是全或全无的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A sampler that forwards most of our attributes but deliberately drops one is still non-empty, so it's covered by the same "leave alone" branch — a dropped key here is indistinguishable from the SDK's bounded attribute map evicting it, and reinserting it would just push the map's bound and evict a *different* retained key, churning which attributes survive without changing how many are lost. No attempt is made to restore individual missing keys; the gate is all-or-nothing.</p></details>

<p v-pre>—— 低 <code>OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT</code> 驱逐转发采样员通过的每一属性都是无法区分的，从横跨的属性状态本身，从一个赤裸裸的不向前的采样员——两者都留下了空洞的映射。 <code>dropped_attributes == 0</code> 让他们分辨：驱逐总是会增加，这样这种情况就正确地被排除在恢复之外，而SDK的边界地图则被保留在计算中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A low <code>OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT</code> that evicts every attribute a forwarding sampler passed through is indistinguishable, from the span's attribute state alone, from a bare non-forwarding sampler — both leave an empty mapping. <code>dropped_attributes == 0</code> is what tells them apart: eviction always increments it, so that case is correctly excluded from the restore and the SDK's bounded map is left as computed.</p></details>

<p v-pre>打调用的人要用 <code>if span.is_recording():</code> 检查时会和兄弟一起阅读 <code>is_recording()</code> 已经有安全在做这些工作了</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Callers are expected to guard this with <code>if span.is_recording():</code>; it does no work worth skipping for non-recording spans, but the check is kept at call sites so it reads alongside the sibling <code>is_recording()</code> guards already in those functions.</p></details>

### `extract_trace_context`

`python`

<pre v-pre><code>extract_trace_context(meta: dict[str, Any] | None) -&gt; Context</code></pre>

<p v-pre>从一个 MCP 请求元dict中提取痕量上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract trace context from an MCP request meta dict.</p></details>

<p v-pre>如果已经存在有效的跟踪(例如从HTTP传播)，则保留现有的跟踪上下文，不使用元。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If already in a valid trace (e.g., from HTTP propagation), the existing trace context is preserved and meta is not used.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>meta</code> :从 MCP 请求(ctx.request_context.meta)中生成的元令令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: The meta dict from an MCP request (ctx.request_context.meta)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 一种 OpenTelemetry 具有提取的痕量背景的背景，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- An OpenTelemetry Context with the extracted trace context,</p></details>

<p v-pre>- 或当前上下文，如果没有发现或已经找到微量上下文</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- or the current context if no trace context found or already in a trace</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
