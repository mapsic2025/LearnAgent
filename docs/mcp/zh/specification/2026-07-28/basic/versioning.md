---
title: "版本选择与向后兼容"
outline: 2
prev: false
next: false
editLink: false
---

# 版本选择与向后兼容

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/versioning.mdx)

> Versioning and Compatibility
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本页说明客户端与服务器如何就通信规则达成一致，包括逐请求声明协议版本、通过能力协商可选扩展，以及与使用初始化握手的历史版本互通。

<details class="mcp-en"><summary>英文对照</summary><p>This page defines how a client and server agree on what they are speaking: the protocol version, declared on every request; optional extensions, negotiated through capabilities; and interoperability with earlier, handshake-based protocol revisions.</p></details>

新协议没有协商握手。每个请求都声明自己的协议版本，服务器独立决定是否接受该请求。

<details class="mcp-en"><summary>英文对照</summary><p>There is no negotiation handshake. Every request carries its protocol version, and the server accepts or rejects each request independently:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: request (with `_meta`)&#10;    alt server supports requested version&#10;        Server--&gt;&gt;Client: result&#10;    else version unsupported&#10;        Server--&gt;&gt;Client: UnsupportedProtocolVersionError&#10;        Note over Client,Server: Client retries with a mutually supported version&#10;    end</code></pre>

## 术语

下列术语用于说明不同协议修订版之间的互操作性。

<details class="mcp-en"><summary>英文对照</summary><p>This page uses the following terms for interoperability across protocol revisions:</p></details>

- 现代协议（Modern）通过每次请求的元数据传递版本、身份与能力，指 2026-07-28 及以后的版本。

