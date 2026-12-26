---
title: "协议架构"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 协议架构

[译文目录](/mcp/official)　/　2024-11-05 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2024-11-05/architecture/index.mdx)

> Architecture
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )遵循客户端-主机-服务器架构，每个主机可以运行多个客户端实例。 这种架构使用户能够整合跨应用程序的AI能力，同时保持清晰的安全界限和孤立关切。 建于 JSON-RPC , MCP 提供了一种状态会话协议，侧重于客户端和服务器之间的上下文交换和抽样协调。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) follows a client-host-server architecture where each host can run multiple client instances. This architecture enables users to integrate AI capabilities across applications while maintaining clear security boundaries and isolating concerns. Built on JSON-RPC, MCP provides a stateful session protocol focused on context exchange and sampling coordination between clients and servers.</p></details>

## 核心构成部分

*mermaid*

<pre v-pre><code>graph LR&#10;    subgraph "Application Host Process"&#10;        H[Host]&#10;        C1[Client 1]&#10;        C2[Client 2]&#10;        C3[Client 3]&#10;        H --&gt; C1&#10;        H --&gt; C2&#10;        H --&gt; C3&#10;    end&#10;&#10;    subgraph "Local machine"&#10;        S1[Server 1&lt;br&gt;Files &amp; Git]&#10;        S2[Server 2&lt;br&gt;Database]&#10;        R1[("Local&lt;br&gt;Resource A")]&#10;        R2[("Local&lt;br&gt;Resource B")]&#10;&#10;        C1 --&gt; S1&#10;        C2 --&gt; S2&#10;        S1 &lt;--&gt; R1&#10;        S2 &lt;--&gt; R2&#10;    end&#10;&#10;    subgraph "Internet"&#10;        S3[Server 3&lt;br&gt;External APIs]&#10;        R3[("Remote&lt;br&gt;Resource C")]&#10;&#10;        C3 --&gt; S3&#10;        S3 &lt;--&gt; R3&#10;    end</code></pre>

### 东道主

东道方过程充当容器和协调员：

<details class="mcp-en"><summary>英文对照</summary><p>The host process acts as the container and coordinator:</p></details>

- 创建和管理多个客户端实例

<details class="mcp-en"><summary>英文对照</summary><p>- Creates and manages multiple client instances</p></details>

- 控制客户端连接权限和生命周期

<details class="mcp-en"><summary>英文对照</summary><p>- Controls client connection permissions and lifecycle</p></details>

- 执行安全政策和同意要求

<details class="mcp-en"><summary>英文对照</summary><p>- Enforces security policies and consent requirements</p></details>

- 处理用户授权决定

<details class="mcp-en"><summary>英文对照</summary><p>- Handles user authorization decisions</p></details>

- 协调AI/LLM的整合和采样

<details class="mcp-en"><summary>英文对照</summary><p>- Coordinates AI/LLM integration and sampling</p></details>

- 管理客户的上下文汇总

<details class="mcp-en"><summary>英文对照</summary><p>- Manages context aggregation across clients</p></details>

### 客户端

每个客户端由主机创建并维持一个孤立的服务器连接：

<details class="mcp-en"><summary>英文对照</summary><p>Each client is created by the host and maintains an isolated server connection:</p></details>

-每个服务器建立一个状态会话

<details class="mcp-en"><summary>英文对照</summary><p>- Establishes one stateful session per server</p></details>

- 处理协议谈判和能力交流

<details class="mcp-en"><summary>英文对照</summary><p>- Handles protocol negotiation and capability exchange</p></details>

- 双向路由协议消息

<details class="mcp-en"><summary>英文对照</summary><p>- Routes protocol messages bidirectionally</p></details>

- 管理订阅和通知

<details class="mcp-en"><summary>英文对照</summary><p>- Manages subscriptions and notifications</p></details>

- 维持服务器之间的安全界限

<details class="mcp-en"><summary>英文对照</summary><p>- Maintains security boundaries between servers</p></details>

宿主应用创建和管理多个客户端，每个客户端与特定服务器有1:1的关系。

<details class="mcp-en"><summary>英文对照</summary><p>A host application creates and manages multiple clients, with each client having a 1:1 relationship with a particular server.</p></details>

### 服务器

服务器提供专门的背景和能力：

<details class="mcp-en"><summary>英文对照</summary><p>Servers provide specialized context and capabilities:</p></details>

-通过 MCP 原始人来展示资源、工具和提示

