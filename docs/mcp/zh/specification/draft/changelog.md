---
title: "主要变更"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 主要变更

[译文目录](/mcp/official)　/　Draft · 草案，内容可能变化　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/draft/changelog.mdx)

> Changelog
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

最新发行以来的变化将累积在这里。

<details class="mcp-en"><summary>英文对照</summary><p>Changes since the most recent release will accumulate here.</p></details>

## 其他变更

1. 将引用的 OAuth 客户端ID元数据文档从 `draft-ietf-oauth-client-id-metadata-document-00` 更新为 `draft-ietf-oauth-client-id-metadata-document-03` . MCP 支持客户端ID元数据文档的实现 必须 沿用此版本。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-03)

<details class="mcp-en"><summary>英文对照</summary><p>1. Update the referenced version of OAuth Client ID Metadata Document from &#96;draft-ietf-oauth-client-id-metadata-document-00&#96; to &#96;draft-ietf-oauth-client-id-metadata-document-03&#96;. MCP implementations that support Client ID Metadata Documents MUST follow this version.</p></details>

1. 澄清一个工具的 `outputSchema` 不适用于与 `isError: true` (\#569)的结果。

[\#569](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/569)

<details class="mcp-en"><summary>英文对照</summary><p>1. Clarify that a tool's &#96;outputSchema&#96; does not apply to results with &#96;isError: true&#96; (#569).</p></details>

1. 澄清 `notifications/resources/list_changed` 和 `resources.listChanged` 也覆盖资源模板(\#3226).

[\#3226](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3226)

<details class="mcp-en"><summary>英文对照</summary><p>1. Clarify that &#96;notifications/resources/list_changed&#96; and &#96;resources.listChanged&#96; also cover resource templates (#3226).</p></details>

## 其他 Schema 变更

1. 恢复 `CreateMessageRequestParams` , `ElicitRequestFormParams` , `ElicitRequestURLParams` , `ElicitResult` , `ListRootsResult` 上的可选 `_meta` 字段。 2026-07-28 当这些类型停止扩展 `TaskAugmentedRequestParams` 和 `Result` 时，它无意中被放弃，留下 `ListRootsRequest` 作为唯一能够携带 `_meta` (\#3468)的输入请求。

[\#3468](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3468)

<details class="mcp-en"><summary>英文对照</summary><p>1. Restore the optional &#96;_meta&#96; field on &#96;CreateMessageRequestParams&#96;, &#96;ElicitRequestFormParams&#96;, &#96;ElicitRequestURLParams&#96;, &#96;ElicitResult&#96;, and &#96;ListRootsResult&#96;. It was unintentionally dropped in 2026-07-28 when these types stopped extending &#96;TaskAugmentedRequestParams&#96; and &#96;Result&#96;, leaving &#96;ListRootsRequest&#96; as the only input request that could carry &#96;_meta&#96; (#3468).</p></details>

1. 菲克斯 `schema.json` 在 `ElicitResult.content` 和 `JSONValue` 中接受分数，在 `JSONValue` 中接受 `null` ，匹配 `schema.ts` (\#3604,\#3623).

[\#3604](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3604) · [\#3623](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3623)

<details class="mcp-en"><summary>英文对照</summary><p>1. Fix &#96;schema.json&#96; to accept fractional numbers in &#96;ElicitResult.content&#96; and &#96;JSONValue&#96;, and &#96;null&#96; in &#96;JSONValue&#96;, matching &#96;schema.ts&#96; (#3604, #3623).</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
