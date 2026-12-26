---
title: "主要变更"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 主要变更

[译文目录](/mcp/official)　/　2025-06-18 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-06-18/changelog.mdx)

> Key Changes
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本文件列出自上次修订以来对 模型上下文协议 ( MCP \])规范所作的修改， 2025-03-26 .

[协议规范总览](/mcp/zh/specification/2025-03-26/overview)

<details class="mcp-en"><summary>英文对照</summary><p>This document lists changes made to the Model Context Protocol (MCP) specification since the previous revision, 2025-03-26.</p></details>

## 主要变更

1. 删除对 JSON-RPC 批量的支持(PR\# 416)

[batching](https://www.jsonrpc.org/specification#batch) · [\#416](https://github.com/modelcontextprotocol/specification/pull/416)

<details class="mcp-en"><summary>英文对照</summary><p>1. Remove support for JSON-RPC batching (PR #416)</p></details>

2. 添加结构化工具输出支持( PR\# 371)

[工具（Tools）](/mcp/zh/specification/2025-06-18/server/tools) · [\#371](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/371)

<details class="mcp-en"><summary>英文对照</summary><p>2. Add support for structured tool output (PR #371)</p></details>

3. 把 MCP 服务器分类为 OAuth 资源服务器，添加受保护的资源元数据以发现相应的授权服务器。 (PR\# 338)

[授权](/mcp/zh/specification/2025-06-18/basic/authorization) · [\#338](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/338)

<details class="mcp-en"><summary>英文对照</summary><p>3. Classify MCP servers as OAuth Resource Servers, adding protected resource metadata to discover the corresponding Authorization server. (PR #338)</p></details>

4. 要求 MCP 客户端执行 RFC 8707 中所述的资源指标，防止恶意服务器获得访问令牌。(PR\#734).

[RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html) · [\#734](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/734)

<details class="mcp-en"><summary>英文对照</summary><p>4. Require MCP clients to implement Resource Indicators as described in RFC 8707 to prevent malicious servers from obtaining access tokens. (PR #734)</p></details>

5. 澄清安全考虑和最佳做法，说明授权范围以及新的安全最佳做法网页。

[授权](/mcp/zh/specification/2025-06-18/basic/authorization) · [security best practices page](https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>5. Clarify security considerations and best practices in the authorization spec and in a new security best practices page.</p></details>

6. 添加对引出的支持，使服务器能够在互动过程中请求用户提供更多信息。(PR\#382)

[向用户征询信息（Elicitation）](/mcp/zh/specification/2025-06-18/client/elicitation) · [\#382](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/382)

<details class="mcp-en"><summary>英文对照</summary><p>6. Add support for elicitation, enabling servers to request additional information from users during interactions. (PR #382)</p></details>

7. 在工具调用结果中添加对资源链接的支持。 (PR\# 603)

[工具（Tools）](/mcp/zh/specification/2025-06-18/server/tools) · [\#603](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/603)

<details class="mcp-en"><summary>英文对照</summary><p>7. Add support for resource links in tool call results. (PR #603)</p></details>

8. 要求谈判协议版本在使用HTTP(PR\#548)时，通过 `MCP-Protocol-Version` 标题在后续请求中指定。

[传输协议](/mcp/zh/specification/2025-06-18/basic/transports) · [\#548](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/548)

<details class="mcp-en"><summary>英文对照</summary><p>8. Require negotiated protocol version to be specified via &#96;MCP-Protocol-Version&#96; header in subsequent requests when using HTTP (PR #548).</p></details>

9. 在生命周期操作中将 应该 改为 必须

[生命周期](/mcp/zh/specification/2025-06-18/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>9. Change SHOULD to MUST in Lifecycle Operation</p></details>

## 其他 Schema 变更

1. 在额外的接口类型(PR\#710)中添加 `_meta` 字段，并指定适当的使用。

[\#710](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/710) · [基础协议概览](/mcp/zh/specification/2025-06-18/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>1. Add &#96;_meta&#96; field to additional interface types (PR #710), and specify proper usage.</p></details>

2. 添加 `context` 字段为 `CompletionRequest` ，规定完成请求包含先前解析的变量(PR\#598).

[\#598](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/598)

<details class="mcp-en"><summary>英文对照</summary><p>2. Add &#96;context&#96; field to &#96;CompletionRequest&#96;, providing for completion requests to include previously-resolved variables (PR #598).</p></details>

3. 添加 `title` 用于方便人类的显示名称的字段，这样 `name` 就可以用作程序标识符(PR\#663).

[\#663](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/663)

<details class="mcp-en"><summary>英文对照</summary><p>3. Add &#96;title&#96; field for human-friendly display names, so that &#96;name&#96; can be used as a programmatic identifier (PR #663)</p></details>

## 完整变更记录

上一版至本版的完整差异可在 GitHub 查看。

[see GitHub](https://github.com/modelcontextprotocol/specification/compare/2025-03-26...2025-06-18)

<details class="mcp-en"><summary>英文对照</summary><p>For a complete list of all changes that have been made since the last protocol revision, see GitHub.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