<details class="mcp-en"><summary>英文对照</summary><p>- Expose resources, tools and prompts via MCP primitives</p></details>

- 独立地行使重点责任

<details class="mcp-en"><summary>英文对照</summary><p>- Operate independently with focused responsibilities</p></details>

-通过客户界面请求采样

<details class="mcp-en"><summary>英文对照</summary><p>- Request sampling through client interfaces</p></details>

- 必须遵守安全限制

<details class="mcp-en"><summary>英文对照</summary><p>- Must respect security constraints</p></details>

- 可以是当地进程或远程服务

<details class="mcp-en"><summary>英文对照</summary><p>- Can be local processes or remote services</p></details>

## 设计原则

MCP 其基础是若干关键设计原则，这些原则贯穿于其架构和执行：

<details class="mcp-en"><summary>英文对照</summary><p>MCP is built on several key design principles that inform its architecture and implementation:</p></details>

1. 服务器应该非常容易建造

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers should be extremely easy to build</p></details>

-宿主应用处理复杂的管弦乐责任

<details class="mcp-en"><summary>英文对照</summary><p>- Host applications handle complex orchestration responsibilities</p></details>

- 服务器侧重于具体、明确的能力

<details class="mcp-en"><summary>英文对照</summary><p>- Servers focus on specific, well-defined capabilities</p></details>

- 简单的接口尽量减少执行间接费用

<details class="mcp-en"><summary>英文对照</summary><p>- Simple interfaces minimize implementation overhead</p></details>

- 清除分离，使代码可以维护

<details class="mcp-en"><summary>英文对照</summary><p>- Clear separation enables maintainable code</p></details>

2. 服务器应高度可调和

<details class="mcp-en"><summary>英文对照</summary><p>2. Servers should be highly composable</p></details>

-每个服务器单独提供重点功能

<details class="mcp-en"><summary>英文对照</summary><p>- Each server provides focused functionality in isolation</p></details>

- 多个服务器可以无缝地组合

<details class="mcp-en"><summary>英文对照</summary><p>- Multiple servers can be combined seamlessly</p></details>

- 共享协议使互操作性得以实现

<details class="mcp-en"><summary>英文对照</summary><p>- Shared protocol enables interoperability</p></details>

- 模块设计支持扩展性

<details class="mcp-en"><summary>英文对照</summary><p>- Modular design supports extensibility</p></details>

3. 服务器不应该读取整个对话，也不应该“ 查看”其他服务器

<details class="mcp-en"><summary>英文对照</summary><p>3. Servers should not be able to read the whole conversation, nor "see into" other servers</p></details>

- 服务器只接收必要的背景信息

<details class="mcp-en"><summary>英文对照</summary><p>- Servers receive only necessary contextual information</p></details>

- 完全对话的历史留在东道主那里

<details class="mcp-en"><summary>英文对照</summary><p>- Full conversation history stays with the host</p></details>

- 每一个服务器连接保持隔离

<details class="mcp-en"><summary>英文对照</summary><p>- Each server connection maintains isolation</p></details>

- 交叉服务器的相互作用由主机控制

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-server interactions are controlled by the host</p></details>

-主机程序执行安全边界

<details class="mcp-en"><summary>英文对照</summary><p>- Host process enforces security boundaries</p></details>

4. 功能可以逐步添加到服务器和客户端中

<details class="mcp-en"><summary>英文对照</summary><p>4. Features can be added to servers and clients progressively</p></details>

- 核心协议提供最低要求的功能

<details class="mcp-en"><summary>英文对照</summary><p>- Core protocol provides minimal required functionality</p></details>

- 必要时可谈判增加能力

<details class="mcp-en"><summary>英文对照</summary><p>- Additional capabilities can be negotiated as needed</p></details>

- 服务器和客户端独立发展

<details class="mcp-en"><summary>英文对照</summary><p>- Servers and clients evolve independently</p></details>

-为将来的延伸设计的协议

<details class="mcp-en"><summary>英文对照</summary><p>- Protocol designed for future extensibility</p></details>

- 向后兼容性得到维护

<details class="mcp-en"><summary>英文对照</summary><p>- Backwards compatibility is maintained</p></details>

## 消息类型

MCP 基于 JSON-RPC 2.0 定义了三种核心消息类型：

