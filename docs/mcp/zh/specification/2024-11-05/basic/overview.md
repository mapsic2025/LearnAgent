---
title: "基础协议概览"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 基础协议概览

[译文目录](/mcp/official)　/　2024-11-05 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2024-11-05/basic/index.mdx)

> Overview
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 客户端与服务器间的所有消息必须遵守 JSON-RPC 2.0 规范。 协议定义了三种基本类型的信息：

[JSON-RPC 2.0](https://www.jsonrpc.org/specification)

<details class="mcp-en"><summary>英文对照</summary><p>All messages between MCP clients and servers MUST follow the JSON-RPC 2.0 specification. The protocol defines three fundamental types of messages:</p></details>

| 类型<br><small>Type</small> | 说明<br><small>Description</small> | 所需经费<br><small>Requirements</small> |
| --- | --- | --- |
| `Requests` | 发送消息启动操作<br><small>Messages sent to initiate an operation</small> | 必须包含唯一的ID和方法名称<br><small>Must include unique ID and method name</small> |
| `Responses` | 响应请求发送的消息<br><small>Messages sent in reply to requests</small> | 必须与请求相同的身份<br><small>Must include same ID as request</small> |
| `Notifications` | 无回复的单向信息<br><small>One-way messages with no reply</small> | 不得包含身份证明<br><small>Must not include an ID</small> |

答复被进一步细分为成功结果或错误。 结果可以跟随任何JSON对象结构，而错误必须至少包括一个错误代码和消息。

<details class="mcp-en"><summary>英文对照</summary><p>Responses are further sub-categorized as either successful results or errors. Results can follow any JSON object structure, while errors must include an error code and message at minimum.</p></details>

## 协议层

模型上下文协议由以下几个相互配合的部分组成。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol consists of several key components that work together:</p></details>

- 基础协议定义核心的 JSON-RPC 消息类型。

<details class="mcp-en"><summary>英文对照</summary><p>- Base Protocol: Core JSON-RPC message types</p></details>

- 生命周期管理：连接启动、能力谈判和会话控制

<details class="mcp-en"><summary>英文对照</summary><p>- Lifecycle Management: Connection initialization, capability negotiation, and session control</p></details>

- 服务器能力包括资源、提示模板和工具。

<details class="mcp-en"><summary>英文对照</summary><p>- Server Features: Resources, prompts, and tools exposed by servers</p></details>

- 客户端特征：客户端提供的样本和根目录列表

<details class="mcp-en"><summary>英文对照</summary><p>- Client Features: Sampling and root directory lists provided by clients</p></details>

- 通用功能：诸如日志记录和辩论完成等贯穿各领域的问题

<details class="mcp-en"><summary>英文对照</summary><p>- Utilities: Cross-cutting concerns like logging and argument completion</p></details>

所有实施 必须 支持基础协议和生命周期管理组件。 其他组件 可以 根据应用程序的具体需要予以实施。

<details class="mcp-en"><summary>英文对照</summary><p>All implementations MUST support the base protocol and lifecycle management components. Other components MAY be implemented based on the specific needs of the application.</p></details>

这些协议层划分了各自的职责，支持客户端与服务器进行丰富的交互。模块化设计让开发者可以按需选择要支持的功能。

<details class="mcp-en"><summary>英文对照</summary><p>These protocol layers establish clear separation of concerns while enabling rich interactions between clients and servers. The modular design allows implementations to support exactly the features they need.</p></details>

关于不同组成部分的详情，见以下各页：

<details class="mcp-en"><summary>英文对照</summary><p>See the following pages for more details on the different components:</p></details>

#### 生命周期

[生命周期](/mcp/zh/specification/2024-11-05/basic/lifecycle)

#### 资源

[资源（Resources）](/mcp/zh/specification/2024-11-05/server/resources)

#### 提示模板

[提示模板（Prompts）](/mcp/zh/specification/2024-11-05/server/prompts)

#### 工具

[工具（Tools）](/mcp/zh/specification/2024-11-05/server/tools)

#### 日志

[日志](/mcp/zh/specification/2024-11-05/server/utilities/logging)

#### 采样

[采样（Sampling）](/mcp/zh/specification/2024-11-05/client/sampling)

## 身份认证与授权

认证和授权目前不是核心 MCP 规范的一部分，但我们正在考虑今后采用这些规范的方法。 加入我们 GitHub 讨论帮助塑造协议的未来!

[GitHub Discussions](https://github.com/modelcontextprotocol/specification/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>Authentication and authorization are not currently part of the core MCP specification, but we are considering ways to introduce them in future. Join us in GitHub Discussions to help shape the future of the protocol!</p></details>

客户端和服务器 可以 谈判自己的自定义认证和授权策略。

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers MAY negotiate their own custom authentication and authorization strategies.</p></details>

## Schema

协议的完整规范被定义为一个 TypeScript 计划。 这是所有协议信息和结构的真相来源。

[TypeScript schema](http://github.com/modelcontextprotocol/specification/tree/main/schema/2024-11-05/schema.ts)

<details class="mcp-en"><summary>英文对照</summary><p>The full specification of the protocol is defined as a TypeScript schema. This is the source of truth for all protocol messages and structures.</p></details>

还有一个 JSON Schema ，它自动从 TypeScript 的真理源生成，用于各种自动化工具。

[JSON Schema](http://github.com/modelcontextprotocol/specification/tree/main/schema/2024-11-05/schema.json)

<details class="mcp-en"><summary>英文对照</summary><p>There is also a JSON Schema, which is automatically generated from the TypeScript source of truth, for use with various automated tooling.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
