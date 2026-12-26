---
title: "OpenTelemetry 可观测性"
editLink: false
prev: false
next: false
outline: 2
---

# OpenTelemetry 可观测性

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/telemetry.mdx) · [中文站对照](https://fastmcp.cn/servers/telemetry)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>原生 OpenTelemetry 分布式追踪的仪器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Native OpenTelemetry instrumentation for distributed tracing.</p></details>

<p v-pre>FastMCP 包括原生 OpenTelemetry 观音仪。 追踪是自动生成的工具，即时，资源，资源模板，以及任务管理操作，为服务器行为，请求处理，以及提供商授权链提供可见度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP includes native OpenTelemetry instrumentation for observability. Traces are automatically generated for tool, prompt, resource, resource template, and task management operations, providing visibility into server behavior, request handling, and provider delegation chains.</p></details>

## 工作原理

<p v-pre>FastMCP 使用 OpenTelemetry API进行仪器化。 这意味着：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP uses the OpenTelemetry API for instrumentation. This means:</p></details>

<p v-pre>- 默认情况下 - 仪器正在激活，不需要选择</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- On by default - Instrumentation is active out of the box, no opt-in required</p></details>

<p v-pre>没有SDK，所有的操作都是无操作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- No overhead when unused - Without an SDK, all operations are no-ops</p></details>

<p v-pre>带回你自己的SDK你控制收集、出口和采样</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Bring your own SDK - You control collection, export, and sampling</p></details>

<p v-pre>- 任何OTEL后端的作品 - Jaeger, Zipkin, Datadog，新遗物等。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Works with any OTEL backend - Jaeger, Zipkin, Datadog, New Relic, etc.</p></details>

<p v-pre>因为 FastMCP 只依赖于 OpenTelemetry API，跨度创建是不可操作的，直到您配置了 SDK 和 Exporter ——所以默认情况下进行操作，在您选择收藏之前，成本是一无所有。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because FastMCP only depends on the OpenTelemetry API, span creation is a no-op until you configure an SDK and exporter — so being on by default costs nothing until you opt into collection.</p></details>

### 遥测模式

**引入版本**　4.0.0

<p v-pre><code>FASTMCP_TELEMETRY_MODE</code> (或 <code>fastmcp.settings.telemetry_mode</code> )控制仪器的活性度：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FASTMCP_TELEMETRY_MODE</code> (or <code>fastmcp.settings.telemetry_mode</code>) controls how much of the instrumentation is active:</p></details>

<table v-pre><tbody><tr><th>模式</th><th>FastMCP 间距</th><th>跟踪上下文</th></tr><tr><td><code>native</code> (默认)</td><td>被送出监狱</td><td>宣传</td></tr><tr><td><code>propagation_only</code></td><td>被镇压</td><td>宣传</td></tr><tr><td><code>off</code></td><td>被镇压</td><td>触摸到无处可逃</td></tr></tbody></table>

<p v-pre>使用 <code>off</code> 来完全禁用 FastMCP 的仪器。 即使配置了 SDK，也不会创建跨度， FastMCP 将周围的 OpenTelemetry 上下文完全保留在它找到的上下文上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>off</code> to disable FastMCP's instrumentation entirely. No spans are created even if an SDK is configured, and FastMCP leaves the surrounding OpenTelemetry context exactly as it found it.</p></details>

<p v-pre>当另一个仪器层已经拥有 MCP 跨级时使用 <code>propagation_only</code> ——参见下面的互操作性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>propagation_only</code> when another instrumentation layer already owns the MCP span hierarchy — see Interoperability below.</p></details>

## 启用遥测

<p v-pre>导出痕迹的最简单方式是使用 <code>opentelemetry-instrument</code> ，它自动配置了SDK:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The easiest way to export traces is using <code>opentelemetry-instrument</code>, which configures the SDK automatically:</p></details>

`bash`

<pre v-pre><code>pip install opentelemetry-distro opentelemetry-exporter-otlp&#10;opentelemetry-bootstrap -a install</code></pre>

<p v-pre>然后以已启用的追踪功能运行您的服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then run your server with tracing enabled:</p></details>

`bash`

<pre v-pre><code>opentelemetry-instrument \&#10;  --service_name my-fastmcp-server \&#10;  --exporter_otlp_endpoint http://localhost:4317 \&#10;  fastmcp run server.py</code></pre>

<p v-pre>或通过环境变量配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or configure via environment variables:</p></details>

`bash`

<pre v-pre><code>export OTEL_SERVICE_NAME=my-fastmcp-server&#10;export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317&#10;&#10;opentelemetry-instrument fastmcp run server.py</code></pre>

<p v-pre>这与任何OTLP兼容的后端(杰格，齐普金，格拉法纳·滕波，数据犬等)都有效，不需要修改你的 FastMCP 代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This works with any OTLP-compatible backend (Jaeger, Zipkin, Grafana Tempo, Datadog, etc.) and requires no changes to your FastMCP code.</p></details>

#### OpenTelemetry Python 文件

<p v-pre>更多地了解 OpenTelemetry Python SDK，自动仪器，以及可用的出口商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn more about the OpenTelemetry Python SDK, auto-instrumentation, and available exporters.</p></details>

## 日志

<p v-pre>输出 Python 日志记录与 OpenTelemetry 的日志记录仪表并列。 安装在与服务器相同的环境中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Export Python log records alongside traces with OpenTelemetry's logging instrumentation. Install it in the same environment as your server:</p></details>

[logging instrumentation](https://opentelemetry.io/docs/zero-code/python/logs-example/)

`bash`

<pre v-pre><code>pip install opentelemetry-distro opentelemetry-exporter-otlp opentelemetry-instrumentation-logging</code></pre>

<p v-pre>在工具中使用 Python 的标准 <code>logging</code> 模块。 将此示例保存为 <code>server.py</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use Python's standard <code>logging</code> module in your tools. Save this example as <code>server.py</code>:</p></details>

`python`

<pre v-pre><code>import logging&#10;&#10;from fastmcp import FastMCP&#10;&#10;logging.getLogger().setLevel(logging.INFO)&#10;logger = logging.getLogger("inventory")&#10;mcp = FastMCP("Inventory")&#10;&#10;&#10;@mcp.tool&#10;def stock_count(sku: str) -&gt; int:&#10;    """Return the available stock for a product."""&#10;    logger.info("Checking inventory", extra={"product_sku": sku})&#10;    return {"WIDGET": 12}.get(sku, 0)&#10;&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http")</code></pre>

<p v-pre>从你自己的日志中获取的记录，如上文 <code>inventory</code> ，可以到达 OpenTelemetry ，而无需进一步的 FastMCP 配置。 要导出 FastMCP 自己的 <code>fastmcp.*</code> 记录，在开始进程前设定 <code>FASTMCP_LOG_ENABLED=false</code> 。 FastMCP 默认控制台配置从宣传到根日志停止其记录，其中 OpenTelemetry 安装它的处理器;解除该配置使其通过，同时沉默 FastMCP 控制台输出。 Python 日志记录水平仍然控制着哪些记录被发布。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Records from your own loggers, such as <code>inventory</code> above, reach OpenTelemetry without further FastMCP configuration. To export FastMCP's own <code>fastmcp.*</code> records as well, set <code>FASTMCP_LOG_ENABLED=false</code> before starting the process. FastMCP's default console configuration stops its records from propagating to the root logger, where OpenTelemetry installs its handler; disabling that configuration lets them through, and also silences FastMCP's console output. Python logging levels still control which records are emitted.</p></details>

`bash`

<pre v-pre><code>export FASTMCP_LOG_ENABLED=false  # optional, exports fastmcp.* records&#10;export OTEL_SERVICE_NAME=inventory&#10;export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317&#10;export OTEL_LOGS_EXPORTER=otlp&#10;&#10;opentelemetry-instrument python server.py</code></pre>

<p v-pre>终点必须接受OTLP日志和痕迹。 在当前的 OpenTelemetry Python 释放时，安装 <code>opentelemetry-instrumentation-logging</code> 使日志自动导出成为可能。 参见版本特定设置的 OpenTelemetry 代理配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The endpoint must accept OTLP logs as well as traces. On current OpenTelemetry Python releases, installing <code>opentelemetry-instrumentation-logging</code> enables log export automatically. See the OpenTelemetry agent configuration for version-specific settings.</p></details>

[OpenTelemetry agent configuration](https://opentelemetry.io/docs/zero-code/python/configuration/#logging)

<p v-pre><code>stock_count</code> 运行时，其日志记录携带了活动 FastMCP 工具的痕量和ID，让你将消息与请求连接起来。 用于没有收藏器的地方检查，设置 <code>OTEL_LOGS_EXPORTER=console</code> , <code>OTEL_TRACES_EXPORTER=console</code> , <code>OTEL_METRICS_EXPORTER=none</code> . 控制台导出者写作stdout，所以使用 HTTP 服务器如上;stdout 服务于 STDIO 时属于协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>stock_count</code> runs, its log record carries the active FastMCP tool span's trace and span IDs, letting you connect the message to the request. For local inspection without a collector, set <code>OTEL_LOGS_EXPORTER=console</code>, <code>OTEL_TRACES_EXPORTER=console</code>, and <code>OTEL_METRICS_EXPORTER=none</code>. The console exporter writes to stdout, so use it with HTTP servers as above; stdout belongs to the protocol when serving over STDIO.</p></details>

<p v-pre><code>ctx.info()</code> 和相关方法向客户端发送 MCP 日志通知。 他们的服务器侧复制在 <code>fastmcp.server.context.to_client</code> 上记录在 <code>DEBUG</code> ;他们不会自动成为 OpenTelemetry <code>INFO</code> 记录。 使用一个 Python 日志，当您想要以原始的严重程度发布服务器侧记录时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ctx.info()</code> and related methods send MCP log notifications to the client. Their server-side copies are logged at <code>DEBUG</code> on <code>fastmcp.server.context.to_client</code>; they do not become OpenTelemetry <code>INFO</code> records automatically. Use a Python logger when you want to emit a server-side record at its original severity.</p></details>

[向客户端发送日志](/mcp/fastmcp/servers/logging)

## 追踪

<p v-pre>FastMCP 为所有 MCP 操作创建跨度，为请求处理提供端到端的可见度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP creates spans for all MCP operations, providing end-to-end visibility into request handling.</p></details>

### 服务器 Spans

<p v-pre>服务器使用 MCP 语义常规为每次操作创建跨度：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server creates spans for each operation using MCP semantic conventions:</p></details>

[MCP semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/mcp/)

<table v-pre><tbody><tr><th>宽度名称</th><th>描述</th></tr><tr><td><code>tools/call &#123;name&#125;</code></td><td>工具执行(例如 <code>tools/call get_weather</code> )</td></tr><tr><td><code>resources/read</code></td><td>资源读取( URI in <code>mcp.resource.uri</code> 属性，而非跨度名称)</td></tr><tr><td><code>prompts/get &#123;name&#125;</code></td><td>迅速渲染(例如 <code>prompts/get greeting</code> )</td></tr><tr><td><code>tasks/&#123;operation&#125;</code></td><td>任务管理 ( <code>tasks/get</code> , <code>tasks/update</code> ，或 <code>tasks/cancel</code> )</td></tr><tr><td><code>tools/list</code>, <code>resources/list</code>, <code>resources/templates/list</code>, <code>prompts/list</code></td><td>构成部分列名</td></tr></tbody></table>

<p v-pre>任何其他请求，如 <code>initialize</code> 或 <code>ping</code> ，都得到一个服务器跨度，以它的方法命名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Any other request, such as <code>initialize</code> or <code>ping</code>, gets a server span named after its method.</p></details>

<p v-pre>对于挂载服务器，额外的 <code>delegate &#123;name&#125;</code> 跨度显示向儿童服务器的代表团。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For mounted servers, an additional <code>delegate &#123;name&#125;</code> span shows the delegation to the child server.</p></details>

### 客户端 Spans

<p v-pre>FastMCP 客户端为发出命名模式相同的请求( <code>tools/call &#123;name&#125;</code> , <code>resources/read</code> , <code>prompts/get &#123;name&#125;</code> , <code>tasks/&#123;operation&#125;</code> )创建跨度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP client creates spans for outgoing requests with the same naming pattern (<code>tools/call &#123;name&#125;</code>, <code>resources/read</code>, <code>prompts/get &#123;name&#125;</code>, and <code>tasks/&#123;operation&#125;</code>).</p></details>

### 分级

<p v-pre>spans 构成一个显示请求流的层次。 用于挂载服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Spans form a hierarchy showing the request flow. For mounted servers:</p></details>

`text`

<pre v-pre><code>tools/call weather_forecast (CLIENT)&#10;  └── tools/call weather_forecast (SERVER, provider=FastMCPProvider)&#10;        └── delegate get_weather (INTERNAL)&#10;              └── tools/call get_weather (INTERNAL, provider=LocalProvider)</code></pre>

<p v-pre>每项请求都有一个 <code>SERVER</code> 个具体跨度。 挂载服务器的跨度是 <code>INTERNAL</code> ，一个工具通过 <code>ctx.fastmcp.call_tool()</code> 调用另一个工具的跨度也是一样，因此，当请求数到每次调用一次时，追踪后端的跨度是 <code>SERVER</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each request has exactly one <code>SERVER</code> span. The mounted server's span is <code>INTERNAL</code>, as is the span for a tool that calls another tool through <code>ctx.fastmcp.call_tool()</code>, so trace backends that count <code>SERVER</code> spans as requests count each call once.</p></details>

<p v-pre>对于连接到远程服务器的代理服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For proxy providers connecting to remote servers:</p></details>

`text`

<pre v-pre><code>tools/call remote_search (CLIENT)&#10;  └── tools/call remote_search (SERVER, provider=ProxyProvider)&#10;        └── [remote server spans via trace context propagation]</code></pre>

### 在一个仪器化的HTTP框架后面

<p v-pre>当 MCP 客户端在 <code>_meta</code> 中发送有效的微量上下文时， FastMCP 将其作为 <code>SERVER</code> 横跨的父端。 如果在HTTP请求达到 FastMCP 时，一个不同的跨度是激活的， FastMCP 保持它作为与 <code>fastmcp.link.kind = "http_ambient"</code> 的跨度链接。 这可以是HTTP服务器跨度或由嵌入式的ASGI中间软件打开的跨度。 没有有效的 <code>_meta</code> 微量上下文， FastMCP 继承了活动间距作为它的母。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the MCP client sends valid trace context in <code>_meta</code>, FastMCP uses it as the <code>SERVER</code> span's parent. If a different span is active when the HTTP request reaches FastMCP, FastMCP keeps it as a span link with <code>fastmcp.link.kind = "http_ambient"</code>. This can be the HTTP server span or a span opened by nested ASGI middleware. Without valid <code>_meta</code> trace context, FastMCP inherits the active span as its parent.</p></details>

[span link](https://opentelemetry.io/docs/specs/otel/trace/api/#link)

### 后台任务

<p v-pre>后台任务追踪有两个部分：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background task traces have two parts:</p></details>

<p v-pre>- 任务提交和管理请求使用正常的客户端到服务器上下文传播。 <code>tasks/get</code> , <code>tasks/update</code> ，和 <code>tasks/cancel</code> 服务器跨度是对应的 FastMCP 客户端跨度的后代。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Task submission and management requests use normal client-to-server context propagation. <code>tasks/get</code>, <code>tasks/update</code>, and <code>tasks/cancel</code> server spans are descendants of the corresponding FastMCP client spans.</p></details>

<p v-pre>- 推迟处决以工作进程为单位 Docket 。 Docket 记录其 <code>CONSUMER</code> 跨度是一个与提交语境有跨度链接的新痕量根，而不是使其成为提交语境的子期。 任务中设定的习惯跨度是该工作进程跨度的儿童。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Deferred execution runs in a Docket worker. Docket records its <code>CONSUMER</code> span as a new trace root with a span link to the submission context, rather than making it a child of the submission span. Custom spans created inside the task are children of that worker span.</p></details>

<p v-pre>Span链接在不强迫工作进程采样继承提交物的采样决定的情况下，保留了因果关系。 有些追踪后端没有显露出链接，因此即使链接存在，工作进程追踪可能看起来也脱节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Span links preserve the causal relationship without forcing worker sampling to inherit the submit trace's sampling decision. Some tracing backends do not display links prominently, so the worker trace may look disconnected even though the link is present.</p></details>

<p v-pre>为了追踪整个请求，请让工作进程在提交申请时的小孩之间打上一个记号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To keep the whole request in one trace, make the worker span a child of the submission instead:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp_tasks import TasksExtension&#10;&#10;mcp = FastMCP("My Server")&#10;mcp.add_extension(TasksExtension(parent_task_spans=True))</code></pre>

<p v-pre>或设 <code>FASTMCP_DOCKET_PARENT_TASK_SPANS=true</code> . 横跨链接仍被记录。 有了 <code>ParentBased</code> 个采样器，现在执行的就是提交物的追踪样本决定，所以从未采样的追踪中提交的任务没有记录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or set <code>FASTMCP_DOCKET_PARENT_TASK_SPANS=true</code>. The span link is still recorded. With a <code>ParentBased</code> sampler, the execution now follows the submit trace's sampling decision, so a task submitted from an unsampled trace is not recorded.</p></details>

<p v-pre>常年的状态投票可以产生比您需要的更多细节。 您可以在授权给 <code>ParentBased</code> 之前，使用一个检查横跨名称的采样器来丢掉这些客户端和服务器的跨度：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Frequent status polling can produce more detail than you need. You can drop those client and server spans with a sampler that checks the span name before delegating to <code>ParentBased</code>:</p></details>

`python`

<pre v-pre><code>from opentelemetry import trace&#10;from opentelemetry.sdk.trace import TracerProvider&#10;from opentelemetry.sdk.trace.sampling import (&#10;    ALWAYS_ON,&#10;    Decision,&#10;    ParentBased,&#10;    Sampler,&#10;    SamplingResult,&#10;)&#10;&#10;&#10;class DropTaskPolls(Sampler):&#10;    def __init__(self):&#10;        self._delegate = ParentBased(ALWAYS_ON)&#10;&#10;    def should_sample(self, parent_context, trace_id, name, *args, **kwargs):&#10;        if name in {"tasks/get"}:&#10;            return SamplingResult(Decision.DROP)&#10;        return self._delegate.should_sample(&#10;            parent_context,&#10;            trace_id,&#10;            name,&#10;            *args,&#10;            **kwargs,&#10;        )&#10;&#10;    def get_description(self):&#10;        return "DropTaskPolls"&#10;&#10;&#10;provider = TracerProvider(sampler=DropTaskPolls())&#10;trace.set_tracer_provider(provider)</code></pre>

<p v-pre>名字检查必须在 <code>ParentBased</code> 代表前进行。 如果基于名称的采样器在内部嵌入 <code>ParentBased</code> ，则不咨询其父母已经被采样过的儿童的横跨。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The name check must happen before <code>ParentBased</code> delegates. If the name-based sampler is nested inside <code>ParentBased</code>, it is not consulted for child spans whose parent was already sampled.</p></details>

## 互操作性

**引入版本**　4.0.0

<p v-pre>FastMCP 假设它拥有 MCP 跨等级。 当其他的东西已经拥有它——一个 MCP - 意识 OpenTelemetry 仪器库，或者一个能理解协议的服务网格—— FastMCP 的跨度重复了该层已经发出的东西，同样的请求在你的痕迹中两次出现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP assumes it owns the MCP span hierarchy. When something else already owns it — an MCP-aware OpenTelemetry instrumentation library, or a service mesh that understands the protocol — FastMCP's spans duplicate what that layer already emits, and the same request shows up twice in your traces.</p></details>

<p v-pre>设置 <code>propagation_only</code> 解决了重叠问题，有利于另一层：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Setting <code>propagation_only</code> resolves the duplication in favor of the other layer:</p></details>

`bash`

<pre v-pre><code>export FASTMCP_TELEMETRY_MODE=propagation_only</code></pre>

<p v-pre>与 <code>off</code> 的区别在这里很重要。 两者均不 FastMCP 跨度，但 <code>off</code> 完全透明，而 <code>propagation_only</code> 仍然提取到 <code>_meta</code> 的微量上下文，并在请求期间附。 下游创造的斯潘斯——通过你的工具处理器，或拥有等级的仪器层——被归为调用跟踪，而不是开始一个新的跟踪。 出入境请求仍携带 <code>traceparent</code> 和 <code>tracestate</code> 在 <code>_meta</code> 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The distinction from <code>off</code> matters here. Both emit no FastMCP spans, but <code>off</code> is fully transparent, while <code>propagation_only</code> still extracts the trace context arriving in <code>_meta</code> and attaches it for the duration of the request. Spans created downstream — by your tool handlers, or by the instrumentation layer that owns the hierarchy — are parented to the calling trace rather than starting a new one. Outbound requests still carry <code>traceparent</code> and <code>tracestate</code> in <code>_meta</code>.</p></details>

### 单一区块的禁区

<p v-pre>库作者嵌入 FastMCP 自己装有仪器的堆栈中，往往希望拥有一个特定操作的层次，而不是全过程。 <code>suppress_fastmcp_telemetry()</code> 适用于 <code>propagation_only</code> 语义学的块：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Library authors embedding FastMCP inside their own instrumented stack often want to own the hierarchy for one specific operation rather than process-wide. <code>suppress_fastmcp_telemetry()</code> applies <code>propagation_only</code> semantics to a block:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.telemetry import suppress_fastmcp_telemetry&#10;&#10;async def search(client: Client, query: str):&#10;    with suppress_fastmcp_telemetry():&#10;        return await client.call_tool("search", {"query": query})</code></pre>

<p v-pre>这比 OpenTelemetry 的全球仪器压制范围要窄：只有 FastMCP 的跨度被跳过，因此HTTP客户端的嵌入仪器，数据库，其他所有设备都正常排放。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is narrower than OpenTelemetry's global instrumentation suppression: only FastMCP's spans are skipped, so nested instrumentation for HTTP clients, databases, and everything else keeps emitting normally.</p></details>

<p v-pre>当 <code>telemetry_mode</code> 已经 <code>off</code> 时，上下文管理器没有效果。 跳过 FastMCP 的跨度请求无法重现 <code>off</code> 故意省略的上下文传播。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The context manager has no effect when <code>telemetry_mode</code> is already <code>off</code>. A request to skip FastMCP's spans cannot re-enable the context propagation that <code>off</code> deliberately omits.</p></details>

## 程序配置

<p v-pre>为了获得更多的控制，请在您的 Python 代码中配置 SDK:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more control, configure the SDK in your Python code:</p></details>

`python`

<pre v-pre><code>from opentelemetry import trace&#10;from opentelemetry.exporter.otlp.proto.grpc.trace_exporter import OTLPSpanExporter&#10;from opentelemetry.sdk.trace import TracerProvider&#10;from opentelemetry.sdk.trace.export import BatchSpanProcessor&#10;&#10;from fastmcp import FastMCP&#10;&#10;provider = TracerProvider()&#10;processor = BatchSpanProcessor(OTLPSpanExporter(endpoint="http://localhost:4317"))&#10;provider.add_span_processor(processor)&#10;trace.set_tracer_provider(provider)&#10;&#10;mcp = FastMCP("my-server")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"</code></pre>

<p v-pre>FastMCP 每次创建跨度时都会向上查找全局追踪器提供者，因此导入顺序并不重要。 在服务器处理请求之前，设置启动时的提供者; 较早创建的跨度不导出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP looks up the global tracer provider each time it creates a span, so import order does not matter. Set the provider at startup, before the server handles requests; spans created earlier are not exported.</p></details>

### 地方发展

<p v-pre>对于快速本地的微量可视化，otel-desktop-viewer是一个轻量级的单位二进制工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For quick local trace visualization, otel-desktop-viewer is a lightweight single-binary tool:</p></details>

[otel-desktop-viewer](https://github.com/CtrlSpice/otel-desktop-viewer)

`bash`

<pre v-pre><code># macOS&#10;brew tap ctrlspice/otel-desktop-viewer&#10;brew install --cask otel-desktop-viewer&#10;&#10;# Or download from GitHub releases</code></pre>

<p v-pre>运行在您的服务器旁边：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run it alongside your server:</p></details>

`bash`

<pre v-pre><code># Terminal 1: Start the viewer (UI at http://localhost:8000, OTLP on :4317)&#10;otel-desktop-viewer&#10;&#10;# Terminal 2: Run your server with tracing&#10;opentelemetry-instrument fastmcp run server.py</code></pre>

<p v-pre>对于更多特性，使用 Jaeger:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more features, use Jaeger:</p></details>

[Jaeger](https://www.jaegertracing.io/)

`bash`

<pre v-pre><code>docker run -d --name jaeger \&#10;  -p 16686:16686 \&#10;  -p 4317:4317 \&#10;  jaegertracing/all-in-one:latest</code></pre>

<p v-pre>之后在 http://localhost:16686 查看痕迹</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then view traces at http://localhost:16686</p></details>

## 使用量度量衡

<p v-pre>服务器已经记录了谁调用了哪个工具，需要多长时间，以及它是否失败。 抽样的痕迹无法可靠地回答每个用户多频繁地调用一个工具。 <code>UsageMiddleware</code> 记录要求计数，持续时间，以及故障作为 OpenTelemetry 度量，独立于痕量采样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server spans already record who called which tool, how long it took, and whether it failed. Sampled traces cannot reliably answer how often each user calls a tool. <code>UsageMiddleware</code> records request counts, durations, and failures as OpenTelemetry metrics, independently of trace sampling.</p></details>

<p v-pre>添加中间软件，并配置一个带有导出器的计量器提供者。 和 FastMCP 的其他仪器一样，中件在SDK配置之前，没有记录任何内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add the middleware and configure a meter provider with an exporter. Like the rest of FastMCP's instrumentation, the middleware records nothing until an SDK is configured.</p></details>

`python`

<pre v-pre><code>from opentelemetry import metrics&#10;from opentelemetry.exporter.otlp.proto.grpc.metric_exporter import OTLPMetricExporter&#10;from opentelemetry.sdk.metrics import MeterProvider&#10;from opentelemetry.sdk.metrics.export import PeriodicExportingMetricReader&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.middleware.usage import UsageMiddleware&#10;&#10;reader = PeriodicExportingMetricReader(OTLPMetricExporter())&#10;metrics.set_meter_provider(MeterProvider(metric_readers=[reader]))&#10;&#10;mcp = FastMCP("my-server")&#10;mcp.add_middleware(UsageMiddleware(user_id_salt="a-secret-value"))</code></pre>

**说明**

<p v-pre>公制和属性名称沿用了 OpenTelemetry MCP 语义学公约，这些公约仍在上游发展之中。 这些名称可能会在未来的发布中更改，以跟踪公约，变更日志会说何时会改变。 如果仪表板或警报取决于确切名称，请将您的 FastMCP 版本标注在。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The metric and attribute names follow the OpenTelemetry MCP semantic conventions, which are still in development upstream. These names may change in a future release to track the conventions, and the changelog will say when they do. If your dashboards or alerts depend on the exact names, pin your FastMCP version.</p></details>

<p v-pre>每 <code>tools/call</code> 和 <code>prompts/get</code> 个请求都记录在 <code>mcp.server.operation.duration</code> 直方图上，以秒计。 衡量标准遵循 MCP 语义惯例，用于 <code>mcp.server.operation.duration</code> 这两种方法;其他 MCP 方法，如 <code>tools/list</code> 或 <code>resources/read</code> ，则不记录。 直方图的计数是调用次数，它使用惯例建议的桶状边界，从10ms到300s. 每个数据点都载有：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every <code>tools/call</code> and <code>prompts/get</code> request is recorded on the <code>mcp.server.operation.duration</code> histogram, in seconds. The metric follows the MCP semantic conventions for <code>mcp.server.operation.duration</code> for those two methods; other MCP methods, such as <code>tools/list</code> or <code>resources/read</code>, are not recorded. The histogram's count is the number of calls, and it uses the bucket boundaries the conventions recommend, from 10 ms to 300 s. Each data point carries:</p></details>

[MCP semantic conventions for mcp.server.operation.duration](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/mcp.md#metric-mcpserveroperationduration)

<table v-pre><tbody><tr><th>属性</th><th>描述</th></tr><tr><td><code>mcp.method.name</code></td><td><code>tools/call</code> 或 <code>prompts/get</code></td></tr><tr><td><code>gen_ai.tool.name</code> / <code>gen_ai.prompt.name</code></td><td>请求的组件，用于路由和接入故障时省略</td></tr><tr><td><code>gen_ai.operation.name</code></td><td><code>execute_tool</code> ，只使用工具调用</td></tr><tr><td><code>error.type</code></td><td>仅以失败的呼声显示(见下文)</td></tr><tr><td><code>rpc.status_code</code></td><td>JSON-RPC 错误代码，当反应为 JSON-RPC 错误</td></tr><tr><td><code>mcp.protocol.version</code></td><td>MCP 协议版本</td></tr><tr><td><code>network.transport</code></td><td><code>tcp</code> 超过HTTP, <code>pipe</code> 超过 stdio ，为内幕客户缺席</td></tr><tr><td><code>network.protocol.name</code> / <code>network.protocol.version</code></td><td><code>http</code> 和 HTTP 版本，超过 HTTP</td></tr><tr><td><code>fastmcp.server.name</code></td><td>服务器名称</td></tr><tr><td><code>enduser.pseudo.id</code> 或 <code>enduser.id</code></td><td>认证用户，当服务器有认证时</td></tr></tbody></table>

<p v-pre><code>error.type</code> 描述客户端收到的响应，如公约定义的那样。 一个失败的工具调用会随着 <code>isError</code> 集而回过来，因此它会报告 <code>tool_error</code> ;这包括给未知，已禁用，或未经授权的工具的调用。 失败的提示作为 JSON-RPC 错误返回，因此它报告错误代码，如 <code>-32603</code> ，在 <code>error.type</code> 和 <code>rpc.status_code</code> 中都出现。 公约将 <code>-32700</code> , <code>-32600</code> , <code>-32601</code> , <code>-32602</code> , <code>-32002</code> 等视为服务器不能服务而不是服务器故障的请求，因此这些包含未知的即时或缺失的即时参数的代码在没有 <code>error.type</code> 的情况下设置了 <code>rpc.status_code</code> . 取消或取消报告的请求 <code>cancelled</code> 。 一个意外的例外，即 FastMCP 没有映射到错误代码上，报告它的类名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>error.type</code> describes the response the client receives, as the conventions define it. A tool call that fails comes back as a result with <code>isError</code> set, so it reports <code>tool_error</code>; that includes calls to unknown, disabled, or unauthorized tools. A prompt that fails comes back as a JSON-RPC error, so it reports the error code, such as <code>-32603</code>, in both <code>error.type</code> and <code>rpc.status_code</code>. The conventions treat <code>-32700</code>, <code>-32600</code>, <code>-32601</code>, <code>-32602</code>, and <code>-32002</code> as requests the server could not serve rather than server failures, so those codes, which include an unknown prompt or missing prompt arguments, set <code>rpc.status_code</code> without <code>error.type</code>. A request that is cancelled or times out reports <code>cancelled</code>. An unexpected exception that FastMCP has not mapped to an error code reports its class name.</p></details>

<p v-pre>未知，禁用，和未经授权的组件请求仍然在计算，但省略组件名称如此任意拒绝的名称，不会每次创建新的计量序列。 已知组件保留了执行失败时的名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unknown, disabled, and unauthorized component requests still count, but omit the component name so arbitrary rejected names do not create a new metric series each time. Known components retain their name on execution failures.</p></details>

<p v-pre>常规从服务器收到请求到发送结果时进行计量。 中间软件从请求到达时开始测量，直到结果回到它，所以首先添加 <code>UsageMiddleware</code> ，在处理错误之前，以及在任何可以回答而不调用下一个中间软件的中间软件之前。 在此位置上，持续时间只将中间软件链周围的传输和协议处理，如HTTP认证和响应序列化， <code>error.type</code> 与客户端收到的内容相匹配。 回答请求而未调用下一个中件的中件必须先于 <code>UsageMiddleware</code> 后才能算出该请求。 对于后台任务，期限衡量提交，并排除最终执行失败。 每个守护续作是另一个请求，而不是另一个完成的工具执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The conventions measure from when the server receives a request until it sends the result. The middleware measures from when the request reaches it until the result comes back to it, so add <code>UsageMiddleware</code> first, before error handling and before any middleware that can answer without calling the next middleware. In that position the duration leaves out only the transport and protocol handling around the middleware chain, such as HTTP authentication and response serialization, and <code>error.type</code> matches what the client receives. Middleware that answers a request without calling the next middleware must come after <code>UsageMiddleware</code> for that request to be counted at all. For background tasks, the duration measures submission and excludes eventual execution failures. Each guard continuation is another request, not another completed tool execution.</p></details>

<p v-pre>在一个挂载的等级中将 <code>UsageMiddleware</code> 添加到一个服务器。 如果父母和挂载的孩子同时携带并共享一个仪表提供者，一个儿童工具的调用会记录两次，一次记录在每个服务器的名称和工具名称下。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add <code>UsageMiddleware</code> to one server in a mounted hierarchy. If a parent and a mounted child both carry it and share a meter provider, a call to a child tool is recorded twice, once under each server's name and tool name.</p></details>

<p v-pre>用户属性取决于 <code>user_id</code> . 默认 <code>"hashed"</code> ，报告一个按键的SHA-256 符号主题(或客户端ID)摘要为 <code>enduser.pseudo.id</code> ，它允许您将每个用户的使用分组，而不导出电子邮件地址等身份。 Hashing需要一个秘密 <code>user_id_salt</code> ，因为一个已知电子邮件地址的未密钥摘要可以重编和匹配，因此 <code>UsageMiddleware()</code> 没有一个人提出 <code>ValueError</code> . 盐在重启和复制之间保持稳定，否则同一用户会在新的ID下出现。 使用 <code>user_id="raw"</code> 将身份本身报告为 <code>enduser.id</code> ，或 <code>user_id="omit"</code> 完全不报告用户;也不需要盐。 没有认证的服务器没有用户可以报告，因此其数据点没有用户属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The user attribute depends on <code>user_id</code>. The default, <code>"hashed"</code>, reports a keyed SHA-256 digest of the token subject (or client ID) as <code>enduser.pseudo.id</code>, which lets you group usage per user without exporting identities such as email addresses. Hashing requires a secret <code>user_id_salt</code>, because an unkeyed digest of a known email address can be recomputed and matched, so <code>UsageMiddleware()</code> without one raises a <code>ValueError</code>. Keep the salt stable across restarts and replicas, or the same user will show up under a new ID. Use <code>user_id="raw"</code> to report the identity itself as <code>enduser.id</code>, or <code>user_id="omit"</code> to report no user at all; neither needs a salt. Servers without authentication have no user to report, so their data points carry no user attribute.</p></details>

<p v-pre>对于未经认证的服务器，使用 <code>UsageMiddleware(user_id="omit")</code> 以避免配置未使用的盐。 每个不同的用户都添加了度量值;配置您SDK的度量值视图和部署的度量值限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For unauthenticated servers, use <code>UsageMiddleware(user_id="omit")</code> to avoid configuring an unused salt. Each distinct user adds metric cardinality; configure your metrics SDK's views and cardinality limits for your deployment.</p></details>

## 自定义纸

<p v-pre>您可以使用 FastMCP 跟踪器添加自己的横跨：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can add your own spans using the FastMCP tracer:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.telemetry import get_tracer&#10;&#10;mcp = FastMCP("custom-spans")&#10;&#10;&#10;def parse(text: str) -&gt; list[str]:&#10;    return text.split()&#10;&#10;&#10;def process(words: list[str]) -&gt; str:&#10;    return " ".join(sorted(words))&#10;&#10;&#10;@mcp.tool&#10;async def complex_operation(input: str) -&gt; str:&#10;    tracer = get_tracer()&#10;&#10;    with tracer.start_as_current_span("parse_input") as span:&#10;        span.set_attribute("input.length", len(input))&#10;        parsed = parse(input)&#10;&#10;    with tracer.start_as_current_span("process_data") as span:&#10;        span.set_attribute("data.count", len(parsed))&#10;        result = process(parsed)&#10;&#10;    return result</code></pre>

### 习惯间距最有用的地方

<p v-pre>自定义跨度对于昂贵或难调试的工作最为有用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Custom spans are most useful around work that is expensive or hard to debug:</p></details>

<p v-pre>- 外部调用，例如数据库、向量存储、HTTP API或队列操作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- External calls such as databases, vector stores, HTTP APIs, or queue operations</p></details>

<p v-pre>- 以某一阶段为主的多步骤工具逻辑</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Multi-step tool logic where one stage dominates latency</p></details>

<p v-pre>- 迅速或创造资源，以推广到其他系统</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompt or resource generation that fans out to other systems</p></details>

<p v-pre>- LLM调用一个工具制造给模型提供者</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- LLM calls a tool makes to a model provider</p></details>

<p v-pre>避免包扎每个小助手函数或简单的内膜转换。 这通常会增加噪音，而不会使痕迹更容易解释。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Avoid wrapping every small helper function or simple in-memory transformation. That usually adds noise without making traces easier to interpret.</p></details>

### 建议的命名和属性

<p v-pre>- 使用 <code>&#123;tool_name&#125;.&#123;operation&#125;</code> 或 <code>&#123;resource_name&#125;.&#123;operation&#125;</code> 儿童跨度，如 <code>search.fetch</code> 、 <code>search.rank</code> 或 <code>docs.render</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Use <code>&#123;tool_name&#125;.&#123;operation&#125;</code> or <code>&#123;resource_name&#125;.&#123;operation&#125;</code> for child spans such as <code>search.fetch</code>, <code>search.rank</code>, or <code>docs.render</code></p></details>

<p v-pre>- 添加解释工作量形状的属性，例如计数、大小、缓存点击或ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Add attributes that explain workload shape, such as counts, sizes, cache hits, or IDs</p></details>

<p v-pre>-不记录机密、带有敏感用户数据的提示或作为跨度属性的原始符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Do not record secrets, prompts with sensitive user data, or raw tokens as span attributes</p></details>

<p v-pre>- 允许例外传播，除非您有特定的恢复路径; FastMCP 服务器的跨度已经标记失败和记录例外</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Let exceptions propagate unless you have a specific recovery path; FastMCP's server spans already mark failures and record exceptions</p></details>

### 仪器工具、提示和资源

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.telemetry import get_tracer&#10;&#10;mcp = FastMCP("my-server")&#10;&#10;&#10;async def fetch_results(query: str) -&gt; list[str]:&#10;    return [f"{query} result {i}" for i in range(3)]&#10;&#10;&#10;def rank_results(results: list[str]) -&gt; list[str]:&#10;    return sorted(results)&#10;&#10;&#10;def format_results(results: list[str]) -&gt; str:&#10;    return "\n".join(results)&#10;&#10;&#10;async def load_doc(slug: str) -&gt; str:&#10;    return f"# {slug}"&#10;&#10;&#10;@mcp.tool&#10;async def search(query: str) -&gt; str:&#10;    tracer = get_tracer()&#10;&#10;    with tracer.start_as_current_span("search.fetch") as span:&#10;        span.set_attribute("search.query_length", len(query))&#10;        results = await fetch_results(query)&#10;        span.set_attribute("search.result_count", len(results))&#10;&#10;    with tracer.start_as_current_span("search.rank"):&#10;        ranked = rank_results(results)&#10;&#10;    return format_results(ranked)&#10;&#10;@mcp.prompt&#10;async def summarize_prompt(topic: str) -&gt; str:&#10;    tracer = get_tracer()&#10;    with tracer.start_as_current_span("summarize_prompt.render") as span:&#10;        span.set_attribute("prompt.topic_length", len(topic))&#10;        return f"Summarize the latest updates about {topic}."&#10;&#10;@mcp.resource("docs://{slug}")&#10;async def docs_resource(slug: str) -&gt; str:&#10;    tracer = get_tracer()&#10;    with tracer.start_as_current_span("docs_resource.load") as span:&#10;        span.set_attribute("docs.slug", slug)&#10;        return await load_doc(slug)</code></pre>

### LLM 调用工具内部

<p v-pre>一个直接调用LLM的工具应该将模型工作嵌入到工具跨度下，因此痕迹显示应用逻辑和模型的耐久性在一起。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool that calls an LLM directly should keep the model work nested under the tool span, so traces show application logic and model latency together.</p></details>

[采样](/mcp/fastmcp/servers/sampling)

<p v-pre>对于拥有自己的OTEL集成的供应商，他们更倾向于使这种仪器化，而不是在每一个模型调用周围手动制造一个跨度。 例如，如果使用Google GenAI, <code>logfire.instrument_google_genai()</code> 会用符号发出子跨，并在活动 FastMCP 工具跨下请求元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For providers with their own OTEL integrations, prefer enabling that instrumentation rather than manually creating a span around every model call. For example, if you use Google GenAI, <code>logfire.instrument_google_genai()</code> will emit child spans with token and request metadata under the active FastMCP tool span.</p></details>

### 出口商的选择

<p v-pre>- 本地调试， <code>ConsoleSpanExporter</code> 或 <code>otel-desktop-viewer</code> 提供快速反馈，并设置最小</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- For local debugging, <code>ConsoleSpanExporter</code> or <code>otel-desktop-viewer</code> gives quick feedback with minimal setup</p></details>

<p v-pre>-对于共享环境，使用OTLP输出方进行后端，如Logfire, Jaeger, Tempo, Datadog，或新遗物</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- For shared environments, use OTLP exporters to backends like Logfire, Jaeger, Tempo, Datadog, or New Relic</p></details>

<p v-pre>-如果痕迹太吵，调谐采样在您的 OpenTelemetry SDK 而不是去除 FastMCP 仪器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- If traces are too noisy, tune sampling in your OpenTelemetry SDK instead of removing FastMCP instrumentation</p></details>

## 错误处理

<p v-pre>当一个组件升起时， FastMCP 以错误状态标出其跨度，并记录例外：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a component raises, FastMCP marks its span with error status and records the exception:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("my-server")&#10;&#10;@mcp.tool&#10;def risky_operation() -&gt; str:&#10;    raise ValueError("Something went wrong")</code></pre>

<p v-pre><code>tools/call risky_operation</code> 服务器跨度获得状态 <code>ERROR</code> 以错误消息作为其描述，一个带有堆栈痕量的例外事件，以及一个 <code>error.type</code> 属性。 FastMCP 将工具在 <code>ToolError</code> 中提出的例外包起来，因此工具失败报告 <code>error.type</code> 为 <code>tool_error</code> . 一项请求以 JSON-RPC 错误被否决，如读取未知资源，将错误代码(例如 <code>-32602</code> )报告为 <code>error.type</code> 和 <code>rpc.response.status_code</code> . 其他失败报告例外类名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>tools/call risky_operation</code> server span gets status <code>ERROR</code> with the error message as its description, an exception event carrying the stack trace, and an <code>error.type</code> attribute. FastMCP wraps exceptions raised by a tool in a <code>ToolError</code>, so tool failures report <code>error.type</code> as <code>tool_error</code>. A request rejected with a JSON-RPC error, such as a read of an unknown resource, reports the error code (for example <code>-32602</code>) as both <code>error.type</code> and <code>rpc.response.status_code</code>. Other failures report the exception class name.</p></details>

## 属性引用

**警告**

<p v-pre>从v3.1或更早的移位：宽度属性 <code>rpc.system</code> , <code>rpc.service</code> , <code>rpc.method</code> 被删除，以有利于以下列出的 MCP 语义公约。 如果你有仪表盘或警报键上这些 <code>rpc.*</code> 属性，更新以使用 <code>mcp.method.name</code> 编辑 <code>fastmcp.*</code> 属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Migrating from v3.1 or earlier: The <code>rpc.system</code>, <code>rpc.service</code>, and <code>rpc.method</code> span attributes were removed in favor of the MCP semantic conventions listed below. If you have dashboards or alerts keyed on those <code>rpc.*</code> attributes, update them to use <code>mcp.method.name</code> and the <code>fastmcp.*</code> attributes instead.</p></details>

[MCP semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/mcp/)

### MCP 语义公约

<p v-pre>FastMCP 执行 OpenTelemetry MCP 语义公约：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP implements the OpenTelemetry MCP semantic conventions:</p></details>

[OpenTelemetry MCP semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/mcp/)

<table v-pre><tbody><tr><th>属性</th><th>描述</th></tr><tr><td><code>mcp.method.name</code></td><td>MCP 法被调用( <code>tools/call</code> , <code>resources/read</code> , <code>prompts/get</code> , <code>tasks/get</code> 等。</td></tr><tr><td><code>mcp.protocol.version</code></td><td>MCP 请求的协议版本</td></tr><tr><td><code>mcp.session.id</code></td><td>MCP 连接的会话标识符</td></tr><tr><td><code>jsonrpc.request.id</code></td><td>JSON-RPC 请求ID(对入境请求而言，在服务器跨度)</td></tr><tr><td><code>network.transport</code></td><td><code>tcp</code> 超过 HTTP, <code>pipe</code> 超过 stdio ，内存客户端缺席(在服务器间距)</td></tr><tr><td><code>network.protocol.name</code> / <code>network.protocol.version</code></td><td><code>http</code> 和 HTTP 版本，超过 HTTP (在服务器跨度上)</td></tr><tr><td><code>mcp.resource.uri</code></td><td>资源URI( 用于资源操作)</td></tr><tr><td><code>gen_ai.tool.name</code></td><td>工具名称(在 <code>tools/call</code> 间距上)</td></tr><tr><td><code>gen_ai.operation.name</code></td><td><code>execute_tool</code> (关于 <code>tools/call</code> 跨度)</td></tr><tr><td><code>gen_ai.prompt.name</code></td><td>提示名称(在 <code>prompts/get</code> 间距上)</td></tr><tr><td><code>error.type</code></td><td>错误分类( 错误分类) JSON-RPC 协议错误错误代码， <code>tool_error</code> 用于工具错误，否则例外类名称)</td></tr><tr><td><code>rpc.response.status_code</code></td><td>JSON-RPC 错误代码(在协议错误失败的跨度上)</td></tr></tbody></table>

### 认证属性

<p v-pre>标准身份属性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standard identity attributes:</p></details>

[identity attributes](https://opentelemetry.io/docs/specs/semconv/attributes-registry/enduser/)

<table v-pre><tbody><tr><th>属性</th><th>描述</th></tr><tr><td><code>enduser.id</code></td><td>托肯主题 ( <code>sub</code> )当存在时，其他客户端身份(当认证时)</td></tr><tr><td><code>enduser.scope</code></td><td>OAuth 范围(经认证)</td></tr></tbody></table>

### FastMCP 自定义属性

<p v-pre>所有自定义属性都使用 <code>fastmcp.</code> 前缀来表示 FastMCP 独有的特性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All custom attributes use the <code>fastmcp.</code> prefix for features unique to FastMCP:</p></details>

<table v-pre><tbody><tr><th>属性</th><th>描述</th></tr><tr><td><code>fastmcp.server.name</code></td><td>服务器名称</td></tr><tr><td><code>fastmcp.component.type</code></td><td><code>tool</code> , <code>resource</code> , <code>prompt</code> ，或 <code>resource_template</code></td></tr><tr><td><code>fastmcp.component.key</code></td><td>完整组件密钥，包括类型和版本分隔符(例如 <code>tool:greet@</code> 或 <code>tool:greet@v2</code> )</td></tr><tr><td><code>fastmcp.provider.type</code></td><td>提供商类 ( <code>LocalProvider</code> , <code>FastMCPProvider</code> , <code>ProxyProvider</code> ).</td></tr><tr><td><code>fastmcp.link.kind</code></td><td>在跨度链接上： <code>http_ambient</code> 用于在 HTTP 发送时活动的跨度</td></tr></tbody></table>

<p v-pre>授权背景的提供者特定属性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider-specific attributes for delegation context:</p></details>

<table v-pre><tbody><tr><th>属性</th><th>描述</th></tr><tr><td><code>fastmcp.delegate.original_name</code></td><td>命名间隔前的原始工具/ 即时名称</td></tr><tr><td><code>fastmcp.delegate.original_uri</code></td><td>命名间隔前的原始资源URI</td></tr><tr><td><code>fastmcp.delegate.original_uri_template</code></td><td>命名间隔前原始资源模板 URI</td></tr><tr><td><code>fastmcp.proxy.backend_name</code></td><td>远程服务器工具/ 即时名称</td></tr><tr><td><code>fastmcp.proxy.backend_uri</code></td><td>远程服务器资源 URI</td></tr><tr><td><code>fastmcp.proxy.backend_uri_template</code></td><td>远程服务器资源模板 URI</td></tr></tbody></table>

## 使用遥测测试

<p v-pre>用于测试，使用内膜出口商。 OpenTelemetry 允许每个过程只设定一次全球跟踪器提供者，因此安装在会话范围固定器中，并在测试之间清除出口商：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For testing, use the in-memory exporter. OpenTelemetry allows the global tracer provider to be set only once per process, so install it in a session-scoped fixture and clear the exporter between tests:</p></details>

`python`

<pre v-pre><code>from collections.abc import Generator&#10;&#10;import pytest&#10;from opentelemetry import trace&#10;from opentelemetry.sdk.trace import TracerProvider&#10;from opentelemetry.sdk.trace.export import SimpleSpanProcessor&#10;from opentelemetry.sdk.trace.export.in_memory_span_exporter import InMemorySpanExporter&#10;&#10;from fastmcp import FastMCP&#10;&#10;&#10;@pytest.fixture(scope="session")&#10;def span_exporter() -&gt; InMemorySpanExporter:&#10;    exporter = InMemorySpanExporter()&#10;    provider = TracerProvider()&#10;    provider.add_span_processor(SimpleSpanProcessor(exporter))&#10;    trace.set_tracer_provider(provider)&#10;    return exporter&#10;&#10;&#10;@pytest.fixture&#10;def trace_exporter(&#10;    span_exporter: InMemorySpanExporter,&#10;) -&gt; Generator[InMemorySpanExporter, None, None]:&#10;    span_exporter.clear()&#10;    yield span_exporter&#10;    span_exporter.clear()&#10;&#10;&#10;async def test_tool_creates_span(trace_exporter: InMemorySpanExporter) -&gt; None:&#10;    mcp = FastMCP("test")&#10;&#10;    @mcp.tool&#10;    def hello() -&gt; str:&#10;        return "world"&#10;&#10;    await mcp.call_tool("hello", {})&#10;&#10;    spans = trace_exporter.get_finished_spans()&#10;    assert any(s.name == "tools/call hello" for s in spans)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