[JSON-RPC 2.0](https://www.jsonrpc.org/specification)

<details class="mcp-en"><summary>英文对照</summary><p>MCP defines three core message types based on JSON-RPC 2.0:</p></details>

- 请求：有需要答复的方法和参数的双向信息

<details class="mcp-en"><summary>英文对照</summary><p>- Requests: Bidirectional messages with method and parameters expecting a response</p></details>

- 答复：成功结果或与具体请求ID匹配的错误

<details class="mcp-en"><summary>英文对照</summary><p>- Responses: Successful results or errors matching specific request IDs</p></details>

- 通知：无需答复的单向信息

<details class="mcp-en"><summary>英文对照</summary><p>- Notifications: One-way messages requiring no response</p></details>

每个消息类型都遵循 JSON-RPC 2.0 的规范，用于结构和发送语义。

<details class="mcp-en"><summary>英文对照</summary><p>Each message type follows the JSON-RPC 2.0 specification for structure and delivery semantics.</p></details>

## 能力谈判

模型上下文协议 使用基于能力的谈判系统，客户端和服务器在初始化过程中明确声明其支持的特性。 能力决定会话期间有哪些协议特征和原始物可供使用。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol uses a capability-based negotiation system where clients and servers explicitly declare their supported features during initialization. Capabilities determine which protocol features and primitives are available during a session.</p></details>

- 服务器宣布资源订阅、工具支持和快速模板等能力

<details class="mcp-en"><summary>英文对照</summary><p>- Servers declare capabilities like resource subscriptions, tool support, and prompt templates</p></details>

- 客户申报采样支助和通知处理等能力

<details class="mcp-en"><summary>英文对照</summary><p>- Clients declare capabilities like sampling support and notification handling</p></details>

- 双方必须在整个会议期间尊重已宣布的能力

<details class="mcp-en"><summary>英文对照</summary><p>- Both parties must respect declared capabilities throughout the session</p></details>

- 可通过延长议定书谈判增加能力

<details class="mcp-en"><summary>英文对照</summary><p>- Additional capabilities can be negotiated through extensions to the protocol</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Host&#10;    participant Client&#10;    participant Server&#10;&#10;    Host-&gt;&gt;+Client: Initialize client&#10;    Client-&gt;&gt;+Server: Initialize session with capabilities&#10;    Server--&gt;&gt;Client: Respond with supported capabilities&#10;&#10;    Note over Host,Server: Active Session with Negotiated Features&#10;&#10;    loop Client Requests&#10;        Host-&gt;&gt;Client: User- or model-initiated action&#10;        Client-&gt;&gt;Server: Request (tools/resources)&#10;        Server--&gt;&gt;Client: Response&#10;        Client--&gt;&gt;Host: Update UI or respond to model&#10;    end&#10;&#10;    loop Server Requests&#10;        Server-&gt;&gt;Client: Request (sampling)&#10;        Client-&gt;&gt;Host: Forward to AI&#10;        Host--&gt;&gt;Client: AI response&#10;        Client--&gt;&gt;Server: Response&#10;    end&#10;&#10;    loop Notifications&#10;        Server--)Client: Resource updates&#10;        Client--)Server: Status changes&#10;    end&#10;&#10;    Host-&gt;&gt;Client: Terminate&#10;    Client-&gt;&gt;-Server: End session&#10;    deactivate Server</code></pre>

每个能力解锁特定协议功能，供会话期间使用。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>Each capability unlocks specific protocol features for use during the session. For example:</p></details>

- 必须在服务器的能力中公布已执行的服务器功能

[服务端能力总览](/mcp/zh/specification/2024-11-05/server/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Implemented server features must be advertised in the server's capabilities</p></details>

- 发送资源订阅通知需要服务器声明订阅支持

<details class="mcp-en"><summary>英文对照</summary><p>- Emitting resource subscription notifications requires the server to declare subscription support</p></details>

- 工具引用要求服务器声明工具能力

<details class="mcp-en"><summary>英文对照</summary><p>- Tool invocation requires the server to declare tool capabilities</p></details>

- 采样要求客户端宣布其能力支持

[采样（Sampling）](/mcp/zh/specification/2024-11-05/client/sampling)

<details class="mcp-en"><summary>英文对照</summary><p>- Sampling requires the client to declare support in its capabilities</p></details>

这种能力谈判确保客户端和服务器在保持协议可扩展性的同时，对所支持的功能有明确的了解。

<details class="mcp-en"><summary>英文对照</summary><p>This capability negotiation ensures clients and servers have a clear understanding of supported functionality while maintaining protocol extensibility.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
