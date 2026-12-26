---
title: "主要变更"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 主要变更

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/changelog.mdx)

> Key Changes
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本文件列出自上次修订以来对 模型上下文协议 ( MCP \])规范所作的修改， 2025-06-18 .

[协议规范总览](/mcp/zh/specification/2025-06-18/overview)

<details class="mcp-en"><summary>英文对照</summary><p>This document lists changes made to the Model Context Protocol (MCP) specification since the previous revision, 2025-06-18.</p></details>

## 主要变更

1. 增强授权服务器发现，支持 OpenID Connect Discovery 1.0. (PR\#797)

[OpenID Connect Discovery 1.0](https://openid.net/specs/openid-connect-discovery-1_0.html) · [\#797](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/797)

<details class="mcp-en"><summary>英文对照</summary><p>1. Enhance authorization server discovery with support for OpenID Connect Discovery 1.0. (PR #797)</p></details>

2. 允许服务器将图标曝光为工具，资源，资源模板和提示的附加元数据( SEP -973).

[SEP-973](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/973)

<details class="mcp-en"><summary>英文对照</summary><p>2. Allow servers to expose icons as additional metadata for tools, resources, resource templates, and prompts (SEP-973).</p></details>

3. 通过 `WWW-Authenticate` ( SEP - 835)增强授权流量，并增加许可范围

[SEP-835](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/835)

<details class="mcp-en"><summary>英文对照</summary><p>3. Enhance authorization flows with incremental scope consent via &#96;WWW-Authenticate&#96; (SEP-835)</p></details>

4. 就工具名称提供指导( SEP -986)

[SEP-986](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1603)

<details class="mcp-en"><summary>英文对照</summary><p>4. Provide guidance on tool names (SEP-986)</p></details>

5. 更新 `ElicitResult` 和 `EnumSchema` ，使用更基于标准的方法和支持，标题为，无标题，单选，多选义( SEP - 1330).

[SEP-1330](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1330)

<details class="mcp-en"><summary>英文对照</summary><p>5. Update &#96;ElicitResult&#96; and &#96;EnumSchema&#96; to use a more standards-based approach and support titled, untitled, single-select, and multi-select enums (SEP-1330).</p></details>

6. 添加对 URL 模式引申的支持 ( SEP - 1036)

[向用户征询信息（Elicitation）](/mcp/zh/specification/2025-11-25/client/elicitation) · [SEP-1036](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/887)

<details class="mcp-en"><summary>英文对照</summary><p>6. Added support for URL mode elicitation (SEP-1036)</p></details>

7. 添加调用支持通过 `tools` 和 `toolChoice` 参数( SEP - 1577)进行采样的工具

[SEP-1577](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1577)

<details class="mcp-en"><summary>英文对照</summary><p>7. Add tool calling support to sampling via &#96;tools&#96; and &#96;toolChoice&#96; parameters (SEP-1577)</p></details>

8. 添加支持 OAuth 客户端ID元数据文档作为推荐客户端注册机制 ( SEP -991, PR\#1296)

[SEP-991](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/991) · [\#1296](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1296)

<details class="mcp-en"><summary>英文对照</summary><p>8. Add support for OAuth Client ID Metadata Documents as a recommended client registration mechanism (SEP-991, PR #1296)</p></details>

9. 增加实验性支持任务，以便能够通过投票和推迟结果检索跟踪持久请求( SEP -1686\]).

[任务](/mcp/zh/specification/2025-11-25/basic/utilities/tasks) · [SEP-1686](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1686)

<details class="mcp-en"><summary>英文对照</summary><p>9. Add experimental support for tasks to enable tracking durable requests with polling and deferred result retrieval (SEP-1686).</p></details>

## 其他变更

1. 澄清使用 stdio 传输的服务器可能对所有类型的记录使用stderr，而不仅仅是错误消息(PR\#670).

[\#670](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/670)

<details class="mcp-en"><summary>英文对照</summary><p>1. Clarify that servers using stdio transport may use stderr for all types of logging, not just error messages (PR #670).</p></details>

2. 将可选 `description` 字段添加到 `Implementation` 界面，与 MCP 注册服务器。json格式对齐，并在初始化期间提供人可读上下文。

<details class="mcp-en"><summary>英文对照</summary><p>2. Add optional &#96;description&#96; field to &#96;Implementation&#96; interface to align with MCP registry server.json format and provide human-readable context during initialization.</p></details>

3. 澄清服务器必须使用 HTTP 403 响应 Streamable HTTP 传输中无效源头的禁用(PR\#1439)。

[\#1439](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1439)

<details class="mcp-en"><summary>英文对照</summary><p>3. Clarify that servers must respond with HTTP 403 Forbidden for invalid Origin headers in Streamable HTTP transport. (PR #1439)</p></details>

4. 更新了《安保最佳做法指南》。

[参考链接](https://modelcontextprotocol.io/specification/draft/basic/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>4. Updated the Security Best Practices guidance.</p></details>

5. 澄清输入验证错误应当作为工具执行错误而不是协议错误返回，以便能够进行模型自更正( SEP -1303)。

[SEP-1303](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1303)

<details class="mcp-en"><summary>英文对照</summary><p>5. Clarify that input validation errors should be returned as Tool Execution Errors rather than Protocol Errors to enable model self-correction (SEP-1303).</p></details>

6. 支持民意测验SSE流，允许服务器随意断开( SEP -1699).

[SEP-1699](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1699)

<details class="mcp-en"><summary>英文对照</summary><p>6. Support polling SSE streams by allowing servers to disconnect at will (SEP-1699).</p></details>

7. 澄清 SEP - 1699: Get 溪流支持投票，无论溪流来源如何，总通过 GET 恢复，事件ID应编码溪流身份，断开包括服务器启动的关闭(问题\#1847).

[\#1847](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1847)

<details class="mcp-en"><summary>英文对照</summary><p>7. Clarify SEP-1699: GET streams support polling, resumption always via GET regardless of stream origin, event IDs should encode stream identity, disconnection includes server-initiated closure (Issue #1847).</p></details>

8. 对应 OAuth 2.0 保护资源元数据发现与 RFC 9728 ，使 `WWW-Authenticate` 头可选，倒置为 `.well-known` 端点( SEP - 985).

[SEP-985](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/985)

<details class="mcp-en"><summary>英文对照</summary><p>8. Align OAuth 2.0 Protected Resource Metadata discovery with RFC 9728, making &#96;WWW-Authenticate&#96; header optional with fallback to &#96;.well-known&#96; endpoint (SEP-985).</p></details>

9. 添加所有原始类型(字符串、数字、enum)中默认值的支持，用于诱导计划( SEP - 1034)。

[SEP-1034](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1034)

<details class="mcp-en"><summary>英文对照</summary><p>9. Add support for default values in all primitive types (string, number, enum) for elicitation schemas (SEP-1034).</p></details>

10. 建立 JSON Schema 2020-12作为 MCP schema定义的默认方言( SEP -1613).

[SEP-1613](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1613)

<details class="mcp-en"><summary>英文对照</summary><p>10. Establish JSON Schema 2020-12 as the default dialect for MCP schema definitions (SEP-1613).</p></details>

## 其他 Schema 变更

1. 将载荷从RPC方法定义中解析为独立的参数计划。 ( SEP - 1319, PR\# 1284)

[SEP-1319](https://github.com/modelcontextprotocol/specification/issues/1319) · [\#1284](https://github.com/modelcontextprotocol/specification/pull/1284)

<details class="mcp-en"><summary>英文对照</summary><p>1. Decouple request payloads from RPC method definitions into standalone parameter schemas. (SEP-1319, PR #1284)</p></details>

## 治理与流程更新

1. 正式化 模型上下文协议 治理结构( SEP -932\]).

[SEP-932](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/932)

<details class="mcp-en"><summary>英文对照</summary><p>1. Formalize Model Context Protocol governance structure (SEP-932).</p></details>

2. 为 MCP 社区制定共享的交流做法和准则( SEP -994)。

[SEP-994](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/994)

<details class="mcp-en"><summary>英文对照</summary><p>2. Establish shared communication practices and guidelines for the MCP community (SEP-994).</p></details>

3. 正式组建 MCP 治理工作组和利益小组( SEP -1302)。

[SEP-1302](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1302)

<details class="mcp-en"><summary>英文对照</summary><p>3. Formalize Working Groups and Interest Groups in MCP governance (SEP-1302).</p></details>

4. 建立SDK分级系统，明确要求特性支持和维护承诺( SEP - 1730)。

[SEP-1730](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1730)

<details class="mcp-en"><summary>英文对照</summary><p>4. Establish SDK tiering system with clear requirements for feature support and maintenance commitments (SEP-1730).</p></details>

## 完整变更记录

上一版至本版的完整差异可在 GitHub 查看。

[see GitHub](https://github.com/modelcontextprotocol/specification/compare/2025-06-18...2025-11-25)

<details class="mcp-en"><summary>英文对照</summary><p>For a complete list of all changes that have been made since the last protocol revision, see GitHub.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
