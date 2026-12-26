---
title: "主要变更"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 主要变更

[译文目录](/mcp/official)　/　2025-03-26 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-03-26/changelog.mdx)

> Key Changes
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本文件列出自上次修订以来对 模型上下文协议 ( MCP \])规范所作的修改， 2024-11-05 .

[协议规范总览](/mcp/zh/specification/2024-11-05/overview)

<details class="mcp-en"><summary>英文对照</summary><p>This document lists changes made to the Model Context Protocol (MCP) specification since the previous revision, 2024-11-05.</p></details>

## 主要变更

1. 增加了基于 OAuth 2.1 (PR\#133)的全面授权框架

[授权](/mcp/zh/specification/2025-03-26/basic/authorization) · [\#133](https://github.com/modelcontextprotocol/specification/pull/133)

<details class="mcp-en"><summary>英文对照</summary><p>1. Added a comprehensive authorization framework based on OAuth 2.1 (PR #133)</p></details>

1. 以更灵活的 Streamable HTTP 传输取代了之前的HTTP+SSE传输(PR\#206)

[传输协议](/mcp/zh/specification/2025-03-26/basic/transports) · [\#206](https://github.com/modelcontextprotocol/specification/pull/206)

<details class="mcp-en"><summary>英文对照</summary><p>1. Replaced the previous HTTP+SSE transport with a more flexible Streamable HTTP transport (PR #206)</p></details>

1. 添加支持 JSON-RPC 批量(PR\# 228)

[batching](https://www.jsonrpc.org/specification#batch) · [\#228](https://github.com/modelcontextprotocol/specification/pull/228)

<details class="mcp-en"><summary>英文对照</summary><p>1. Added support for JSON-RPC batching (PR #228)</p></details>

1. 添加了综合工具说明，以更好地描述工具行为，如它是否只读或具有破坏性( PR\# 185)

[\#185](https://github.com/modelcontextprotocol/specification/pull/185)

<details class="mcp-en"><summary>英文对照</summary><p>1. Added comprehensive tool annotations for better describing tool behavior, like whether it is read-only or destructive (PR #185)</p></details>

## 其他 Schema 变更

- 添加 `message` 字段至 `ProgressNotification` ，以提供描述性状态更新

<details class="mcp-en"><summary>英文对照</summary><p>- Added &#96;message&#96; field to &#96;ProgressNotification&#96; to provide descriptive status updates</p></details>

- 加入对音频数据的支持，加入现有的文本和图像内容类型

<details class="mcp-en"><summary>英文对照</summary><p>- Added support for audio data, joining the existing text and image content types</p></details>

- 添加 `completions` 能力，以明确表明支持参数自动补全建议

<details class="mcp-en"><summary>英文对照</summary><p>- Added &#96;completions&#96; capability to explicitly indicate support for argument autocompletion suggestions</p></details>

详情见最新计划。

[the updated schema](http://github.com/modelcontextprotocol/specification/tree/main/schema/2025-03-26/schema.ts)

<details class="mcp-en"><summary>英文对照</summary><p>See the updated schema for more details.</p></details>

## 完整变更记录

上一版至本版的完整差异可在 GitHub 查看。

[see GitHub](https://github.com/modelcontextprotocol/specification/compare/2024-11-05...2025-03-26)

<details class="mcp-en"><summary>英文对照</summary><p>For a complete list of all changes that have been made since the last protocol revision, see GitHub.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
