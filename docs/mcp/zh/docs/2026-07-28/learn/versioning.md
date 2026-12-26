---
title: "协议版本与演进"
outline: 2
prev: false
next: false
editLink: false
---

# 协议版本与演进

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/learn/versioning.mdx)

> Versioning
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议使用 `YYYY-MM-DD` 格式的字符串作为版本标识，表示最近一次引入不向后兼容变更的日期。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol uses string-based version identifiers following the format &#96;YYYY-MM-DD&#96;, to indicate the last date backwards incompatible changes were made.</p></details>

**提示**

只要变更保持向后兼容，更新协议时就不会更改版本号。这样既能逐步改进，也能保持互操作性。

<details class="mcp-en"><summary>英文对照</summary><p>The protocol version will _not_ be incremented when the protocol is updated, as long as the changes maintain backwards compatibility. This allows for incremental improvements while preserving interoperability.</p></details>

## 修订版本

每个修订版本可以标注为以下状态之一。

<details class="mcp-en"><summary>英文对照</summary><p>Revisions may be marked as:</p></details>

- Draft（草案）仍在制定中，尚不适合采用。

<details class="mcp-en"><summary>英文对照</summary><p>- Draft: in-progress specifications, not yet ready for consumption.</p></details>

- Current（当前版本）已可使用，后续仍可能包含向后兼容的改动。

<details class="mcp-en"><summary>英文对照</summary><p>- Current: the current protocol version, which is ready for use and may continue to receive backwards compatible changes.</p></details>

- Final（定稿）是已经完成的历史版本，不再修改。

<details class="mcp-en"><summary>英文对照</summary><p>- Final: past, complete specifications that will not be changed.</p></details>

当前的协议版本为 2026-07-28。

[协议规范总览](/mcp/zh/specification/2026-07-28/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The current protocol version is 2026-07-28.</p></details>

## 功能状态

依据功能生命周期与弃用政策，规范还可以把单项功能标为 Deprecated（已弃用）。它仍属于规范，但计划在以后移除。文档会给出迁移路径或说明无须迁移。弃用功能通常至少保留十二个月。若适用加速移除的例外条款，则至少保留九十天。满足条件后，才可在未来的修订版中将其标为 Removed（已移除）。

[功能生命周期与弃用](/mcp/zh/community/feature-lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Individual features of the specification may additionally be marked as Deprecated under the feature lifecycle and deprecation policy: the feature remains part of the specification, but is scheduled for removal. Deprecated features document a migration path (or state that none is required) and remain in the specification for at least twelve months, or at least ninety days under the policy's expedited-removal exception, before they become eligible for removal, after which they may be Removed in a future revision.</p></details>

目前处于弃用状态的功能列在弃用功能登记表中。

[已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>Features that are currently Deprecated are listed in the deprecated features registry.</p></details>

## 协议协商

每个请求通过 `_meta` 中的 `io.modelcontextprotocol/protocolVersion` 声明自己使用的协议版本。服务器单独决定接受还是拒绝这一请求。使用 Streamable HTTP 时，还需在 `MCP-Protocol-Version` 请求头中携带相同的值。客户端和服务器可以同时支持多个协议版本。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview) · [Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>Every request declares the protocol version it is using via the &#96;io.modelcontextprotocol/protocolVersion&#96; key in its &#96;_meta&#96; field, and the server accepts or rejects each request independently. On Streamable HTTP, the same value is also carried in the &#96;MCP-Protocol-Version&#96; header. Clients and servers MAY support multiple protocol versions simultaneously.</p></details>

如果服务器不支持请求的版本，就会返回 `UnsupportedProtocolVersionError` 并列出它支持的版本。客户端可以选择双方都支持的版本重试。找不到共同版本时，应向用户报告错误。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>If the server does not support the requested version, it responds with an &#96;UnsupportedProtocolVersionError&#96; listing the versions it does support. The client can then retry the request with a mutually supported version, or surface an error to the user if none exists.</p></details>

希望预先选择协议版本的客户端可以调用 `server/discover`。服务器必须实现这个 RPC，在一次响应中给出版本列表、能力和身份。客户端可以跳过这一步，直接发送业务请求，遇到版本错误再处理。

[服务发现](/mcp/zh/specification/2026-07-28/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>Clients that want to select a version up front can call &#96;server/discover&#96;, a mandatory RPC that returns the server's supported protocol versions, capabilities, and identity in a single request. Calling it is optional: a client is free to send any request directly and handle a version error if one comes back.</p></details>

要和通过握手建立连接的旧版实现（2025-11-25 及更早版本）互通，请参阅向后兼容说明。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>For interoperability with servers and clients that implement the handshake-based protocol revisions (&#96;2025-11-25&#96; and earlier), see Backward Compatibility.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
