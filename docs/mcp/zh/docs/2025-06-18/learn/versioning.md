---
title: "协议版本与演进"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 协议版本与演进

[译文目录](/mcp/official)　/　2025-06-18 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2025-06-18/learn/versioning.mdx)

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

目前的协议版本为 2025-11-25 .

[协议规范总览](/mcp/zh/specification/2025-11-25/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The current protocol version is 2025-11-25.</p></details>

## 功能状态

依据功能生命周期与弃用政策，规范还可以把单项功能标为 Deprecated（已弃用）。它仍属于规范，但计划在以后移除。文档会给出迁移路径或说明无须迁移。弃用功能通常至少保留十二个月。若适用加速移除的例外条款，则至少保留九十天。满足条件后，才可在未来的修订版中将其标为 Removed（已移除）。

[功能生命周期与弃用](/mcp/zh/community/feature-lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Individual features of the specification may additionally be marked as Deprecated under the feature lifecycle and deprecation policy: the feature remains part of the specification, but is scheduled for removal. Deprecated features document a migration path (or state that none is required) and remain in the specification for at least twelve months, or at least ninety days under the policy's expedited-removal exception, before they become eligible for removal, after which they may be Removed in a future revision.</p></details>

## 协议协商

版本谈判在初始化期间发生。 客户端和服务器 可以 同时支持多个协议版本，但他们 必须 商定一个单一版本用于会话。

[生命周期](/mcp/zh/specification/2025-06-18/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Version negotiation happens during initialization. Clients and servers MAY support multiple protocol versions simultaneously, but they MUST agree on a single version to use for the session.</p></details>

协议在版本谈判失败时提供适当的错误处理，允许客户端在找不到与服务器兼容的版本时优雅地终止连接。

<details class="mcp-en"><summary>英文对照</summary><p>The protocol provides appropriate error handling if version negotiation fails, allowing clients to gracefully terminate connections when they cannot find a version compatible with the server.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
