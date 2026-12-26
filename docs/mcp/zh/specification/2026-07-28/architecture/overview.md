---
title: "协议架构"
outline: 2
prev: false
next: false
editLink: false
---

# 协议架构

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/architecture/index.mdx)

> Architecture
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )遵循客户端-主机-服务器架构，每个主机可以运行多个客户端实例。 MCP 是无状态协议：每一份请求都是自成一体的，并带有自己的协议版本和能力。 这种架构使用户能够整合跨应用程序的AI能力，同时保持清晰的安全界限和孤立关切。 建于 JSON-RPC , MCP 提供了一项侧重于客户端和服务器间上下文交换的协议。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) follows a client-host-server architecture where each host can run multiple client instances. MCP is a stateless protocol: every request is self-contained and carries its own protocol version and capabilities. This architecture enables users to integrate AI capabilities across applications while maintaining clear security boundaries and isolating concerns. Built on JSON-RPC, MCP provides a protocol focused on context exchange between clients and servers.</p></details>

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

- 协调AI/LLM的整合

<details class="mcp-en"><summary>英文对照</summary><p>- Coordinates AI/LLM integration</p></details>

- 管理客户的上下文汇总

<details class="mcp-en"><summary>英文对照</summary><p>- Manages context aggregation across clients</p></details>

### 客户端

每个客户端由主机创建，并与一个服务器进行通信：

<details class="mcp-en"><summary>英文对照</summary><p>Each client is created by the host and communicates with exactly one server:</p></details>

- 与一个服务器进行交流

<details class="mcp-en"><summary>英文对照</summary><p>- Communicates with exactly one server</p></details>

- 将协议版本和能力附在每项请求中

<details class="mcp-en"><summary>英文对照</summary><p>- Attaches protocol version and capabilities to every request</p></details>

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

-在答复中通过 `InputRequiredResult` 请求客户输入(例如，引出\[^ 弃用-输入\])

<details class="mcp-en"><summary>英文对照</summary><p>- Request client input (e.g. elicitation[^deprecated-input]) via &#96;InputRequiredResult&#96; within a reply</p></details>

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

-每个服务器都保持隔离

<details class="mcp-en"><summary>英文对照</summary><p>- Each server maintains isolation</p></details>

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

## 能力谈判

模型上下文协议 使用基于能力的谈判系统，客户端和服务器在此声明其支持的功能。 客户端在每次请求中都包含其能力 `_meta.io.modelcontextprotocol/clientCapabilities` . 服务器发布其能力广告以回应 `server/discover` ，客户可以在任何其他前期能力发现请求之前拨打这些请求。

[服务发现](/mcp/zh/specification/2026-07-28/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol uses a capability-based negotiation system where clients and servers declare their supported features. Clients include their capabilities in &#96;_meta.io.modelcontextprotocol/clientCapabilities&#96; on every request. Servers advertise their capabilities in response to &#96;server/discover&#96;, which clients may call before any other request for up-front capability discovery.</p></details>

- 服务器宣布工具支持、资源订阅和快速模板等能力

<details class="mcp-en"><summary>英文对照</summary><p>- Servers declare capabilities like tool support, resource subscriptions, and prompt templates</p></details>

- 客户申报诸如诱导处理的能力

<details class="mcp-en"><summary>英文对照</summary><p>- Clients declare capabilities like elicitation handling</p></details>

- 双方在互动过程中必须尊重已宣布的能力

<details class="mcp-en"><summary>英文对照</summary><p>- Both parties must respect declared capabilities throughout the interaction</p></details>

- 可通过延长议定书谈判增加能力

<details class="mcp-en"><summary>英文对照</summary><p>- Additional capabilities can be negotiated through extensions to the protocol</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Host&#10;    participant Client&#10;    participant Server&#10;&#10;    opt Discovery&#10;        Client-&gt;&gt;Server: server/discover&#10;        Server--&gt;&gt;Client: supported versions + capabilities&#10;    end&#10;&#10;    loop Client Requests&#10;        Host-&gt;&gt;Client: User- or model-initiated action&#10;        Client-&gt;&gt;Server: Request (with _meta: version, clientCapabilities)&#10;        alt Server requires client input&#10;            Server--&gt;&gt;Client: InputRequiredResult (e.g. elicitation/create)&#10;            Client-&gt;&gt;Host: Ask user for input&#10;            Host--&gt;&gt;Client: User response&#10;            Client-&gt;&gt;Server: Original request (with input)&#10;        end&#10;        Server--&gt;&gt;Client: Response&#10;        Client--&gt;&gt;Host: Update UI or respond to model&#10;    end&#10;&#10;    opt Subscriptions&#10;        Client-&gt;&gt;Server: subscriptions/listen (toolsListChanged, resourceSubscriptions, …)&#10;        Server--)Client: notifications/subscriptions/acknowledged&#10;        loop Stream&#10;            Server--)Client: notifications/* (tagged with subscriptionId)&#10;        end&#10;    end</code></pre>

每个能力按要求解锁特定协议特征。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>Each capability unlocks specific protocol features on a per-request basis. For example:</p></details>

- 必须在服务器的能力中公布已执行的服务器功能

[服务端能力总览](/mcp/zh/specification/2026-07-28/server/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Implemented server features must be advertised in the server's capabilities</p></details>

- 接收资源更新通知需要打开一条 `subscriptions/listen` 流，其中包含所希望的资源URI

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>- Receiving resource update notifications requires opening a &#96;subscriptions/listen&#96; stream with the desired resource URIs</p></details>

- 工具引用要求服务器声明工具能力

[工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools)

<details class="mcp-en"><summary>英文对照</summary><p>- Tool invocation requires the server to declare tool capabilities</p></details>

这种能力谈判确保客户端和服务器在保持协议可扩展性的同时，对所支持的功能有明确的了解。

<details class="mcp-en"><summary>英文对照</summary><p>This capability negotiation ensures clients and servers have a clear understanding of supported functionality while maintaining protocol extensibility.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
