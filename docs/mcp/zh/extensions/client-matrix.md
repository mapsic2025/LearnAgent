---
title: "扩展支持矩阵"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 扩展支持矩阵

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/client-matrix.mdx)

> Extension Support Matrix
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 客户端执行哪个正式扩展

<details class="mcp-en"><summary>英文对照</summary><p>Which MCP clients implement which official extensions</p></details>

出口 CHECK = () +(

<details class="mcp-en"><summary>英文对照</summary><p>export const CHECK = () =&gt; (</p></details>

);

该矩阵展示各个 MCP 客户端对官方扩展的支持情况。 扩展总是选择进入：客户端只有在客户端和服务器都声明支持其能力 `extensions` 领域时才使用扩展。

[扩展概览](/mcp/zh/extensions/overview)

<details class="mcp-en"><summary>英文对照</summary><p>This matrix shows which MCP clients support each official extension. Extensions are always opt-in: a client only uses an extension if both client and server declare support in the &#96;extensions&#96; field of their capabilities.</p></details>

**说明**

这份名单由社区维持。 如果您注意到任何不准确之处或希望添加或更新信息，请提交拉动请求。

[submit a pull request](https://github.com/modelcontextprotocol/modelcontextprotocol/pulls)

<details class="mcp-en"><summary>英文对照</summary><p>This list is maintained by the community. If you notice any inaccuracies or would like to add or update information, please submit a pull request.</p></details>

## 扩展概览

| 延长<br><small>Extension</small> | 标识符<br><small>Identifier</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| MCP Apps<br>[MCP Apps 概览](/mcp/zh/extensions/apps/overview) | `io.modelcontextprotocol/ui` | 对话中提供的交互式 HTML 界面<br><small>Interactive HTML interfaces rendered inline in the conversation</small> |
| OAuth 客户证书<br><small>OAuth Client Credentials</small><br>[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials) | `io.modelcontextprotocol/oauth-client-credentials` | 没有交互式用户登录的机器对机器认证<br><small>Machine-to-machine auth without interactive user login</small> |
| 企业管理授权<br><small>Enterprise-Managed Authorization</small><br>[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) | `io.modelcontextprotocol/enterprise-managed-authorization` | 通过企业IDP实现集中存取控制<br><small>Centralized access control via enterprise IdP</small> |
| 技能超过 MCP<br><small>Skills over MCP</small><br>[技能扩展](/mcp/zh/extensions/skills/overview) | `io.modelcontextprotocol/skills` | 发现技能和阅读他们的指令及辅助文件<br><small>Discover skills and read their instructions and supporting files</small> |
| 任务<br><small>Tasks</small><br>[任务扩展](/mcp/zh/extensions/tasks/overview) | `io.modelcontextprotocol/tasks` | 长期运行同步任务执行<br><small>Asynchronous task execution for long-running operations</small> |
| 活动<br><small>Events</small><br>[事件扩展](/mcp/zh/extensions/events/overview) | `io.modelcontextprotocol/events` | 订阅上游事件，通过民意调查、推拉或网络浏览接收<br><small>Subscribe to upstream events and receive them by poll, push or webhook</small> |

## 支持矩阵

### 宿主应用

人直接使用 MCP 服务器的Apps，如聊天助手，IDEs和编码代理。

<details class="mcp-en"><summary>英文对照</summary><p>Apps where people use MCP servers directly, such as chat assistants, IDEs and coding agents.</p></details>

| 客户端<br><small>Client</small> | MCP Apps<br>[MCP Apps 概览](/mcp/zh/extensions/apps/overview) | 客户证书<br><small>Client Credentials</small><br>[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials) | 企业号 Auth<br><small>Enterprise Auth</small><br>[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) | 技能<br><small>Skills</small><br>[技能扩展](/mcp/zh/extensions/skills/overview) | 任务<br><small>Tasks</small><br>[任务扩展](/mcp/zh/extensions/tasks/overview) | 活动<br><small>Events</small><br>[事件扩展](/mcp/zh/extensions/events/overview) |
| --- | --- | --- | --- | --- | --- | --- |
| Claude(网络)<br><small>Claude (web)</small><br>[Claude (web)](https://claude.ai) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |
| Claude Desktop<br>[Claude Desktop](https://claude.ai/download) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |  |  |  |
| Claude Code<br>[Claude Code](https://claude.com/claude-code) |  |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | 推，推<br><small>Poll, push</small><br>[Poll, push](https://code.claude.com/docs/en/mcp#mcp-events) |
| VS代码 GitHub 副驾驶<br><small>VS Code GitHub Copilot</small><br>[VS Code GitHub Copilot](https://code.visualstudio.com/) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |
| 微软365 副驾驶<br><small>Microsoft 365 Copilot</small><br>[Microsoft 365 Copilot](https://www.microsoft.com/microsoft-365-copilot) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |  |  |  |
| 鹅<br><small>Goose</small><br>[Goose](https://block.github.io/goose/) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |  |  |  |
| ChatGPT<br>[ChatGPT](https://chatgpt.com/) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  | 部分<br><small>Partial</small><br>[Partial](https://developers.openai.com/plugins/build/mcp-server#import-skills-from-the-mcp-server) |  | 网络呼号<br><small>Webhook</small><br>[Webhook](https://developers.openai.com/plugins/build/mcp-events) |
| 光标<br><small>Cursor</small><br>[Cursor](https://cursor.com/) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |  |  |  |
| 基罗<br><small>Kiro</small><br>[Kiro](https://kiro.dev/) | 部分<br><small>Partial</small><br>[Partial](https://github.com/kirodotdev/KiroCrew/blob/main/src/kiro_crew/docs/mcp-apps.md) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |
| 正在清除<br><small>Glean</small><br>[Glean](https://www.glean.com/) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |
| 打开代码<br><small>OpenCode</small><br>[OpenCode](https://opencode.ai/) |  |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  | 推开<br><small>Push</small><br>[Push](https://github.com/anomalyco/opencode/pull/65271) |
| 赫尔墨斯探员<br><small>Hermes Agent</small><br>[Hermes Agent](https://github.com/NousResearch/hermes-agent) |  |  |  |  |  | 网络呼号<br><small>Webhook</small><br>[Webhook](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp) |
| 打开Claw( 打开)<br><small>OpenClaw</small><br>[OpenClaw](https://github.com/openclaw/openclaw) |  |  |  |  |  | 网络呼号<br><small>Webhook</small><br>[Webhook](https://docs.openclaw.ai/automation/mcp-events) |
| 剪纸<br><small>Paperclip</small><br>[Paperclip](https://paperclip.ing) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |
| 樱桃工作室<br><small>Cherry Studio</small><br>[Cherry Studio](https://cherryai.com) | 部分<br><small>Partial</small><br>[Partial](https://github.com/CherryHQ/cherry-studio/releases/tag/v2.2.5) |  |  | 部分<br><small>Partial</small><br>[Partial](https://github.com/CherryHQ/cherry-studio/pull/22382) |  |  |
| 挂起子代理<br><small>Docker Agent</small><br>[Docker Agent](https://github.com/docker/docker-agent) |  |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | 推开<br><small>Push</small><br>[Push](https://github.com/docker/docker-agent/blob/main/docs/configuration/tools/index.md#experimental-mcp-events) |

### 开发工具

用于构建，测试和调试的工具 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Tools for building, testing and debugging MCP servers.</p></details>

| 客户端<br><small>Client</small> | MCP Apps<br>[MCP Apps 概览](/mcp/zh/extensions/apps/overview) | 客户证书<br><small>Client Credentials</small><br>[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials) | 企业号 Auth<br><small>Enterprise Auth</small><br>[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) | 技能<br><small>Skills</small><br>[技能扩展](/mcp/zh/extensions/skills/overview) | 任务<br><small>Tasks</small><br>[任务扩展](/mcp/zh/extensions/tasks/overview) | 活动<br><small>Events</small><br>[事件扩展](/mcp/zh/extensions/events/overview) |
| --- | --- | --- | --- | --- | --- | --- |
| 邮递员<br><small>Postman</small><br>[Postman](https://postman.com) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |
| MCP 吉姆语<br><small>MCPJam</small><br>[MCPJam](https://www.mcpjam.com/) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |
| MCP Inspector<br>[MCP Inspector](https://github.com/modelcontextprotocol/inspector) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |
| mcpc MCP 化学反应<br><small>mcpc MCP CLI</small><br>[mcpc MCP CLI](https://github.com/apify/mcpc) |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |

### 框架和SDKs

用于构建自己 MCP 客户端或代理的图书馆。

<details class="mcp-en"><summary>英文对照</summary><p>Libraries for building your own MCP client or agent.</p></details>

| 客户端<br><small>Client</small> | MCP Apps<br>[MCP Apps 概览](/mcp/zh/extensions/apps/overview) | 客户证书<br><small>Client Credentials</small><br>[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials) | 企业号 Auth<br><small>Enterprise Auth</small><br>[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) | 技能<br><small>Skills</small><br>[技能扩展](/mcp/zh/extensions/skills/overview) | 任务<br><small>Tasks</small><br>[任务扩展](/mcp/zh/extensions/tasks/overview) | 活动<br><small>Events</small><br>[事件扩展](/mcp/zh/extensions/events/overview) |
| --- | --- | --- | --- | --- | --- | --- |
| MCP TypeScript SDK<br>[MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) | 通过应用程序<br><small>Via ext-apps</small><br>[Via ext-apps](https://github.com/modelcontextprotocol/ext-apps/blob/v2.2.0/src/app-bridge.ts) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |
| MCP Python SDK<br>[MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |
| MCP C\# SDK 游戏机<br><small>MCP C# SDK</small><br>[MCP C\# SDK](https://github.com/modelcontextprotocol/csharp-sdk) |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |
| MCP 前进 SDK<br><small>MCP Go SDK</small><br>[MCP Go SDK](https://github.com/modelcontextprotocol/go-sdk) |  | 部分<br><small>Partial</small><br>[Partial](https://github.com/modelcontextprotocol/go-sdk/blob/v1.9.1/auth/extauth/client_credentials.go) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |  |
| MCP 粗糙的SDK<br><small>MCP Rust SDK</small><br>[MCP Rust SDK](https://github.com/modelcontextprotocol/rust-sdk) |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |
| MCP Ruby SDK 游戏机<br><small>MCP Ruby SDK</small><br>[MCP Ruby SDK](https://github.com/modelcontextprotocol/ruby-sdk) |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |
| MCP 快速SDK<br><small>MCP Swift SDK</small><br>[MCP Swift SDK](https://github.com/modelcontextprotocol/swift-sdk) | 部分<br><small>Partial</small><br>[Partial](https://github.com/modelcontextprotocol/swift-sdk/blob/1.0.0/design/apps.md) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |
| MCP Java SDK 游戏机<br><small>MCP Java SDK</small><br>[MCP Java SDK](https://github.com/modelcontextprotocol/java-sdk) |  |  |  |  |  |  |
| MCP PHP SDK<br>[MCP PHP SDK](https://github.com/modelcontextprotocol/php-sdk) |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |  |
| MCP Kotlin SDK<br>[MCP Kotlin SDK](https://github.com/modelcontextprotocol/kotlin-sdk) |  |  |  |  |  |  |
| 快剂<br><small>fast-agent</small><br>[fast-agent](https://github.com/evalstate/fast-agent) |  |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | 推，推<br><small>Poll, push</small><br>[Poll, push](https://github.com/evalstate/fast-agent/blob/main/docs/docs/mcp/events.md) |
| 使用mcp 时<br><small>mcp-use</small><br>[mcp-use](https://github.com/mcp-use/mcp-use) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  | 网路购物<br><small>Poll, webhook</small><br>[Poll, webhook](https://github.com/mcp-use/mcp-use/pull/3211) |
| 爱娃<br><small>Eve</small><br>[Eve](https://github.com/vercel/eve) |  |  |  |  |  | 网络呼号<br><small>Webhook</small><br>[Webhook](https://github.com/vercel/eve/blob/main/docs/connections/mcp.mdx) |
| 玛斯特拉<br><small>Mastra</small><br>[Mastra](https://mastra.ai/) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |
| FastMCP<br>[FastMCP](https://gofastmcp.com/) |  |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |
| 微软代理框架<br><small>Microsoft Agent Framework</small><br>[Microsoft Agent Framework](https://github.com/microsoft/agent-framework) |  |  |  | 部分<br><small>Partial</small><br>[Partial](https://github.com/microsoft/agent-framework/pull/10275) | 部分<br><small>Partial</small><br>[Partial](https://github.com/microsoft/agent-framework/tree/main/dotnet/samples/02-agents/ModelContextProtocol/Agent_MCP_LongRunningTask_Client) |  |
| 斯特兰兹特工<br><small>Strands Agents</small><br>[Strands Agents](https://github.com/strands-agents/harness-sdk) |  | 部分<br><small>Partial</small><br>[Partial](https://github.com/strands-agents/harness-sdk/blob/main/strands-py/src/strands/tools/mcp/mcp_types.py) |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |

### 平台和网关

管理或路由连接于 MCP 客户端和服务器之间的平台。

<details class="mcp-en"><summary>英文对照</summary><p>Platforms that manage or route connections between MCP clients and servers.</p></details>

| 客户端<br><small>Client</small> | MCP Apps<br>[MCP Apps 概览](/mcp/zh/extensions/apps/overview) | 客户证书<br><small>Client Credentials</small><br>[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials) | 企业号 Auth<br><small>Enterprise Auth</small><br>[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) | 技能<br><small>Skills</small><br>[技能扩展](/mcp/zh/extensions/skills/overview) | 任务<br><small>Tasks</small><br>[任务扩展](/mcp/zh/extensions/tasks/overview) | 活动<br><small>Events</small><br>[事件扩展](/mcp/zh/extensions/events/overview) |
| --- | --- | --- | --- | --- | --- | --- |
| Archestra.AI<br>[Archestra.AI](https://www.archestra.ai/) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |
| 代理通道<br><small>agentgateway</small><br>[agentgateway](https://agentgateway.dev/) | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |
| 工具隐藏<br><small>ToolHive</small><br>[ToolHive](https://github.com/stacklok/toolhive) |  |  |  | &lt;CHECK /&gt; (韩语)<br><small>&lt;CHECK /&gt;</small> |  |  |

**说明**

一个事件条目，命名传送模式意味着客户端只支持那些模式，脱离民意测验，推和网路hook. 客户端标记为全部三个检查支持。 这些执行大多在 SEP -3415之前就达到了最终并跟踪规范草案。

<details class="mcp-en"><summary>英文对照</summary><p>An Events entry that names delivery modes means the client supports only those modes out of poll, push and webhook. Clients marked with a check support all three. Most of these implementations predate SEP-3415 reaching Final and track the draft specification.</p></details>

**说明**

Auth扩展支持( OAuth 客户端证书和企业管理授权)与核心 MCP 授权特性分开跟踪。 检查每个扩展的规范和ex-auth仓库是否有最新执行状态。

[ext-auth repository](https://github.com/modelcontextprotocol/ext-auth)

<details class="mcp-en"><summary>英文对照</summary><p>Auth extension support (OAuth Client Credentials and Enterprise-Managed Authorization) is tracked separately from the core MCP authorization features. Check each extension's specification and the ext-auth repository for the latest implementation status.</p></details>

## 向客户端添加扩展支持

如果您正在构建一个 MCP 客户端，并且想要执行扩展支持：

<details class="mcp-en"><summary>英文对照</summary><p>If you're building an MCP client and want to implement extension support:</p></details>

1. 审查扩展规范(例如，在ext-auth或ext-apps仓库)

[ext-auth](https://github.com/modelcontextprotocol/ext-auth) · [ext-apps](https://github.com/modelcontextprotocol/ext-apps)

<details class="mcp-en"><summary>英文对照</summary><p>1. Review the extension specification (e.g., in the ext-auth or ext-apps repository)</p></details>

2. 在客户端每次请求的 `_meta` 中，通过 `io.modelcontextprotocol/clientCapabilities` 的 `extensions` 字段声明支持情况。通过 `server/discover` 响应读取服务器的 `extensions`。

[服务发现](/mcp/zh/specification/draft/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>2. Declare support in the &#96;extensions&#96; field of the &#96;io.modelcontextprotocol/clientCapabilities&#96; your client sends in each request's &#96;_meta&#96;, and read the server's &#96;extensions&#96; from its &#96;server/discover&#96; response</p></details>

3. 执行扩展协议要求

<details class="mcp-en"><summary>英文对照</summary><p>3. Implement the extension's protocol requirements</p></details>

4. 提交拉动请求以更新此矩阵

<details class="mcp-en"><summary>英文对照</summary><p>4. Submit a pull request to update this matrix</p></details>

能力谈判机制详情见扩展概述。

[扩展概览](/mcp/zh/extensions/overview)

<details class="mcp-en"><summary>英文对照</summary><p>See Extensions Overview for details on the capability negotiation mechanism.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
