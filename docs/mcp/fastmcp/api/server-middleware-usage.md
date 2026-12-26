---
title: "fastmcp.server.middleware.usage"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.usage

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-usage.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用户人均使用量度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Per-user, per-component usage metrics.</p></details>

<p v-pre>FastMCP 跨度已经为每个请求都携带了用户，工具，耐久和错误，但痕迹经常被采样，这使得它们成为使用计数的差劲来源。 <code>UsageMiddleware</code> 记录的事实与 OpenTelemetry 度量衡相同，独立于痕量采样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP's spans already carry the user, tool, latency and error for every request, but traces are often sampled, which makes them a poor source for usage counts. <code>UsageMiddleware</code> records the same facts as an OpenTelemetry metric, independently of trace sampling.</p></details>

## 类

### `UsageMiddleware`

<p v-pre>记录工具和即时使用作为 OpenTelemetry 度量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Record tool and prompt usage as an OpenTelemetry metric.</p></details>

<p v-pre>每一份 <code>tools/call</code> 和 <code>prompts/get</code> 请求都记录在 <code>mcp.server.operation.duration</code> 直方图上一次(秒)，仅次于 OpenTelemetry MCP 该度量的语义常规。 直方图的计数是调用次数，所以一个仪器回答"谁调用什么，多久调用，多久调用，多久调用失败".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each <code>tools/call</code> and <code>prompts/get</code> request is recorded once on the <code>mcp.server.operation.duration</code> histogram (seconds), following the OpenTelemetry MCP semantic conventions for that metric. The histogram's count is the number of calls, so one instrument answers "who called what, how often, how fast, and how often it failed".</p></details>

<p v-pre>每个数据点的属性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attributes on each data point:</p></details>

<p v-pre>- <code>mcp.method.name</code> : <code>tools/call</code> 或 <code>prompts/get</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp.method.name</code>: <code>tools/call</code> or <code>prompts/get</code></p></details>

<p v-pre>- <code>gen_ai.tool.name</code> 或 <code>gen_ai.prompt.name</code> :客户端要求的组件名称，因路由和访问失败而省略</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>gen_ai.tool.name</code> or <code>gen_ai.prompt.name</code>: the component name the client asked for, omitted for routing and access failures</p></details>

<p v-pre>- <code>gen_ai.operation.name</code> : <code>execute_tool</code> ，只使用工具调用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>gen_ai.operation.name</code>: <code>execute_tool</code>, on tool calls only</p></details>

<p v-pre>- <code>error.type</code> :仅在调用失败时才会出现。 A JSON-RPC 错误报告它的代码，错误工具结果报告 <code>tool_error</code> ，以及取消或超时请求报告 <code>cancelled</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>error.type</code>: present only when the call failed. A JSON-RPC error reports its code, an error tool result reports <code>tool_error</code>, and a cancelled or timed-out request reports <code>cancelled</code></p></details>

<p v-pre>- <code>rpc.status_code</code> : JSON-RPC 错误代码，当反应是 JSON-RPC 错误时。 公约中将客户错误归类为错误的代码，如 <code>-32602</code> ，此处报告，不 <code>error.type</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>rpc.status_code</code>: the JSON-RPC error code, when the response is a JSON-RPC error. Codes that the conventions classify as client errors, such as <code>-32602</code>, are reported here without <code>error.type</code></p></details>

<p v-pre>- <code>mcp.protocol.version</code> , <code>network.transport</code> , <code>network.protocol.name</code> 和 <code>network.protocol.version</code> :请求通过传输时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp.protocol.version</code>, <code>network.transport</code>, <code>network.protocol.name</code> and <code>network.protocol.version</code>: when the request came over a transport</p></details>

<p v-pre>- <code>fastmcp.server.name</code> :处理请求的服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fastmcp.server.name</code>: the server handling the request</p></details>

<p v-pre>- <code>enduser.pseudo.id</code> (默认) 或 <code>enduser.id</code> : 认证用户，当服务器有认证(见 <code>user_id</code> )时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>enduser.pseudo.id</code> (default) or <code>enduser.id</code>: the authenticated user, when the server has auth (see <code>user_id</code>)</p></details>

<p v-pre>持续时间从请求到达此中件直到结果返回，所以首先添加 <code>UsageMiddleware</code> ，然后处理错误和任何可以不拨打下一个处理器而回答的中件。 在这种情况下，期限接近于中间软件对公约的收发答复定义，错误分类与客户收到的响应相符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The duration runs from when the request reaches this middleware until the result returns to it, so add <code>UsageMiddleware</code> first, before error handling and any middleware that can answer without calling the next handler. In that position the duration comes as close as middleware can to the conventions' receipt-to-response definition, and the error classification matches the response the client receives.</p></details>

<p v-pre>FastMCP 仅依赖于 OpenTelemetry API，所以这个中间件在您与出口者配置一个 OpenTelemetry SDK <code>MeterProvider</code> 之前，不会记录任何内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP depends only on the OpenTelemetry API, so this middleware records nothing until you configure an OpenTelemetry SDK <code>MeterProvider</code> with an exporter.</p></details>

<p v-pre>后台任务测量提交，而不是最终执行或失败。 安全续作分别请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks measure submission, not eventual execution or failure. Guard continuations count as separate requests.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>user_id</code> :如何报告认证用户。 <code>"hashed"</code> (默认) 将一个按键的SHA-256摘要报告为 <code>enduser.pseudo.id</code> ，因此用户可以分组使用，而无需输出身份本身。 <code>"raw"</code> 将符号主体(或客户端ID)报告为 <code>enduser.id</code> . <code>"omit"</code> 报告没有用户属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>user_id</code>: How to report the authenticated user. <code>"hashed"</code> (default) reports a keyed SHA-256 digest as <code>enduser.pseudo.id</code>, so usage can be grouped per user without exporting the identity itself. <code>"raw"</code> reports the token subject (or client ID) as <code>enduser.id</code>. <code>"omit"</code> reports no user attribute.</p></details>

<p v-pre>- <code>user_id_salt</code> : <code>"hashed"</code> 文摘的秘密密钥。 <code>user_id="hashed"</code> 需要时，因为可以重编和匹配电子邮件地址等已知标识符的未键化摘要。 被忽略了 <code>"raw"</code> 和 <code>"omit"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>user_id_salt</code>: Secret key for the <code>"hashed"</code> digest. Required when <code>user_id="hashed"</code>, because an unkeyed digest of a known identifier such as an email address can be recomputed and matched. Ignored for <code>"raw"</code> and <code>"omit"</code>.</p></details>

<p v-pre>- <code>meter_provider</code> :供使用的计量提供者。 默认为全球提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meter_provider</code>: Meter provider to use. Defaults to the global provider.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_call_tool`

`python`

<pre v-pre><code>on_call_tool(self, context: MiddlewareContext[mt.CallToolRequestParams], call_next: CallNext[mt.CallToolRequestParams, ToolResult]) -&gt; ToolResult</code></pre>

#### `on_get_prompt`

`python`

<pre v-pre><code>on_get_prompt(self, context: MiddlewareContext[mt.GetPromptRequestParams], call_next: CallNext[mt.GetPromptRequestParams, PromptResult]) -&gt; PromptResult</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
