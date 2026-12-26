---
title: "主要变更"
outline: 2
prev: false
next: false
editLink: false
---

# 主要变更

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/changelog.mdx)

> Key Changes
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本文列出模型上下文协议自上一版 2025-11-25 以来的变化。

[协议规范总览](/mcp/zh/specification/2025-11-25/overview)

<details class="mcp-en"><summary>英文对照</summary><p>This document lists changes made to the Model Context Protocol (MCP) specification since the previous revision, 2025-11-25.</p></details>

## 主要变更

1. 移除协议级会话和 Streamable HTTP 的 `Mcp-Session-Id` 头。`tools/list`、`resources/list` 和 `prompts/list` 的结果不再因连接不同而变化。需要跨调用保留状态时，由服务器生成显式句柄，客户端通过普通工具参数回传。

[SEP-2567](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2567)

<details class="mcp-en"><summary>英文对照</summary><p>1. Remove protocol-level sessions and the &#96;Mcp-Session-Id&#96; header from the Streamable HTTP transport. List endpoints (&#96;tools/list&#96;, &#96;resources/list&#96;, &#96;prompts/list&#96;) no longer vary per-connection. Servers that need cross-call state use explicit, server-minted handles passed as ordinary tool arguments (SEP-2567).</p></details>

2. MCP 改为无状态协议。移除 `initialize` 与 `notifications/initialized` 握手。每个请求在 `_meta` 内声明 `io.modelcontextprotocol/protocolVersion` 和 `io.modelcontextprotocol/clientCapabilities`。客户端应该逐请求提供 `io.modelcontextprotocol/clientInfo`，服务器应该在每个结果的元数据中提供 `io.modelcontextprotocol/serverInfo`。版本不匹配时返回 `UnsupportedProtocolVersionError`。

[SEP-2575](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2575)

<details class="mcp-en"><summary>英文对照</summary><p>2. Make MCP stateless: remove the &#96;initialize&#96;/&#96;notifications/initialized&#96; handshake. Every request now carries its protocol version and client capabilities in &#96;_meta&#96; (&#96;io.modelcontextprotocol/protocolVersion&#96;, &#96;io.modelcontextprotocol/clientCapabilities&#96;). Clients SHOULD identify themselves on each request (&#96;io.modelcontextprotocol/clientInfo&#96;), and servers SHOULD identify themselves in each result's &#96;_meta&#96; (&#96;io.modelcontextprotocol/serverInfo&#96;). Version mismatches return &#96;UnsupportedProtocolVersionError&#96; (SEP-2575).</p></details>

3. 新增 `server/discover`。服务器必须实现该 RPC，声明支持的版本、能力及自身身份。客户端可预先调用它来选择协议版本，或通过 stdio 探测向后兼容性。

[SEP-2575](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2575)

<details class="mcp-en"><summary>英文对照</summary><p>3. Add &#96;server/discover&#96;: servers MUST implement this RPC to advertise their supported protocol versions, capabilities, and identity. Clients MAY call it before any other request for up-front version selection, or use it as a backward-compatibility probe on STDIO (SEP-2575).</p></details>

4. 用 `subscriptions/listen` 取代 HTTP GET 端点和 `resources/subscribe`、`resources/unsubscribe`。客户端用一次长期运行的 POST 响应流接收所选通知，包括 `toolsListChanged`、`promptsListChanged`、`resourcesListChanged` 和 `resourceSubscriptions`。服务器确认订阅，并用 `io.modelcontextprotocol/subscriptionId` 标识通知。`notifications/progress` 和 `notifications/message` 仍沿原请求的响应流发送。

[SEP-2575](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2575)

<details class="mcp-en"><summary>英文对照</summary><p>4. Replace the HTTP GET endpoint and &#96;resources/subscribe&#96;/&#96;resources/unsubscribe&#96; with &#96;subscriptions/listen&#96;: a single long-lived POST-response stream for opted-in server-to-client change notifications. Clients opt in to specific types (&#96;toolsListChanged&#96;, &#96;promptsListChanged&#96;, &#96;resourcesListChanged&#96;, &#96;resourceSubscriptions&#96;); the server acknowledges and tags notifications with &#96;io.modelcontextprotocol/subscriptionId&#96;. Request-scoped notifications such as &#96;notifications/progress&#96; and &#96;notifications/message&#96; continue to flow on the response stream of the request they relate to, not the &#96;subscriptions/listen&#96; stream (SEP-2575).</p></details>

