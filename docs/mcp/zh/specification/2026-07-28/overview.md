---
title: "协议规范总览"
outline: 2
prev: false
next: false
editLink: false
---

# 协议规范总览

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/index.mdx)

> Specification
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )是一种开放的协议，它能够使LLM应用程序与外部数据源和工具无缝地融合。 无论您正在构建一个AI驱动的IDE，增强聊天界面，还是创建自定义的AI工作流程， MCP 提供了一个将LLMs与它们所需要的上下文连接的标准化方式。

[Model Context Protocol](https://modelcontextprotocol.io)

<details class="mcp-en"><summary>英文对照</summary><p>Model Context Protocol (MCP) is an open protocol that enables seamless integration between LLM applications and external data sources and tools. Whether you're building an AI-powered IDE, enhancing a chat interface, or creating custom AI workflows, MCP provides a standardized way to connect LLMs with the context they need.</p></details>

这个规范定义了权威的协议要求，基于 TypeScript schema in schema.ts.

[schema.ts](https://github.com/modelcontextprotocol/specification/blob/main/schema/2026-07-28/schema.ts)

<details class="mcp-en"><summary>英文对照</summary><p>This specification defines the authoritative protocol requirements, based on the TypeScript schema in schema.ts.</p></details>

执行指南和实例请访问示范文本protocol.io。

[modelcontextprotocol.io](https://modelcontextprotocol.io)

<details class="mcp-en"><summary>英文对照</summary><p>For implementation guides and examples, visit modelcontextprotocol.io.</p></details>

本文中的 MUST、MUST NOT、REQUIRED、SHALL、SHALL NOT、SHOULD、SHOULD NOT、RECOMMENDED、NOT RECOMMENDED、MAY 和 OPTIONAL，当且仅当原文全部大写时，按 BCP 14（RFC 2119 和 RFC 8174）的含义解释。

[BCP 14](https://datatracker.ietf.org/doc/html/bcp14) · [\[RFC2119](https://datatracker.ietf.org/doc/html/rfc2119) · [\[RFC8174](https://datatracker.ietf.org/doc/html/rfc8174)

<details class="mcp-en"><summary>英文对照</summary><p>The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in BCP 14 [RFC2119] [RFC8174] when, and only when, they appear in all capitals, as shown here.</p></details>

## 概览

MCP 为下列应用提供了标准化方法：

<details class="mcp-en"><summary>英文对照</summary><p>MCP provides a standardized way for applications to:</p></details>

- 与语言模型分享背景资料

<details class="mcp-en"><summary>英文对照</summary><p>- Share contextual information with language models</p></details>

- 向人工智能系统展示工具和能力

<details class="mcp-en"><summary>英文对照</summary><p>- Expose tools and capabilities to AI systems</p></details>

- 建立可混合的集成和工作流程

<details class="mcp-en"><summary>英文对照</summary><p>- Build composable integrations and workflows</p></details>

协议使用 JSON-RPC 2.0 消息建立下列之间的通信：

[JSON-RPC](https://www.jsonrpc.org/)

<details class="mcp-en"><summary>英文对照</summary><p>The protocol uses JSON-RPC 2.0 messages to establish communication between:</p></details>

-主机：启动连接的LLM应用程序

<details class="mcp-en"><summary>英文对照</summary><p>- Hosts: LLM applications that initiate connections</p></details>

- 客户端：宿主应用内的连接器

<details class="mcp-en"><summary>英文对照</summary><p>- Clients: Connectors within the host application</p></details>

- 服务器：提供上下文和能力的服务

<details class="mcp-en"><summary>英文对照</summary><p>- Servers: Services that provide context and capabilities</p></details>

MCP 从语言服务器协议中获得了一些灵感，该协议规范了如何在整个发展工具生态系统中添加对编程语言的支持。 类似的方式 MCP 规范了如何将额外的上下文和工具融入AI应用的生态系统。

[Language Server Protocol](https://microsoft.github.io/language-server-protocol/)

<details class="mcp-en"><summary>英文对照</summary><p>MCP takes some inspiration from the Language Server Protocol, which standardizes how to add support for programming languages across a whole ecosystem of development tools. In a similar way, MCP standardizes how to integrate additional context and tools into the ecosystem of AI applications.</p></details>

## 密钥细节

### 基础协议

- JSON-RPC 信息格式

[JSON-RPC](https://www.jsonrpc.org/)

<details class="mcp-en"><summary>英文对照</summary><p>- JSON-RPC message format</p></details>

- 无状态、自足的请求

<details class="mcp-en"><summary>英文对照</summary><p>- Stateless, self-contained requests</p></details>

- 进行按要求进行的能力谈判

<details class="mcp-en"><summary>英文对照</summary><p>- Per-request capability negotiation</p></details>

### 特征

服务器向客户端提供以下任何功能：

<details class="mcp-en"><summary>英文对照</summary><p>Servers offer any of the following features to clients:</p></details>

- 资源：供用户或AI模型使用的上下文和数据

<details class="mcp-en"><summary>英文对照</summary><p>- Resources: Context and data, for the user or the AI model to use</p></details>

- 提示：为用户制作模板的信息和工作流程

<details class="mcp-en"><summary>英文对照</summary><p>- Prompts: Templated messages and workflows for users</p></details>

- 工具：用于AI模型执行的函数

<details class="mcp-en"><summary>英文对照</summary><p>- Tools: Functions for the AI model to execute</p></details>

客户端可以向服务器提供以下功能：

<details class="mcp-en"><summary>英文对照</summary><p>Clients may offer the following features to servers:</p></details>

- 用户索取更多信息

<details class="mcp-en"><summary>英文对照</summary><p>- Elicitation: Server requests for additional information from users</p></details>

### 额外水电费

- 进展跟踪

<details class="mcp-en"><summary>英文对照</summary><p>- Progress tracking</p></details>

- 取消(第2条)

<details class="mcp-en"><summary>英文对照</summary><p>- Cancellation</p></details>

- 订阅

<details class="mcp-en"><summary>英文对照</summary><p>- Subscriptions</p></details>

- 完成(完成)

<details class="mcp-en"><summary>英文对照</summary><p>- Completion</p></details>

- 贴身

<details class="mcp-en"><summary>英文对照</summary><p>- Pagination</p></details>

- 缓冲

<details class="mcp-en"><summary>英文对照</summary><p>- Caching</p></details>

- 报告错误

<details class="mcp-en"><summary>英文对照</summary><p>- Error reporting</p></details>

### 扩展

在核心协议之外， MCP 定义了可选扩展，增加了模块化，专用，或实验功能。 扩展总是选择进入，需要客户端和服务器的明确支持，通过客户端在每个请求上声明的能力和服务器在其 `server/discover` 结果中声明的能力来谈判。 显著的扩展包括：

[扩展概览](/mcp/zh/extensions/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Beyond the core protocol, MCP defines optional extensions that add modular, specialized, or experimental functionality. Extensions are always opt-in and require explicit support from both client and server, negotiated through capabilities that clients declare on each request and servers declare in their &#96;server/discover&#96; result. Notable extensions include:</p></details>

- 任务：同步执行长期运作，包括投票、中途输入和持久手柄

[任务扩展](/mcp/zh/extensions/tasks/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Tasks: Asynchronous execution of long-running operations, with polling, mid-flight input, and durable handles</p></details>

-技能超过 MCP :通过 MCP 发现和消耗的代理工作流程的丰富，结构化指令

[技能扩展](/mcp/zh/extensions/skills/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Skills over MCP: Rich, structured instructions for agent workflows, discovered and consumed through MCP</p></details>

- MCP Apps :交互UI元素(图表，形式，视频播放器)在对话中渲染成内线

[MCP Apps 概览](/mcp/zh/extensions/apps/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Apps: Interactive UI elements (charts, forms, video players) rendered inline within conversations</p></details>

## 安全和信任与安全

模型上下文协议 通过任意的数据访问和代码执行路径，使强大的能力得以实现。 有了这种权力，所有实施者都必须认真处理重要的安全和信任考虑。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol enables powerful capabilities through arbitrary data access and code execution paths. With this power comes important security and trust considerations that all implementors must carefully address.</p></details>

### 主要原则

1. 用户同意和控制

<details class="mcp-en"><summary>英文对照</summary><p>1. User Consent and Control</p></details>

- 用户必须明确同意和理解所有数据存取和操作

<details class="mcp-en"><summary>英文对照</summary><p>- Users must explicitly consent to and understand all data access and operations</p></details>

- 用户必须保留对共享哪些数据和采取何种行动的控制

<details class="mcp-en"><summary>英文对照</summary><p>- Users must retain control over what data is shared and what actions are taken</p></details>

- 实施者应提供明确的用户界面，用于审查和授权活动;

<details class="mcp-en"><summary>英文对照</summary><p>- Implementors should provide clear UIs for reviewing and authorizing activities</p></details>

2. 数据隐私

<details class="mcp-en"><summary>英文对照</summary><p>2. Data Privacy</p></details>

-主机在将用户数据暴露给服务器之前必须获得用户的明确同意

<details class="mcp-en"><summary>英文对照</summary><p>- Hosts must obtain explicit user consent before exposing user data to servers</p></details>

- 未经用户同意，主机不得将资源数据传送到其他地方

<details class="mcp-en"><summary>英文对照</summary><p>- Hosts must not transmit resource data elsewhere without user consent</p></details>

- 用户数据应加以保护，并有适当的访问控制

<details class="mcp-en"><summary>英文对照</summary><p>- User data should be protected with appropriate access controls</p></details>

3. 工具安全性

<details class="mcp-en"><summary>英文对照</summary><p>3. Tool Safety</p></details>

- 工具代表任意执行代码，必须谨慎对待。

<details class="mcp-en"><summary>英文对照</summary><p>- Tools represent arbitrary code execution and must be treated with appropriate caution.</p></details>

- 特别是，对工具行为的描述，如说明，除非从一个可信赖的服务器获得，否则应被视为不信任。

<details class="mcp-en"><summary>英文对照</summary><p>- In particular, descriptions of tool behavior such as annotations should be considered untrusted, unless obtained from a trusted server.</p></details>

- 托管人必须获得明确的用户同意后才能使用任何工具

<details class="mcp-en"><summary>英文对照</summary><p>- Hosts must obtain explicit user consent before invoking any tool</p></details>

- 用户在授权使用每个工具之前应了解其用途

<details class="mcp-en"><summary>英文对照</summary><p>- Users should understand what each tool does before authorizing its use</p></details>

### 实现指南

虽然 MCP 本身无法在协议层面执行这些安全原则，但执行者 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>While MCP itself cannot enforce these security principles at the protocol level, implementors SHOULD:</p></details>

1. 为其申请建立强有力的同意和授权流程

<details class="mcp-en"><summary>英文对照</summary><p>1. Build robust consent and authorization flows into their applications</p></details>

2. 提供安全方面所涉事项的明确文件

<details class="mcp-en"><summary>英文对照</summary><p>2. Provide clear documentation of security implications</p></details>

3. 实施适当的访问控制和数据保护

<details class="mcp-en"><summary>英文对照</summary><p>3. Implement appropriate access controls and data protections</p></details>

4. 在整合过程中遵循安全最佳做法

<details class="mcp-en"><summary>英文对照</summary><p>4. Follow security best practices in their integrations</p></details>

5. 在其特性设计中考虑隐私影响

<details class="mcp-en"><summary>英文对照</summary><p>5. Consider privacy implications in their feature designs</p></details>

## 深入了解

探索每个协议组成部分的详细规范：

<details class="mcp-en"><summary>英文对照</summary><p>Explore the detailed specification for each protocol component:</p></details>

#### 架构

[协议架构](/mcp/zh/specification/2026-07-28/architecture/overview)

#### 基础协议

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

#### 服务器特性

[服务端能力总览](/mcp/zh/specification/2026-07-28/server/overview)

#### 客户端特性

[向用户征询信息（Elicitation）](/mcp/zh/specification/2026-07-28/client/elicitation)

#### 参与贡献

[参与 MCP 贡献](/mcp/zh/community/contributing)

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