<details class="mcp-en"><summary>英文对照</summary><p>- Modern: protocol versions that convey version, identity, and capabilities as per-request metadata (revision &#96;2026-07-28&#96; and later).</p></details>

- 旧版协议（Legacy）通过 `initialize` 握手建立会话，指 2025-11-25 及以前的版本。

<details class="mcp-en"><summary>英文对照</summary><p>- Legacy: protocol versions that establish a session with an &#96;initialize&#96; handshake (&#96;2025-11-25&#96; and earlier).</p></details>

- 双栈实现（Dual-era）同时支持两种协议机制。

<details class="mcp-en"><summary>英文对照</summary><p>- Dual-era: an implementation that supports both modern and legacy versions.</p></details>

## 协议版本协商

每个请求都在 `_meta` 中声明使用的协议版本。通过 HTTP 传输时，`MCP-Protocol-Version` 请求头也要携带此版本。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview) · [Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>Every request declares the protocol version it is using in its &#96;_meta&#96; field. On HTTP, this is also carried in the &#96;MCP-Protocol-Version&#96; header.</p></details>

无论是服务器不知道这一版本，还是知道但选择不提供支持，都必须返回 `UnsupportedProtocolVersionError`，列出支持的版本。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>If the server does not implement the requested version (whether the version is unknown to the server, or is a known version the server has chosen not to support), it MUST respond with an &#96;UnsupportedProtocolVersionError&#96; listing the versions it does support:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "error": {&#10;    "code": -32022,&#10;    "message": "Unsupported protocol version",&#10;    "data": {&#10;      "supported": ["2026-07-28", "2025-11-25"],&#10;      "requested": "1900-01-01"&#10;    }&#10;  }&#10;}</code></pre>

客户端应该从 `supported` 列表中选择双方都支持的版本并重试。如果没有共同版本，就向用户报告错误。

<details class="mcp-en"><summary>英文对照</summary><p>The client SHOULD select a mutually supported version from the &#96;supported&#96; list and retry the request, or surface an error to the user if no compatible version exists.</p></details>

服务器必须实现 `server/discover`。客户端可以在发送其他请求前用它了解服务器支持的版本，也可以直接调用任意 RPC，在遇到 `UnsupportedProtocolVersionError` 时处理版本不兼容的情况。

[服务发现](/mcp/zh/specification/2026-07-28/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST implement &#96;server/discover&#96;. Clients MAY call it before sending any other requests to learn the server's supported versions up front, but are not required to: a client is free to invoke any RPC inline and handle &#96;UnsupportedProtocolVersionError&#96; if its preferred version is not supported.</p></details>

## 扩展协商

双方可以协商核心协议之外的可选扩展。能力对象的 `extensions` 字段把扩展标识符映射到相应配置。扩展标识符必须符合 `_meta` 键的命名规则，且必须带前缀。

[扩展概览](/mcp/zh/extensions/overview) · [基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers can negotiate support for optional extensions beyond the core protocol. Extensions are advertised in the &#96;extensions&#96; field of capabilities, which is a map of extension identifiers to per-extension settings objects. Extension identifiers MUST follow the &#96;_meta&#96; key naming rules, with a mandatory prefix.</p></details>

下例中客户端声明支持标识符为 `io.modelcontextprotocol/ui` 的 MCP Apps 扩展。

[MCP Apps 概览](/mcp/zh/extensions/apps/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The following is an example of a client that advertises the MCP Apps extension identified as &#96;io.modelcontextprotocol/ui&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "_meta": {&#10;    "io.modelcontextprotocol/clientCapabilities": {&#10;      "extensions": {&#10;        "io.modelcontextprotocol/ui": {&#10;          "mimeTypes": ["text/html;profile=mcp-app"]&#10;        }&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

下例中服务器在 `server/discover` 结果里声明支持标识符为 `io.modelcontextprotocol/tasks` 的任务扩展。

[任务扩展](/mcp/zh/extensions/tasks/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The following is an example of a server that advertises the Tasks extension identified as &#96;io.modelcontextprotocol/tasks&#96; in its &#96;server/discover&#96; result:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "tools": {},&#10;    "extensions": {&#10;      "io.modelcontextprotocol/tasks": {}&#10;    }&#10;  }&#10;}</code></pre>

各扩展自行定义配置对象的结构。空对象表示支持该扩展，无须额外配置。

<details class="mcp-en"><summary>英文对照</summary><p>Each extension specifies the schema of its settings object; an empty object indicates support with no additional settings.</p></details>

如果只有一方支持某个扩展，支持方必须退回核心协议行为，或者以适当的错误拒绝请求。扩展文档应该说明预期的回退行为。

<details class="mcp-en"><summary>英文对照</summary><p>If one party supports an extension but the other does not, the supporting party MUST either revert to core protocol behavior or reject the request with an appropriate error. Extensions SHOULD document their expected fallback behavior.</p></details>

## 与依赖初始化握手的版本互通

若需要同时支持期待 `initialize` 握手的旧客户端与逐请求提供元数据的新客户端，服务器可以实现这两种行为。

[legacy](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning#terminology) · [modern](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning#terminology)

<details class="mcp-en"><summary>英文对照</summary><p>A server that wishes to support both legacy clients (which expect an &#96;initialize&#96; handshake) and modern clients (which use per-request metadata) MAY implement both behaviors.</p></details>

需要兼容两类服务器的客户端，应依照相应传输规范确定对端支持哪种机制。

<details class="mcp-en"><summary>英文对照</summary><p>A client that needs to interoperate with both kinds of servers detects the server's era with transport-specific mechanics, specified in the binding pages:</p></details>

- stdio 使用 `server/discover` 探测。收到不能识别为现代协议错误的其他错误时，回退到旧版流程。

[标准输入输出（stdio）](/mcp/zh/specification/2026-07-28/basic/transports/stdio)

<details class="mcp-en"><summary>英文对照</summary><p>- stdio: probe with &#96;server/discover&#96; and fall back on any error that is not a recognized modern error.</p></details>

- Streamable HTTP 先尝试现代请求。若收到 `400 Bad Request`，在回退前先检查响应体。

[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>- Streamable HTTP: attempt a modern request and inspect the body of a &#96;400 Bad Request&#96; before falling back.</p></details>

两种传输下，只要能识别出现代 JSON-RPC 错误（例如 `UnsupportedProtocolVersionError`），就表明对端支持现代协议。此时应改用受支持的版本重试。其他探测失败情况按旧服务器处理。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>In both cases, a recognized modern JSON-RPC error (such as &#96;UnsupportedProtocolVersionError&#96;) identifies a modern server: the client retries with a supported version rather than falling back. Anything else identifies a legacy server.</p></details>

这个判断属于服务器本身。客户端应该在服务器进程（stdio）或源站（HTTP）的生命周期内缓存判断结果。相同配置重启后也可复用缓存。如果事实与缓存不符，就重新探测。

<details class="mcp-en"><summary>英文对照</summary><p>The era determination is a property of the server, not of an individual request. Clients SHOULD cache the result for the lifetime of the server process (stdio) or origin (HTTP), and MAY persist it across restarts of the same server configuration, re-probing if the cached assumption later fails.</p></details>

对于通过任何传输收到的 `initialize` 请求，只支持现代协议的服务器应该在返回错误时列出支持的版本。旧客户端无法主动迁移到新协议，这条错误可能是它能呈现给用户的唯一诊断信息。

[modern](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning#terminology)

<details class="mcp-en"><summary>英文对照</summary><p>A server that supports only modern versions SHOULD name the protocol versions it supports in any error it returns to an &#96;initialize&#96; request, on any transport: legacy clients have no fall-forward mechanism, and this message may be the only diagnostic they can surface to users.</p></details>

### 兼容性矩阵

下表汇总各类客户端与服务器组合的预期行为。

<details class="mcp-en"><summary>英文对照</summary><p>The following matrix summarizes the expected outcome of every combination of client and server era:</p></details>

| 客户端<br><small>Client</small> | 服务器<br><small>Server</small> | 结果<br><small>Outcome</small> |
| --- | --- | --- |
| 现代协议<br><small>Modern</small> | 现代协议<br><small>Modern</small> | 兼容。客户端可跳过发现。版本不匹配时按错误中返回的列表选择双方支持的版本重试。<br><small>Works. server/discover is optional; version mismatches surface as UnsupportedProtocolVersionError and the client retries with a mutually supported version.</small> |
| 现代协议<br><small>Modern</small> | 旧版协议<br><small>Legacy</small> | 不兼容。旧服务器可能拒绝请求、保持沉默，或按旧语义处理有歧义的方法。stdio 客户端应该先探测 server/discover，再给出明确错误。<br><small>Fails. The server may reject the request with an implementation-defined error, stay silent, or even process an era-ambiguous method under legacy semantics. On stdio, clients SHOULD send server/discover first to fail deterministically; the client then surfaces an actionable error to the user.</small> |
| 现代协议<br><small>Modern</small> | 双栈<br><small>Dual-era</small> | 兼容。可跳过发现。服务器按请求指定的版本以无状态方式处理，版本不支持时返回相应错误。<br><small>Works. server/discover is optional; version mismatches surface as UnsupportedProtocolVersionError and the client retries with a mutually supported version. The server serves the client statelessly according to that version.</small> |
| 双栈<br><small>Dual-era</small> | 现代协议<br><small>Modern</small> | 兼容。stdio 的发现结果或现代版本错误能够识别服务器。HTTP 首次请求成功或返回现代错误时均沿用现代协议。<br><small>Works. The stdio probe returns a DiscoverResult (or UnsupportedProtocolVersionError); on HTTP, the first modern request succeeds or returns a modern error. The client stays modern.</small> |
| 双栈<br><small>Dual-era</small> | 旧版协议<br><small>Legacy</small> | 兼容。stdio 探测超时或收到非现代错误时转入旧握手。HTTP 收到不包含现代错误体的相关 4xx 时回退到 initialize，必要时再使用已弃用的 HTTP+SSE。<br><small>Works. stdio: the probe returns a non-modern error or times out, and the client falls back to initialize. HTTP: the modern request returns a 4xx without a recognized modern error body, and the client falls back to initialize (and possibly further to the deprecated HTTP+SSE transport).</small> |
| 双栈<br><small>Dual-era</small> | 双栈<br><small>Dual-era</small> | 兼容。双方有共同的现代协议版本时继续使用现代协议。<br><small>Works. The stdio probe returns a DiscoverResult (or UnsupportedProtocolVersionError); on HTTP, the first modern request succeeds or returns a modern error. If there is a mutually supported modern version, the client stays modern.</small> |
| 旧版协议<br><small>Legacy</small> | 现代协议<br><small>Modern</small> | 不兼容。stdio 下服务器拒绝 initialize，具体错误码由实现决定。HTTP 因缺少必要请求头而返回 400。旧式 HTTP+SSE 在最初的 GET 即失败。旧客户端无法主动改用新协议。<br><small>Fails. stdio: the server rejects initialize with a JSON-RPC error; the exact code is implementation-defined (initialize is an unknown method and the request also lacks the required _meta fields). HTTP: the request is missing the required headers and is rejected per server validation with 400 Bad Request (a client on the deprecated HTTP+SSE transport fails at its opening GET instead). Legacy clients have no fall-forward mechanism.</small><br>[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http) |
| 旧版协议<br><small>Legacy</small> | 双栈<br><small>Dual-era</small> | 兼容。服务器响应 initialize，并按协商的旧版本工作。<br><small>Works. The server answers initialize and serves the client according to the negotiated legacy revision.</small> |
| 旧版协议<br><small>Legacy</small> | 旧版协议<br><small>Legacy</small> | 依所用旧版规范运行，超出本版规范的范围。<br><small>Works according to the legacy revision; out of scope for this document.</small> |

双栈服务器根据客户端发起通信的方式选择行为。

<details class="mcp-en"><summary>英文对照</summary><p>A dual-era server selects its behavior from how the client opens:</p></details>

- 带有现代逐请求元数据 `_meta` 的请求，按所声明的版本无状态地处理。

<details class="mcp-en"><summary>英文对照</summary><p>- A request carrying modern per-request &#96;_meta&#96; is served statelessly according to this revision.</p></details>

- `initialize` 请求选用旧版语义。按协商出的版本，生效范围是 stdio 进程或 HTTP 会话。

<details class="mcp-en"><summary>英文对照</summary><p>- An &#96;initialize&#96; request selects legacy semantics, scoped to the stdio process (stdio) or the session (HTTP), as specified by the negotiated legacy protocol version.</p></details>

双栈服务器可以在同一端点或同一进程中并行支持两种协议机制。

<details class="mcp-en"><summary>英文对照</summary><p>A dual-era server MAY serve both eras concurrently on the same endpoint or process.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