5. 移除 `ping`、`logging/setLevel`、`notifications/roots/list_changed`。现在通过 `_meta` 中的 `io.modelcontextprotocol/logLevel` 为每个请求指定日志级别。没有指定时，服务器不得为该请求发送 `notifications/message`。

[SEP-2575](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2575)

<details class="mcp-en"><summary>英文对照</summary><p>5. Remove &#96;ping&#96;, &#96;logging/setLevel&#96;, and &#96;notifications/roots/list_changed&#96;. Log level is now set per-request via &#96;io.modelcontextprotocol/logLevel&#96; in &#96;_meta&#96;; servers MUST NOT emit &#96;notifications/message&#96; for requests that did not include this field (SEP-2575).</p></details>

6. 实验性的任务机制从核心协议移至官方扩展 `io.modelcontextprotocol/tasks`。新设计用 `tasks/get` 轮询代替阻塞式 `tasks/result`，新增 `tasks/update` 供客户端提供输入，并移除 `tasks/list`。服务器可直接返回任务句柄，无须客户端在每次请求时单独选择启用。

[SEP-2663](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2663)

<details class="mcp-en"><summary>英文对照</summary><p>6. Move experimental tasks out of the core protocol and into an official extension (&#96;io.modelcontextprotocol/tasks&#96;). The redesigned extension replaces the blocking &#96;tasks/result&#96; method with polling via &#96;tasks/get&#96; and a new &#96;tasks/update&#96; for client-to-server input, removes &#96;tasks/list&#96;, and allows servers to return task handles unsolicited without per-request opt-in (SEP-2663).</p></details>

7. 多轮往返请求（MRTR）取代服务端主动发出 `roots/list`、`sampling/createMessage`、`elicitation/create` 等请求的做法。服务器返回 `resultType` 为 `input_required` 的 `InputRequiredResult`，通过 `inputRequests` 请求补充信息。客户端重试原请求并在 `inputResponses` 中提供所需信息。

[SEP-2322](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2322)

<details class="mcp-en"><summary>英文对照</summary><p>7. Multi Round-Trip Requests (MRTR) pattern introduced which replaces the previous approach of sending server-initiated requests, such as &#96;roots/list&#96;, &#96;sampling/createMessage&#96;, or &#96;elicitation/create&#96;. Servers return an &#96;InputRequiredResult&#96; (&#96;resultType: "input_required"&#96;) whose &#96;inputRequests&#96; field carries the requests for the additional information needed to process the request. Clients respond with &#96;inputResponses&#96; on a retry of the original request providing the requested information. (SEP-2322).</p></details>

8. 所有结果必须包含 `resultType`。普通结果取值 `complete`，多轮交互中的中间结果取值 `input_required`。处理旧版服务返回的缺少该字段的结果时，客户端必须按 `complete` 处理。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr) · [SEP-2322](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2322)

<details class="mcp-en"><summary>英文对照</summary><p>8. All results now carry a required &#96;resultType&#96; field: &#96;"complete"&#96; for ordinary results and &#96;"input_required"&#96; for multi round-trip request interim results. Clients MUST treat results from earlier-protocol servers that omit the field as &#96;"complete"&#96; (SEP-2322).</p></details>

9. Streamable HTTP 不再支持 SSE 断流续传和消息重投，移除 `Last-Event-ID` 与 SSE 事件 ID。响应流中断会丢失进行中的请求。客户端必须使用新请求 ID 重新发起请求。

[SEP-2575](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2575)

