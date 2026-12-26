---
title: "授权扩展"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 授权扩展

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/auth/overview.mdx)

> Authorization Extensions
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 补充授权机制

<details class="mcp-en"><summary>英文对照</summary><p>Supplementary authorization mechanisms for the Model Context Protocol</p></details>

ext-auth寄存器包含官方 MCP 扩展，在核心 MCP 规范之外添加授权能力。 这些扩展处理的是特定现实世界的情景，其中标准 OAuth 2.0 授权码流不合适。

[ext-auth repository](https://github.com/modelcontextprotocol/ext-auth)

<details class="mcp-en"><summary>英文对照</summary><p>The ext-auth repository contains official MCP extensions that add authorization capabilities beyond the core MCP specification. These extensions address specific real-world scenarios where the standard OAuth 2.0 authorization code flow isn't the right fit.</p></details>

#### modelcontextprotocol/ext-auth

[modelcontextprotocol/ext-auth](https://github.com/modelcontextprotocol/ext-auth)

MCP 授权延长的源代码，规范，以及参考执行。

<details class="mcp-en"><summary>英文对照</summary><p>Source code, specifications, and reference implementations for MCP authorization extensions.</p></details>

## 为什么延长授权?

核心 MCP 规范包括一个建立在 OAuth 2.0 之上的强健授权框架。 这个框架很好地处理普通案件：用户通过互动方式给予 MCP 客户端许可，代表他们访问服务器。

[authorization framework](https://modelcontextprotocol.io/specification/latest/basic/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>The core MCP specification includes a robust authorization framework built on OAuth 2.0. That framework handles the common case well: a user interactively grants an MCP client permission to access a server on their behalf.</p></details>

但并不是每个 MCP 的部署都符合这个模式：

<details class="mcp-en"><summary>英文对照</summary><p>But not every MCP deployment fits this pattern:</p></details>

- 机器对机器的集成没有人性 背景服务、CI管道和自动化工作流程需要认证，而无需用户同意。

<details class="mcp-en"><summary>英文对照</summary><p>- Machine-to-machine integrations don't have a human in the loop. Background services, CI pipelines, and automated workflows need to authenticate without interactive user consent flows.</p></details>

- 企业环境往往有集中身份提供者，在所有应用程序中执行政策。 要求员工授权每个 MCP 服务器单独产生摩擦并绕过现有的安全控制。

<details class="mcp-en"><summary>英文对照</summary><p>- Enterprise environments often have centralized identity providers (IdPs) that enforce policy across all applications. Requiring employees to authorize each MCP server individually creates friction and bypasses existing security controls.</p></details>

分机扩展处理这些空白。

<details class="mcp-en"><summary>英文对照</summary><p>The ext-auth extensions address these gaps.</p></details>

## 可用的扩展名

#### OAuth 客户证书

[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials)

使用 OAuth 2.0 客户资格流程进行机对机认证。 不需要用户交互。

<details class="mcp-en"><summary>英文对照</summary><p>Machine-to-machine authentication using the OAuth 2.0 client credentials flow. No user interaction required.</p></details>

#### 企业管理授权

[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization)

通过企业身份提供者集中控制准入。 员工通过他们的组织的IDP访问 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Centralized access control via enterprise identity providers. Employees access MCP servers through their organization's IdP.</p></details>

## 选择正确的扩展名

| 假设<br><small>Scenario</small> | 建议延长<br><small>Recommended extension</small> |
| --- | --- |
| 背景服务或守护进程访问 MCP 服务器<br><small>Background service or daemon accessing an MCP server</small> | OAuth 客户证书<br><small>OAuth Client Credentials</small><br>[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials) |
| CI/CD 管道调用 MCP 工具<br><small>CI/CD pipeline calling MCP tools</small> | OAuth 客户证书<br><small>OAuth Client Credentials</small><br>[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials) |
| 服务器对服务器 API 集成<br><small>Server-to-server API integration</small> | OAuth 客户证书<br><small>OAuth Client Credentials</small><br>[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials) |
| 企业雇员进入 MCP 工作服务器<br><small>Enterprise employees accessing MCP servers at work</small> | 企业管理授权<br><small>Enterprise-Managed Authorization</small><br>[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) |
| MCP 获取政策执行<br><small>Organization-wide MCP access policy enforcement</small> | 企业管理授权<br><small>Enterprise-Managed Authorization</small><br>[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) |
| 标准交互式用户授权<br><small>Standard interactive user authorization</small> | 核心 MCP 光谱(不需要扩展)<br><small>Core MCP spec (no extension needed)</small> |

## 客户支持

授权扩展支持因客户端而异。 完整的细分情况见客户信息总库。 这两种扩展都需要 MCP 客户端的明确支持——它们都从未默认活动。

[扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization extension support varies by client. See the client matrix for a full breakdown. Both extensions require explicit support from the MCP client — they are never active by default.</p></details>

## 规范

两个扩展都在ex-auth寄存器中指定。 他们使用标准 MCP 扩展谈判机制：客户端在 `io.modelcontextprotocol/clientCapabilities` 发送的每个请求的 `_meta` 中 `extensions` 字段声明支持，服务器以 `server/discover` 返回的能力发布自己的广告。

[ext-auth repository](https://github.com/modelcontextprotocol/ext-auth/tree/main/specification/stable) · [扩展概览](/mcp/zh/extensions/overview) · [服务发现](/mcp/zh/specification/draft/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>Both extensions are specified in the ext-auth repository. They use the standard MCP extension negotiation mechanism: clients declare support in the &#96;extensions&#96; field of the &#96;io.modelcontextprotocol/clientCapabilities&#96; they send in each request's &#96;_meta&#96;, and servers advertise theirs in the capabilities returned by &#96;server/discover&#96;.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
