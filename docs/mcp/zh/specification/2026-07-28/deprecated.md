---
title: "已弃用与已移除的功能"
outline: 2
prev: false
next: false
editLink: false
---

# 已弃用与已移除的功能

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/deprecated.mdx)

> Deprecated Features
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本页是目前根据特征生命周期和弃用政策( SEP -2596)处于弃用状态的规范特性的登记簿。

[功能生命周期与弃用](/mcp/zh/community/feature-lifecycle) · [SEP-2596](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2596)

<details class="mcp-en"><summary>英文对照</summary><p>This page is the registry of specification features that are currently in the Deprecated state under the feature lifecycle and deprecation policy (SEP-2596).</p></details>

已弃用的特性仍然是规范的一部分，但已安排去除：新的执行 不应 采用它，现有的执行 应该 在特性的最早去除之前迁移。 当一个特性成为\_有资格\_被删除时，最早的去除标记;实际去除标记是Core维护者在准备释放时作出的决定，可能发生于以后。

<details class="mcp-en"><summary>英文对照</summary><p>A Deprecated feature remains part of the specification but is scheduled for removal: new implementations SHOULD NOT adopt it, and existing implementations SHOULD migrate before the feature's earliest removal. The earliest removal marks when a feature becomes _eligible_ for removal; the actual removal is a Core Maintainer decision taken during release preparation and may happen later.</p></details>

这一登记处是一种衍生观点，与作为规范记录的每个地貌的弃用通知和更改日志条目保持一致。

<details class="mcp-en"><summary>英文对照</summary><p>This registry is a derived view kept consistent with the per-feature deprecation notices and changelog entries, which are the normative records.</p></details>

## 已弃用

| 功能<br><small>Feature</small> | 弃用 SEP<br><small>Deprecation SEP</small> | 弃用<br><small>Deprecated in</small> | 移徙途径<br><small>Migration path</small> | 最粗的删除<br><small>Earliest removal</small> |
| --- | --- | --- | --- | --- |
| 根目录<br><small>Roots</small><br>[根目录（Roots）](/mcp/zh/specification/2026-07-28/client/roots) | SEP-2577<br>[SEP-2577](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577) | `2026-07-28` | 通过工具参数、资源URI或服务器配置传递目录或文件<br><small>Pass directories or files via tool parameters, resource URIs, or server configuration</small> | 第一次修订在 2027-07-28 发布时或之后发布。<br><small>First revision released on or after 2027-07-28</small> |
| 采样<br><small>Sampling</small><br>[采样（Sampling）](/mcp/zh/specification/2026-07-28/client/sampling) | SEP-2577<br>[SEP-2577](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577) | `2026-07-28` | 直接与 LLM 提供者 API 整合<br><small>Integrate directly with LLM provider APIs</small> | 第一次修订在 2027-07-28 发布时或之后发布。<br><small>First revision released on or after 2027-07-28</small> |
| 日志<br><small>Logging</small><br>[日志](/mcp/zh/specification/2026-07-28/server/utilities/logging) | SEP-2577<br>[SEP-2577](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577) | `2026-07-28` | stdio 传输的日志为 `stderr` ;可观察性使用 OpenTelemetry<br><small>Log to stderr for stdio transports; use OpenTelemetry for observability</small><br>[OpenTelemetry](https://opentelemetry.io/) | 第一次修订在 2027-07-28 发布时或之后发布。<br><small>First revision released on or after 2027-07-28</small> |
| 动态客户注册<br><small>Dynamic Client Registration</small><br>[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration) | PR\#2858 (英语).<br><small>PR #2858</small><br>[PR \#2858](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2858) | `2026-07-28` | 客户端ID 元数据文档<br><small>Client ID Metadata Documents</small><br>[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration) | 第一次修订在 2027-07-28 发布时或之后发布。<br><small>First revision released on or after 2027-07-28</small> |
| `includeContext: "thisServer"` / `"allServers"` (抽样)<br><small>includeContext: &quot;thisServer&quot; / &quot;allServers&quot; (Sampling)</small><br>[采样（Sampling）](/mcp/zh/specification/2026-07-28/client/sampling) | SEP-2596<br>[SEP-2596](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2596) | `2025-11-25` | 关闭字段或使用 `"none"`<br><small>Omit the field or use &quot;none&quot;</small> | 随样( SEP - 2577)<br><small>Follows Sampling (SEP-2577)</small><br>[SEP-2577](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577) |
| HTTP+SSE 传输<br><small>HTTP+SSE transport</small><br>[传输协议](/mcp/zh/specification/2024-11-05/basic/transports) | SEP-2596<br>[SEP-2596](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2596) | `2025-03-26` | Streamable HTTP<br>[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http) | SEP - 2596 三个月后到达终极<br><small>Three months after SEP-2596 reaches Final</small> |

HTTP+SSE传输及 `includeContext` 值在生命周期政策存在之前就已描述为弃用; SEP -2596重新将其归类为根据其过渡条款被弃用。

[功能生命周期与弃用](/mcp/zh/community/feature-lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>The HTTP+SSE transport and the &#96;includeContext&#96; values were already described as deprecated before the lifecycle policy existed; SEP-2596 reclassifies them as Deprecated under its transition provisions.</p></details>

## 已移除

这项政策尚未取消任何特征。 当一个已弃用的特性被移除时，其行会移动到此部分，并链接到记录删除的更改日志条目。

<details class="mcp-en"><summary>英文对照</summary><p>No features have been removed under this policy yet. When a Deprecated feature is removed, its row moves to this section with a link to the changelog entry recording the removal.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