<details class="mcp-en"><summary>英文对照</summary><p>9. Remove SSE stream resumability and message redelivery (the &#96;Last-Event-ID&#96; header and SSE event IDs) from the Streamable HTTP transport. A broken response stream loses the in-flight request; clients MUST re-issue it as a new request with a new request ID (SEP-2575).</p></details>

## 其他变更

1. 在 `ClientCapabilities`、`ServerCapabilities` 中加入 `extensions`，支持核心协议之外的可选扩展。

[扩展概览](/mcp/zh/extensions/overview)

<details class="mcp-en"><summary>英文对照</summary><p>1. Add &#96;extensions&#96; field to &#96;ClientCapabilities&#96; and &#96;ServerCapabilities&#96; to support optional extensions beyond the core protocol.</p></details>

2. 记录通过 `_meta` 中的 `traceparent`、`tracestate`、`baggage` 传播 OpenTelemetry 追踪上下文的约定。

[SEP-414](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/414)

<details class="mcp-en"><summary>英文对照</summary><p>2. Document OpenTelemetry trace context propagation conventions for &#96;_meta&#96; keys (&#96;traceparent&#96;, &#96;tracestate&#96;, &#96;baggage&#96;) (SEP-414).</p></details>

3. 服务器应该按确定的顺序返回 `tools/list` 中的工具，以便客户端缓存并提高大语言模型提示缓存的命中率。

<details class="mcp-en"><summary>英文对照</summary><p>3. Servers SHOULD return tools from &#96;tools/list&#96; in a deterministic order to enable client-side caching and improve LLM prompt cache hit rates.</p></details>

4. 对 Streamable HTTP 的 POST 请求规定标准请求头 `Mcp-Method` 和适用时的 `Mcp-Name`，支持用 `x-mcp-header` 将工具参数映射为自定义头。

[SEP-2243](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2243)

<details class="mcp-en"><summary>英文对照</summary><p>4. Require standard MCP request headers (&#96;Mcp-Method&#96;, &#96;Mcp-Name&#96;) on Streamable HTTP POST requests, and add support for custom headers from tool parameters via &#96;x-mcp-header&#96; (SEP-2243).</p></details>

5. `server/discover`、`tools/list`、`prompts/list`、`resources/list`、`resources/read` 和 `resources/templates/list` 的可缓存结果必须通过 `CacheableResult` 提供 `ttlMs` 与 `cacheScope`。前者以毫秒表示建议的新鲜期，便于减少轮询。后者为 `public` 或 `private`，控制共享中间层是否可以缓存。二者与已有的变更通知配合使用。

[SEP-2549](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2549) · [PR \#2855](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2855)

<details class="mcp-en"><summary>英文对照</summary><p>5. Require &#96;ttlMs&#96; and &#96;cacheScope&#96; fields on results returned by &#96;server/discover&#96;, &#96;tools/list&#96;, &#96;prompts/list&#96;, &#96;resources/list&#96;, &#96;resources/read&#96;, and &#96;resources/templates/list&#96; via a new &#96;CacheableResult&#96; interface. &#96;ttlMs&#96; is a freshness hint (in milliseconds) allowing clients to cache responses and reduce polling; &#96;cacheScope&#96; (&#96;"public"&#96; or &#96;"private"&#96;) controls whether shared intermediaries may cache the response. Both fields complement existing &#96;listChanged&#96; notifications (SEP-2549, PR #2855).</p></details>

6. 资源不存在时的错误码从 `-32002` 改成 `-32602`（无效参数），与 JSON-RPC 规范保持一致。

[SEP-2164](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2164)

<details class="mcp-en"><summary>英文对照</summary><p>6. Change resource not found error code from &#96;-32002&#96; to &#96;-32602&#96; (Invalid Params) to align with JSON-RPC specification (SEP-2164).</p></details>

7. 授权服务器应该按照 RFC 9207 在授权响应中加入 `iss`。若该参数存在，MCP 客户端必须在兑换授权码前核对它与记录的发行方是否一致。

[RFC 9207](https://datatracker.ietf.org/doc/html/rfc9207) · [SEP-2468](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2468)

<details class="mcp-en"><summary>英文对照</summary><p>7. Authorization servers SHOULD include the &#96;iss&#96; parameter in authorization responses per RFC 9207, and MCP clients MUST validate a present &#96;iss&#96; against the recorded issuer before redeeming the authorization code (SEP-2468).</p></details>

8. 动态注册客户端时，MCP 客户端必须指定合适的 `application_type`，以免和 OpenID Connect 的重定向 URI 要求冲突。

[SEP-837](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/837)

<details class="mcp-en"><summary>英文对照</summary><p>8. Require MCP clients to specify an appropriate &#96;application_type&#96; during Dynamic Client Registration to avoid OpenID Connect redirect URI conflicts (SEP-837).</p></details>

9. 客户端凭据与签发凭据的授权服务器绑定。持久化存储必须按发行方标识分隔。不得跨授权服务器复用。授权服务器变化后必须重新注册。

[SEP-2352](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2352)

<details class="mcp-en"><summary>英文对照</summary><p>9. Clarify that client credentials are bound to the authorization server that issued them: clients MUST key persisted credentials by the issuer identifier, MUST NOT reuse them with a different authorization server, and MUST re-register when the authorization server changes (SEP-2352).</p></details>

10. `inputSchema` 和 `outputSchema` 可使用 JSON Schema 2020-12 的任意关键字。`structuredContent` 可为任意 JSON 值。明确了 `$ref` 的解析要求和组合关键字的资源限制。

[SEP-2106](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2106)

<details class="mcp-en"><summary>英文对照</summary><p>10. Loosen &#96;inputSchema&#96; and &#96;outputSchema&#96; to allow any JSON Schema 2020-12 keywords, and &#96;structuredContent&#96; to allow any JSON value. Add &#96;$ref&#96; resolution requirements and composition-keyword resource bounds (SEP-2106).</p></details>

11. 移除 2025-11-25 新增的 `notifications/elicitation/complete` 以及 URL 征询中的 `elicitationId`。多轮请求下，客户端通过重试获知带外交互结果。服务器如需关联多轮征询，可将自己的标识编码到 `requestState` 中。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>11. Remove the &#96;notifications/elicitation/complete&#96; notification and the &#96;elicitationId&#96; field of URL mode elicitation requests, both introduced in &#96;2025-11-25&#96;. Under the Multi Round-Trip Requests pattern, the client learns the outcome of an out-of-band interaction by retrying the original request, so a server-initiated completion signal — and the identifier used to correlate it — no longer fit the protocol. Servers needing to correlate an elicitation across retries encode their own identifier in &#96;requestState&#96;.</p></details>

12. 新增错误码分配策略。`-32000` 至 `-32019` 保留给具体实现，已有 SDK 用法继续有效。`-32020` 至 `-32099` 留给 MCP 规范。早期草案中的 HeaderMismatch 从 -32001 改为 -32020，MissingRequiredClientCapability 从 -32003 改为 -32021，UnsupportedProtocolVersion 从 -32004 改为 -32022。此前只出现在传输文字说明中的 HeaderMismatchError 已写入 Schema。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>12. Define an error code allocation policy partitioning the JSON-RPC server-error range: &#96;-32000&#96; to &#96;-32019&#96; remains implementation-defined (existing SDK usage is grandfathered), &#96;-32020&#96; to &#96;-32099&#96; is reserved for the MCP specification. Renumber the error codes introduced in earlier drafts of this revision accordingly — &#96;HeaderMismatch&#96; &#96;-32001&#96; → &#96;-32020&#96;, &#96;MissingRequiredClientCapability&#96; &#96;-32003&#96; → &#96;-32021&#96;, &#96;UnsupportedProtocolVersion&#96; &#96;-32004&#96; → &#96;-32022&#96; — and add &#96;HeaderMismatchError&#96; to the schema, which previously existed only in transport prose.</p></details>

## 已弃用

以下功能仍属于规范，但已进入弃用期，未来计划移除。新实现不应再引入这些功能。完整清单见弃用功能登记表。

[功能生命周期与弃用](/mcp/zh/community/feature-lifecycle) · [已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>Features listed here remain part of the specification but are scheduled for removal under the feature lifecycle and deprecation policy. New implementations should not adopt them. The deprecated features registry tracks every feature currently in the Deprecated state.</p></details>

1. 弃用 Roots、Sampling、Logging。三者在弃用期内仍可使用。建议用工具参数、资源 URI 或服务器配置传递目录与文件，直接接入模型提供方 API 来替代采样，并使用 stderr（stdio）或 OpenTelemetry 记录日志。

[SEP-2577](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577)

<details class="mcp-en"><summary>英文对照</summary><p>1. Deprecate the Roots, Sampling, and Logging features (SEP-2577). These features remain fully functional during the deprecation window but new implementations should not add support for them. Suggested migrations: pass directories or files via tool parameters, resource URIs, or server configuration instead of Roots; integrate directly with LLM provider APIs instead of Sampling; log to &#96;stderr&#96; (stdio) or use OpenTelemetry instead of Logging.</p></details>

2. HTTP+SSE 从 2025-03-26 起已弃用，现在正式按功能生命周期政策归类。请迁移至 Streamable HTTP。

[SEP-2596](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2596) · [Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>2. Reclassify the HTTP+SSE transport (deprecated since protocol version &#96;2025-03-26&#96;) as Deprecated under the feature lifecycle policy (SEP-2596). Migrate to Streamable HTTP.</p></details>

3. 采样的 `includeContext` 选项 `thisServer` 和 `allServers` 自 2025-11-25 起已不建议使用，现在正式弃用。省略该字段或选用 `none`。这两个取值最迟会随采样功能一同移除。

[SEP-2596](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2596)

<details class="mcp-en"><summary>英文对照</summary><p>3. Reclassify the &#96;includeContext&#96; values &#96;"thisServer"&#96; and &#96;"allServers"&#96; (soft-deprecated since protocol version &#96;2025-11-25&#96;) as Deprecated (SEP-2596). Omit the field or use &#96;"none"&#96;; these values will be removed no later than the Sampling feature itself.</p></details>

4. OAuth 2.0 动态客户端注册（RFC 7591）进入弃用期。推荐使用客户端 ID 元数据文档。为兼容不支持元数据文档的授权服务器，仍可使用动态注册。

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591) · [客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration) · [PR \#2858](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2858)

<details class="mcp-en"><summary>英文对照</summary><p>4. Deprecate the OAuth 2.0 Dynamic Client Registration Protocol (RFC7591) as a client registration mechanism in favor of Client ID Metadata Documents (PR #2858). It remains available for backwards compatibility with authorization servers that do not support Client ID Metadata Documents.</p></details>

## 其他 Schema 变更

1. 修复 `schema.json`，正确反映 TypeScript 将 minimum、maximum、default 定义为 number 的事实。此前生成器使用 `--defaultNumberType integer`，错误地将它们限制为整数。

[PR\#2710](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2710)

<details class="mcp-en"><summary>英文对照</summary><p>1. &#96;schema.json&#96; now correctly reflects that the Typescript definition of minimum/maximum/default are &#96;number&#96;'s and not just &#96;integers&#96;. This was caused by running the generator using &#96;--defaultNumberType integer&#96; (PR#2710).</p></details>

## 治理与流程更新

1. 采用功能生命周期与弃用政策，定义活跃、已弃用、已移除三个状态，规定常规弃用期至少十二个月，并建立弃用清单。

[功能生命周期与弃用](/mcp/zh/community/feature-lifecycle) · [已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated) · [SEP-2596](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2596)

<details class="mcp-en"><summary>英文对照</summary><p>1. Adopt a specification feature lifecycle and deprecation policy defining the Active, Deprecated, and Removed feature states, a minimum twelve-month deprecation window, and a registry of deprecated features (SEP-2596).</p></details>

## 流程变更

1. 正式采用以 PR 为基础的 SEP 流程。提案以 Markdown 文件存放在 `seps/` 目录，编号来自 PR。流程也规定了提案支持人的职责以及如何用 PR 标签管理状态。

[SEP-1850](https://github.com/modelcontextprotocol/specification/pull/1850)

<details class="mcp-en"><summary>英文对照</summary><p>1. Formalize PR-based SEP workflow with markdown files in &#96;seps/&#96; directory, PR-derived numbering, sponsor responsibilities, and status management via PR labels (SEP-1850).</p></details>

## 完整变更记录

上一版至本版的完整差异可在 GitHub 查看。

[see GitHub](https://github.com/modelcontextprotocol/specification/compare/2025-11-25...2026-07-28)

<details class="mcp-en"><summary>英文对照</summary><p>For a complete list of all changes that have been made since the last protocol revision, see GitHub.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
