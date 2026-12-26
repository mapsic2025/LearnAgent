---
title: "MCP 架构概览"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# MCP 架构概览

[译文目录](/mcp/official)　/　2025-06-18 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2025-06-18/learn/architecture.mdx)

> Architecture overview
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本文概述模型上下文协议（MCP）的范围与核心概念，并用实例逐一说明。

[scope](https://modelcontextprotocol.io/docs/2025-06-18/learn/architecture#scope) · [core concepts](https://modelcontextprotocol.io/docs/2025-06-18/learn/architecture#concepts-of-mcp) · [example](https://modelcontextprotocol.io/docs/2025-06-18/learn/architecture#example)

<details class="mcp-en"><summary>英文对照</summary><p>This overview of the Model Context Protocol (MCP) discusses its scope and core concepts, and provides an example demonstrating each core concept.</p></details>

MCP SDK 封装了许多细节，因此大多数开发者可以重点阅读数据层协议部分。那里说明了 MCP 服务器如何为 AI 应用提供上下文。

[data layer protocol](https://modelcontextprotocol.io/docs/2025-06-18/learn/architecture#data-layer-protocol)

<details class="mcp-en"><summary>英文对照</summary><p>Because MCP SDKs abstract away many concerns, most developers will likely find the data layer protocol section to be the most useful. It discusses how MCP servers can provide context to an AI application.</p></details>

具体的实现细节，请查阅所用编程语言的 SDK 文档。

[官方 SDK](/mcp/zh/docs/2025-06-18/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>For specific implementation details, please refer to the documentation for your language-specific SDK.</p></details>

## 适用范围

模型上下文协议涵盖以下项目。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol includes the following projects:</p></details>

- MCP 规范规定了客户端和服务器需要满足的实现要求。

[MCP Specification](https://modelcontextprotocol.io/specification/latest)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Specification: A specification of MCP that outlines the implementation requirements for clients and servers.</p></details>

- MCP SDK 为多种编程语言实现协议。

[官方 SDK](/mcp/zh/docs/2025-06-18/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP SDKs: SDKs for different programming languages that implement MCP.</p></details>

- MCP 开发工具用于开发客户端与服务器，例如 MCP Inspector。

[MCP Inspector](https://github.com/modelcontextprotocol/inspector)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Development Tools: Tools for developing MCP servers and clients, including the MCP Inspector</p></details>

- MCP 参考服务器提供可供参考的服务端实现。

[参考链接](https://github.com/modelcontextprotocol/servers)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Reference Server Implementations: Reference implementations of MCP servers.</p></details>

**说明**

MCP 只规定如何交换上下文。AI 应用如何使用大语言模型、如何管理取得的上下文，均由应用决定。

<details class="mcp-en"><summary>英文对照</summary><p>MCP focuses solely on the protocol for context exchange—it does not dictate how AI applications use LLMs or manage the provided context.</p></details>

## MCP 的核心概念

### 参与者

MCP 采用客户端与服务器架构。宿主是 Claude Code、Claude Desktop 等 AI 应用。它为每个要连接的服务器创建一个 MCP 客户端，每个客户端单独维护与对应服务器的连接。

[Claude Code](https://www.anthropic.com/claude-code) · [Claude Desktop](https://www.claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>MCP follows a client-server architecture where an MCP host — an AI application like Claude Code or Claude Desktop — establishes connections to one or more MCP servers. The MCP host accomplishes this by creating one MCP client for each MCP server. Each MCP client maintains a dedicated connection with its corresponding MCP server.</p></details>

使用标准输入输出（stdio）的本地服务器通常只服务一个 MCP 客户端。使用 Streamable HTTP 的远程服务器通常可以服务多个客户端。

<details class="mcp-en"><summary>英文对照</summary><p>Local MCP servers that use the STDIO transport typically serve a single MCP client, whereas remote MCP servers that use the Streamable HTTP transport will typically serve many MCP clients.</p></details>

架构中的主要参与者如下。

<details class="mcp-en"><summary>英文对照</summary><p>The key participants in the MCP architecture are:</p></details>

- MCP 宿主负责协调和管理一个或多个 MCP 客户端。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Host: The AI application that coordinates and manages one or multiple MCP clients</p></details>

- MCP 客户端负责保持与服务器的连接，并为宿主获取上下文。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Client: A component that maintains a connection to an MCP server and obtains context from an MCP server for the MCP host to use</p></details>

- MCP 服务器是向客户端提供上下文的程序。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Server: A program that provides context to MCP clients</p></details>

以 Visual Studio Code 为例。作为宿主，连接 Sentry MCP 服务器时，VS Code 运行时会创建一个客户端对象来维护该连接。随后再接入本地文件系统服务器时，运行时会单独创建另一个客户端对象。

[Sentry MCP server](https://docs.sentry.io/product/sentry-mcp/) · [local filesystem server](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)

<details class="mcp-en"><summary>英文对照</summary><p>For example: Visual Studio Code acts as an MCP host. When Visual Studio Code establishes a connection to an MCP server, such as the Sentry MCP server, the Visual Studio Code runtime instantiates an MCP client object that maintains the connection to the Sentry MCP server. When Visual Studio Code subsequently connects to another MCP server, such as the local filesystem server, the Visual Studio Code runtime instantiates an additional MCP client object to maintain this connection.</p></details>

*mermaid*

<pre v-pre><code>graph TB&#10;    subgraph "MCP Host (AI Application)"&#10;        Client1["MCP Client 1"]&#10;        Client2["MCP Client 2"]&#10;        Client3["MCP Client 3"]&#10;        Client4["MCP Client 4"]&#10;    end&#10;&#10;    ServerA["MCP Server A - Local&lt;br/&gt;(e.g. Filesystem)"]&#10;    ServerB["MCP Server B - Local&lt;br/&gt;(e.g. Database)"]&#10;    ServerC["MCP Server C - Remote&lt;br/&gt;(e.g. Sentry)"]&#10;&#10;    Client1 ---|"Dedicated&lt;br/&gt;connection"| ServerA&#10;    Client2 ---|"Dedicated&lt;br/&gt;connection"| ServerB&#10;    Client3 ---|"Dedicated&lt;br/&gt;connection"| ServerC&#10;    Client4 ---|"Dedicated&lt;br/&gt;connection"| ServerC</code></pre>

「MCP 服务器」指提供上下文数据的程序，运行地点不限。例如 Claude 桌面版通过标准输入输出（stdio）启动文件系统服务器，两个进程在同一台机器上运行，通常称为本地 MCP 服务器。Sentry 官方 MCP 服务器运行在 Sentry 平台上，使用 Streamable HTTP 传输，通常称为远程 MCP 服务器。

[filesystem server](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem) · [Sentry MCP server](https://docs.sentry.io/product/sentry-mcp/)

<details class="mcp-en"><summary>英文对照</summary><p>Note that MCP server refers to the program that serves context data, regardless of where it runs. MCP servers can execute locally or remotely. For example, when Claude Desktop launches the filesystem server, the server runs locally on the same machine because it uses the STDIO transport. This is commonly referred to as a "local" MCP server. The official Sentry MCP server runs on the Sentry platform, and uses the Streamable HTTP transport. This is commonly referred to as a "remote" MCP server.</p></details>

### 协议分层

MCP 分为两层。

<details class="mcp-en"><summary>英文对照</summary><p>MCP consists of two layers:</p></details>

- 数据层：定义基于客户端-服务器通信的 JSON-RPC 协议，包括生命周期管理，以及核心原始，如工具，资源，提示和通知。

<details class="mcp-en"><summary>英文对照</summary><p>- Data layer: Defines the JSON-RPC based protocol for client-server communication, including lifecycle management, and core primitives, such as tools, resources, prompts and notifications.</p></details>

- 传输层规定数据交换使用的通信机制和通道，涵盖各传输方式的连接建立、消息分帧和授权。

<details class="mcp-en"><summary>英文对照</summary><p>- Transport layer: Defines the communication mechanisms and channels that enable data exchange between clients and servers, including transport-specific connection establishment, message framing, and authorization.</p></details>

从概念上看，数据层在内，传输层在外。

<details class="mcp-en"><summary>英文对照</summary><p>Conceptually the data layer is the inner layer, while the transport layer is the outer layer.</p></details>

#### 数据层

数据层使用基于 JSON-RPC 2.0 的交换协议，规定消息的结构和含义，主要包括以下功能。

[JSON-RPC 2.0](https://www.jsonrpc.org/)

<details class="mcp-en"><summary>英文对照</summary><p>The data layer implements a JSON-RPC 2.0 based exchange protocol that defines the message structure and semantics. This layer includes:</p></details>

- 生命周期管理：处理连接初始化、能力谈判和客户端与服务器之间的连接终止

<details class="mcp-en"><summary>英文对照</summary><p>- Lifecycle management: Handles connection initialization, capability negotiation, and connection termination between clients and servers</p></details>

- 服务器能力。工具让 AI 执行操作，资源提供上下文数据，提示模板为客户端交互提供可复用的内容。

<details class="mcp-en"><summary>英文对照</summary><p>- Server features: Enables servers to provide core functionality including tools for AI actions, resources for context data, and prompts for interaction templates from and to the client</p></details>

- 客户端特性：允许服务器要求客户端从主机LLM中进行采样，从用户中获取输入，并日志消息给客户端

<details class="mcp-en"><summary>英文对照</summary><p>- Client features: Enables servers to ask the client to sample from the host LLM, elicit input from the user, and log messages to the client</p></details>

- 通用功能。通知可用于实时更新，也可以跟踪耗时操作的进度。

<details class="mcp-en"><summary>英文对照</summary><p>- Utility features: Supports additional capabilities like notifications for real-time updates and progress tracking for long-running operations</p></details>

#### 传输层

传输层管理客户端与服务器之间的通信通道和身份验证，负责建立连接、划分消息边界并保障通信安全。

<details class="mcp-en"><summary>英文对照</summary><p>The transport layer manages communication channels and authentication between clients and servers. It handles connection establishment, message framing, and secure communication between MCP participants.</p></details>

MCP 支持两种传输机制。

<details class="mcp-en"><summary>英文对照</summary><p>MCP supports two transport mechanisms:</p></details>

- 标准输入输出（stdio）。同一台机器上的本地进程直接通过标准输入输出流通信，没有网络开销。

<details class="mcp-en"><summary>英文对照</summary><p>- Stdio transport: Uses standard input/output streams for direct process communication between local processes on the same machine, providing optimal performance with no network overhead.</p></details>

- Streamable HTTP。客户端通过 HTTP POST 发送消息，服务器可选用服务器发送事件（SSE）实现流式传输。这种方式支持远程通信，可配合不记名令牌（Bearer Token）、API 密钥、自定义请求头等 HTTP 身份验证方式。MCP 建议通过 OAuth 获取身份验证令牌。

<details class="mcp-en"><summary>英文对照</summary><p>- Streamable HTTP transport: Uses HTTP POST for client-to-server messages with optional Server-Sent Events for streaming capabilities. This transport enables remote server communication and supports standard HTTP authentication methods including bearer tokens, API keys, and custom headers. MCP recommends using OAuth to obtain authentication tokens.</p></details>

传输层隐藏了底层通信细节，因此不同传输方式都可以使用相同的 JSON-RPC 2.0 消息格式。

<details class="mcp-en"><summary>英文对照</summary><p>The transport layer abstracts communication details from the protocol layer, enabling the same JSON-RPC 2.0 message format across all transport mechanisms.</p></details>

### 数据层协议

MCP 的一个核心部分是定义 MCP 客户端和 MCP 服务器之间的计划与语义。 开发者们很可能会发现数据层——特别是原始人集——是 MCP 中最有趣的部分。 其部分 MCP 定义了开发者如何从 MCP 服务器到 MCP 客户端共享上下文。

[primitives](https://modelcontextprotocol.io/docs/2025-06-18/learn/architecture#primitives)

<details class="mcp-en"><summary>英文对照</summary><p>A core part of MCP is defining the schema and semantics between MCP clients and MCP servers. Developers will likely find the data layer — in particular, the set of primitives — to be the most interesting part of MCP. It is the part of MCP that defines the ways developers can share context from MCP servers to MCP clients.</p></details>

MCP 使用 JSON-RPC 2.0 作为其基础RPC协议。 客户端和服务器互相发送请求，并做出相应回应。 在不需要答复时，可使用通知。

[JSON-RPC 2.0](https://www.jsonrpc.org/)

<details class="mcp-en"><summary>英文对照</summary><p>MCP uses JSON-RPC 2.0 as its underlying RPC protocol. Client and servers send requests to each other and respond accordingly. Notifications can be used when no response is required.</p></details>

#### 生命周期管理

MCP 是一种状态性协议，要求生命周期管理。 生命周期管理的目的是谈判客户端和服务器支持的能力。 详细信息可见于规范，示例展示了初始化序列。

[生命周期](/mcp/zh/specification/2025-06-18/basic/lifecycle) · [example](https://modelcontextprotocol.io/docs/2025-06-18/learn/architecture#example)

<details class="mcp-en"><summary>英文对照</summary><p>MCP is a stateful protocol that requires lifecycle management. The purpose of lifecycle management is to negotiate the capabilities that both client and server support. Detailed information can be found in the specification, and the example showcases the initialization sequence.</p></details>

#### 基本构件

MCP 原始人是 MCP 内部最重要的概念。 它们定义了客户端和服务器可以互相提供什么。 这些原始语指定了可以与AI应用程序共享的上下文信息类型以及可以执行的行动范围。

<details class="mcp-en"><summary>英文对照</summary><p>MCP primitives are the most important concept within MCP. They define what clients and servers can offer each other. These primitives specify the types of contextual information that can be shared with AI applications and the range of actions that can be performed.</p></details>

MCP 定义了三种核心原始，\_servers\_可以曝光：

<details class="mcp-en"><summary>英文对照</summary><p>MCP defines three core primitives that _servers_ can expose:</p></details>

- 工具：AI应用程序可以引用的可执行功能来进行动作(例如文件操作，API调用，数据库查询).

<details class="mcp-en"><summary>英文对照</summary><p>- Tools: Executable functions that AI applications can invoke to perform actions (e.g., file operations, API calls, database queries)</p></details>

- 资源：向AI应用程序提供背景信息的数据来源(例如文件内容、数据库记录、API回复)

<details class="mcp-en"><summary>英文对照</summary><p>- Resources: Data sources that provide contextual information to AI applications (e.g., file contents, database records, API responses)</p></details>

- 提示：可重复使用的模板，有助于与语言模型进行结构化互动(例如系统提示，几拍实例)

<details class="mcp-en"><summary>英文对照</summary><p>- Prompts: Reusable templates that help structure interactions with language models (e.g., system prompts, few-shot examples)</p></details>

每种原始类型都有相关方法用于发现( `*/list` )，检索( `*/get` )，在某些情况下，执行( `tools/call` ). MCP 客户端将使用 `*/list` 方法发现可用的原始物。 例如，客户端可以先列出所有可用的工具( `tools/list` )，然后执行。 这种设计允许上市是动态的。

<details class="mcp-en"><summary>英文对照</summary><p>Each primitive type has associated methods for discovery (&#96;*/list&#96;), retrieval (&#96;*/get&#96;), and in some cases, execution (&#96;tools/call&#96;). MCP clients will use the &#96;*/list&#96; methods to discover available primitives. For example, a client can first list all available tools (&#96;tools/list&#96;) and then execute them. This design allows listings to be dynamic.</p></details>

具体的例子，考虑一个 MCP 服务器，提供数据库的上下文。 它可以揭露查询数据库的工具，这种资源包含数据库的图案，以及包含与工具互动的几组镜头实例的提示。

<details class="mcp-en"><summary>英文对照</summary><p>As a concrete example, consider an MCP server that provides context about a database. It can expose tools for querying the database, a resource that contains the schema of the database, and a prompt that includes few-shot examples for interacting with the tools.</p></details>

有关服务器原始物的更多细节，参见服务器概念。

<details class="mcp-en"><summary>英文对照</summary><p>For more details about server primitives see server concepts.</p></details>

MCP 也定义了\_客户\_可以曝光的原始人。 这些原始人允许 MCP 服务器作者建立更丰富的交互。

<details class="mcp-en"><summary>英文对照</summary><p>MCP also defines primitives that _clients_ can expose. These primitives allow MCP server authors to build richer interactions.</p></details>

- 抽样：允许服务器从客户端的AI应用程序中请求语言模型完成。 当服务器作者想要访问语言模型时，这很有用，但希望保持模型独立，而不将语言模型SDK包含在他们的 MCP 服务器中。 他们可以使用 `sampling/createMessage` 方法，从客户端的AI应用程序中请求语言模型完成。

<details class="mcp-en"><summary>英文对照</summary><p>- Sampling: Allows servers to request language model completions from the client's AI application. This is useful when server authors want access to a language model, but want to stay model-independent and not include a language model SDK in their MCP server. They can use the &#96;sampling/createMessage&#96; method to request a language model completion from the client's AI application.</p></details>

- 以利诱语：允许服务器要求用户提供更多信息。 当服务器作者想要从用户那里获得更多信息，或者请求确认一个动作时，此操作是有用的。 他们可以使用 `elicitation/create` 方法要求用户提供补充信息。

<details class="mcp-en"><summary>英文对照</summary><p>- Elicitation: Allows servers to request additional information from users. This is useful when server authors want to get more information from the user, or ask for confirmation of an action. They can use the &#96;elicitation/create&#96; method to request additional information from the user.</p></details>

- 日志：允许服务器向客户端发送日志消息，以进行调试和监测。

<details class="mcp-en"><summary>英文对照</summary><p>- Logging: Enables servers to send log messages to clients for debugging and monitoring purposes.</p></details>

更多关于客户端原始人的细节，参见客户端概念。

<details class="mcp-en"><summary>英文对照</summary><p>For more details about client primitives see client concepts.</p></details>

除了服务器和客户端原始，协议还提供了交叉的实用原始，可以增强请求的执行方式：

<details class="mcp-en"><summary>英文对照</summary><p>Besides server and client primitives, the protocol offers cross-cutting utility primitives that augment how requests are executed:</p></details>

- 任务(实验):可允许延迟结果检索和对 MCP 请求进行状态跟踪的持久执行包装(例如，昂贵的计算、工作流程自动化、批处理、多步骤操作)

<details class="mcp-en"><summary>英文对照</summary><p>- Tasks (Experimental): Durable execution wrappers that enable deferred result retrieval and status tracking for MCP requests (e.g., expensive computations, workflow automation, batch processing, multi-step operations)</p></details>

#### 通知

协议支持实时通知，以便在服务器和客户端之间实现动态更新。 例如，当服务器可用的工具发生变化——例如当新的功能可用或现有工具被修改——服务器可以发送工具更新通知，向连接的客户端通报这些变化。 通知作为 JSON-RPC 2.0 通知消息发送(无需期待回复)，并使得 MCP 服务器能够向连接客户端提供实时更新。

<details class="mcp-en"><summary>英文对照</summary><p>The protocol supports real-time notifications to enable dynamic updates between servers and clients. For example, when a server's available tools change—such as when new functionality becomes available or existing tools are modified—the server can send tool update notifications to inform connected clients about these changes. Notifications are sent as JSON-RPC 2.0 notification messages (without expecting a response) and enable MCP servers to provide real-time updates to connected clients.</p></details>

## 示例

### 数据层

本节提供一个 MCP 客户端-服务器交互的一步步走过，侧重于数据层协议。 我们将用 JSON-RPC 2.0 信息演示生命周期序列，工具操作，以及通知。

<details class="mcp-en"><summary>英文对照</summary><p>This section provides a step-by-step walkthrough of an MCP client-server interaction, focusing on the data layer protocol. We'll demonstrate the lifecycle sequence, tool operations, and notifications using JSON-RPC 2.0 messages.</p></details>

#### 初始化(生命周期管理)

MCP 开始通过能力谈判握手来进行生命周期管理。 如生命周期管理一节所述，客户端发送 `initialize` 请求建立连接并商谈支持的特性。

[lifecycle management](https://modelcontextprotocol.io/docs/2025-06-18/learn/architecture#lifecycle-management)

<details class="mcp-en"><summary>英文对照</summary><p>MCP begins with lifecycle management through a capability negotiation handshake. As described in the lifecycle management section, the client sends an &#96;initialize&#96; request to establish the connection and negotiate supported features.</p></details>

*json Initialize Request*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "initialize",&#10;  "params": {&#10;    "protocolVersion": "2025-06-18",&#10;    "capabilities": {&#10;      "elicitation": {}&#10;    },&#10;    "clientInfo": {&#10;      "name": "example-client",&#10;      "version": "1.0.0"&#10;    }&#10;  }&#10;}</code></pre>

*json Initialize Response*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "protocolVersion": "2025-06-18",&#10;    "capabilities": {&#10;      "tools": {&#10;        "listChanged": true&#10;      },&#10;      "resources": {}&#10;    },&#10;    "serverInfo": {&#10;      "name": "example-server",&#10;      "version": "1.0.0"&#10;    }&#10;  }&#10;}</code></pre>

#### 理解初始化交换

初始化过程是 MCP 生命周期管理的一个关键部分，服务于几个关键目的：

<details class="mcp-en"><summary>英文对照</summary><p>The initialization process is a key part of MCP's lifecycle management and serves several critical purposes:</p></details>

1. 协议版本谈判： `protocolVersion` 字段(如 " 2025-06-18 " )确保客户端和服务器都使用兼容的协议版本。 这可以防止当不同版本试图交互时可能出现的通信错误。 如果未就相互兼容的版本进行谈判，则该连接应终止。

<details class="mcp-en"><summary>英文对照</summary><p>1. Protocol Version Negotiation: The &#96;protocolVersion&#96; field (e.g., "2025-06-18") ensures both client and server are using compatible protocol versions. This prevents communication errors that could occur when different versions attempt to interact. If a mutually compatible version is not negotiated, the connection should be terminated.</p></details>

2. 能力发现： `capabilities` 对象允许每个缔约方声明它们支持的特性，包括它们能处理的原始特性(工具，资源，提示)以及它们是否支持通知等特性。 这样可以避免不支持的行动，从而实现有效的通信。

[primitives](https://modelcontextprotocol.io/docs/2025-06-18/learn/architecture#primitives) · [notifications](https://modelcontextprotocol.io/docs/2025-06-18/learn/architecture#notifications)

<details class="mcp-en"><summary>英文对照</summary><p>2. Capability Discovery: The &#96;capabilities&#96; object allows each party to declare what features they support, including which primitives they can handle (tools, resources, prompts) and whether they support features like notifications. This enables efficient communication by avoiding unsupported operations.</p></details>

3. 身份交换： `clientInfo` 和 `serverInfo` 对象提供身份识别和版本信息，用于调试和兼容目的。

<details class="mcp-en"><summary>英文对照</summary><p>3. Identity Exchange: The &#96;clientInfo&#96; and &#96;serverInfo&#96; objects provide identification and versioning information for debugging and compatibility purposes.</p></details>

能力谈判证明 MCP 原始人是如何被宣布的：

<details class="mcp-en"><summary>英文对照</summary><p>In this example, the capability negotiation demonstrates how MCP primitives are declared:</p></details>

客户能力：

<details class="mcp-en"><summary>英文对照</summary><p>Client Capabilities:</p></details>

- `"elicitation": {}` - 客户端声明可以与用户交互请求配合(可以接受 `elicitation/create` 方法调用)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"elicitation": &#123;&#125;&#96; - The client declares it can work with user interaction requests (can receive &#96;elicitation/create&#96; method calls)</p></details>

服务器能力：

<details class="mcp-en"><summary>英文对照</summary><p>Server Capabilities:</p></details>

- `"tools": {"listChanged": true}` - 服务器支持原始工具，并在其工具列表更改时发送 `tools/list_changed` 通知

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"tools": &#123;"listChanged": true&#125;&#96; - The server supports the tools primitive AND can send &#96;tools/list_changed&#96; notifications when its tool list changes</p></details>

- `"resources": {}` - 服务器也支持原始资源(可以处理 `resources/list` 和 `resources/read` 方法)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"resources": &#123;&#125;&#96; - The server also supports the resources primitive (can handle &#96;resources/list&#96; and &#96;resources/read&#96; methods)</p></details>

成功初始化后，客户端会发出通知，表示其准备：

<details class="mcp-en"><summary>英文对照</summary><p>After successful initialization, the client sends a notification to indicate it's ready:</p></details>

*json Notification*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/initialized"&#10;}</code></pre>

#### AI 应用如何使用这项能力

在初始化过程中，AI应用程序的 MCP 客户端管理器建立了连接，以配置服务器，并存储其能力，供日后使用。 应用程序利用这些信息来确定哪些服务器可以提供特定类型的功能(工具，资源，提示)，以及它们是否支持实时更新。

<details class="mcp-en"><summary>英文对照</summary><p>During initialization, the AI application's MCP client manager establishes connections to configured servers and stores their capabilities for later use. The application uses this information to determine which servers can provide specific types of functionality (tools, resources, prompts) and whether they support real-time updates.</p></details>

*python Pseudo-code for AI application initialization*

<pre v-pre><code># Pseudo Code&#10;async with stdio_client(server_config) as (read, write):&#10;    async with ClientSession(read, write) as session:&#10;        init_response = await session.initialize()&#10;        if init_response.capabilities.tools:&#10;            app.register_mcp_server(session, supports_tools=True)&#10;        app.set_server_ready(session)</code></pre>

#### 发现工具（基本构件）

现在连接已经建立，客户端可以通过发送 `tools/list` 请求来发现可用的工具。 这个请求对于 MCP 的工具发现机制是根本性的——它允许客户在尝试使用之前了解服务器上有哪些工具可用。

<details class="mcp-en"><summary>英文对照</summary><p>Now that the connection is established, the client can discover available tools by sending a &#96;tools/list&#96; request. This request is fundamental to MCP's tool discovery mechanism — it allows clients to understand what tools are available on the server before attempting to use them.</p></details>

*json Tools List Request*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "tools/list"&#10;}</code></pre>

*json Tools List Response*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "tools": [&#10;      {&#10;        "name": "calculator_arithmetic",&#10;        "title": "Calculator",&#10;        "description": "Perform mathematical calculations including basic arithmetic, trigonometric functions, and algebraic operations",&#10;        "inputSchema": {&#10;          "type": "object",&#10;          "properties": {&#10;            "expression": {&#10;              "type": "string",&#10;              "description": "Mathematical expression to evaluate (e.g., '2 + 3 * 4', 'sin(30)', 'sqrt(16)')"&#10;            }&#10;          },&#10;          "required": ["expression"]&#10;        }&#10;      },&#10;      {&#10;        "name": "weather_current",&#10;        "title": "Weather Information",&#10;        "description": "Get current weather information for any location worldwide",&#10;        "inputSchema": {&#10;          "type": "object",&#10;          "properties": {&#10;            "location": {&#10;              "type": "string",&#10;              "description": "City name, address, or coordinates (latitude,longitude)"&#10;            },&#10;            "units": {&#10;              "type": "string",&#10;              "enum": ["metric", "imperial", "kelvin"],&#10;              "description": "Temperature units to use in response",&#10;              "default": "metric"&#10;            }&#10;          },&#10;          "required": ["location"]&#10;        }&#10;      }&#10;    ]&#10;  }&#10;}</code></pre>

#### 解读工具发现请求

`tools/list` 请求很简单，包含没有参数。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;tools/list&#96; request is simple, containing no parameters.</p></details>

#### 解读工具发现响应

回复包含一个 `tools` 阵列，该阵列提供了每个可用工具的全面元数据。 这种基于阵列的结构允许服务器同时暴露多种工具，同时保持不同功能之间的清晰界限。

<details class="mcp-en"><summary>英文对照</summary><p>The response contains a &#96;tools&#96; array that provides comprehensive metadata about each available tool. This array-based structure allows servers to expose multiple tools simultaneously while maintaining clear boundaries between different functionalities.</p></details>

响应中的每个工具对象包括几个关键领域：

<details class="mcp-en"><summary>英文对照</summary><p>Each tool object in the response includes several key fields:</p></details>

- `name` :服务器命名空间内工具的独有标识符。 这作为工具执行的主要关键，应当遵循明确的命名模式(例如 `calculator_arithmetic` 而不仅仅是 `calculate` ).

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;name&#96;: A unique identifier for the tool within the server's namespace. This serves as the primary key for tool execution and should follow a clear naming pattern (e.g., &#96;calculator_arithmetic&#96; rather than just &#96;calculate&#96;)</p></details>

- `title` :客户端可以向用户展示的工具的可人读显示名称

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;title&#96;: A human-readable display name for the tool that clients can show to users</p></details>

- `description` :工具的用途和何时使用的详细解释

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;description&#96;: Detailed explanation of what the tool does and when to use it</p></details>

- `inputSchema` :A JSON Schema ，定义预期输入参数，使类型得到验证，并提供有关所需参数和可选参数的明确文件

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;inputSchema&#96;: A JSON Schema that defines the expected input parameters, enabling type validation and providing clear documentation about required and optional parameters</p></details>

#### AI 应用如何使用这项能力

AI应用程序从所有连接的 MCP 服务器中获取可用的工具，并将其组合成语言模型可以访问的统一工具注册。 这使得LLM能够理解它能执行什么动作，并在对话中自动生成适当的工具调用。

<details class="mcp-en"><summary>英文对照</summary><p>The AI application fetches available tools from all connected MCP servers and combines them into a unified tool registry that the language model can access. This allows the LLM to understand what actions it can perform and automatically generates the appropriate tool calls during conversations.</p></details>

*python Pseudo-code for AI application tool discovery*

<pre v-pre><code># Pseudo-code using MCP Python SDK patterns&#10;available_tools = []&#10;for session in app.mcp_server_sessions():&#10;    tools_response = await session.list_tools()&#10;    available_tools.extend(tools_response.tools)&#10;conversation.register_available_tools(available_tools)</code></pre>

#### 执行工具（基本构件）

客户端现在可以使用 `tools/call` 方法执行一个工具。 这说明 MCP 原始人在实践中是如何使用的：在发现可用工具后，客户端可以用适当的论据来引用。

<details class="mcp-en"><summary>英文对照</summary><p>The client can now execute a tool using the &#96;tools/call&#96; method. This demonstrates how MCP primitives are used in practice: after discovering available tools, the client can invoke them with appropriate arguments.</p></details>

#### 解读工具执行请求

`tools/call` 请求遵循一种结构化格式，确保类型安全，并确保客户端与服务器之间的清晰通信。 注意我们使用从发现回复( `weather_current` )中得出的正则工具名称，而不是简化名称：

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;tools/call&#96; request follows a structured format that ensures type safety and clear communication between client and server. Note that we're using the proper tool name from the discovery response (&#96;weather_current&#96;) rather than a simplified name:</p></details>

*json Tool Call Request*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "method": "tools/call",&#10;  "params": {&#10;    "name": "weather_current",&#10;    "arguments": {&#10;      "location": "San Francisco",&#10;      "units": "imperial"&#10;    }&#10;  }&#10;}</code></pre>

*json Tool Call Response*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "result": {&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "Current weather in San Francisco: 68°F, partly cloudy with light winds from the west at 8 mph. Humidity: 65%"&#10;      }&#10;    ]&#10;  }&#10;}</code></pre>

#### 工具执行的关键要素

请求结构包括几个重要组成部分：

<details class="mcp-en"><summary>英文对照</summary><p>The request structure includes several important components:</p></details>

1. `name` :必须准确匹配发现响应中的工具名称( `weather_current` ). 这保证了服务器能够正确识别哪个工具可以执行。

<details class="mcp-en"><summary>英文对照</summary><p>1. &#96;name&#96;: Must match exactly the tool name from the discovery response (&#96;weather_current&#96;). This ensures the server can correctly identify which tool to execute.</p></details>

2. `arguments` :包含工具的 `inputSchema` 定义的输入参数。 举例来说：

<details class="mcp-en"><summary>英文对照</summary><p>2. &#96;arguments&#96;: Contains the input parameters as defined by the tool's &#96;inputSchema&#96;. In this example:</p></details>

- `location` :"旧金山"(需要参数)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;location&#96;: "San Francisco" (required parameter)</p></details>

- `units` :"imerial"(可选参数，默认为"metery"，如果未指定的话)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;units&#96;: "imperial" (optional parameter, defaults to "metric" if not specified)</p></details>

3. JSON-RPC 结构：使用标准 JSON-RPC 2.0 格式，具有独特的 `id` 用于请求-响应关联。

<details class="mcp-en"><summary>英文对照</summary><p>3. JSON-RPC Structure: Uses standard JSON-RPC 2.0 format with unique &#96;id&#96; for request-response correlation.</p></details>

#### 解读工具执行响应

回应显示 MCP 灵活的内容系统：

<details class="mcp-en"><summary>英文对照</summary><p>The response demonstrates MCP's flexible content system:</p></details>

1. `content` 矩阵：工具回复返回一系列内容对象，允许丰富的多格式回复(文本，图像，资源等).

<details class="mcp-en"><summary>英文对照</summary><p>1. &#96;content&#96; Array: Tool responses return an array of content objects, allowing for rich, multi-format responses (text, images, resources, etc.)</p></details>

2. 内容类型：每个内容对象都有 `type` 字段。 在这个例子中， `"type": "text"` 表示纯文本内容，但 MCP 支持不同使用大小写的不同内容类型。

<details class="mcp-en"><summary>英文对照</summary><p>2. Content Types: Each content object has a &#96;type&#96; field. In this example, &#96;"type": "text"&#96; indicates plain text content, but MCP supports various content types for different use cases.</p></details>

3. 结构化输出：响应提供了AI应用程序可以作为语言模型交互的上下文而使用的可操作信息。

<details class="mcp-en"><summary>英文对照</summary><p>3. Structured Output: The response provides actionable information that the AI application can use as context for language model interactions.</p></details>

这种执行模式允许AI应用程序动态地引用服务器功能，并接收结构化的响应，可以融入与语言模型的对话中。

<details class="mcp-en"><summary>英文对照</summary><p>This execution pattern allows AI applications to dynamically invoke server functionality and receive structured responses that can be integrated into conversations with language models.</p></details>

#### AI 应用如何使用这项能力

当语言模型决定在一个对话期间使用工具时，AI应用程序会拦截工具调用，将其引导到合适的 MCP 服务器，执行，并将结果返回到LLM，作为对话流的一部分。 这使得LLM能够访问实时数据，并在外部世界中进行行动。

<details class="mcp-en"><summary>英文对照</summary><p>When the language model decides to use a tool during a conversation, the AI application intercepts the tool call, routes it to the appropriate MCP server, executes it, and returns the results back to the LLM as part of the conversation flow. This enables the LLM to access real-time data and perform actions in the external world.</p></details>

*python*

<pre v-pre><code># Pseudo-code for AI application tool execution&#10;async def handle_tool_call(conversation, tool_name, arguments):&#10;    session = app.find_mcp_session_for_tool(tool_name)&#10;    result = await session.call_tool(tool_name, arguments)&#10;    conversation.add_tool_result(result.content)</code></pre>

#### 实时更新（通知）

MCP 支持实时通知，使服务器能够向客户端通报更改，而无需明确请求。 这证明了通知系统，这是一个关键功能，保持 MCP 连接同步和响应。

<details class="mcp-en"><summary>英文对照</summary><p>MCP supports real-time notifications that enable servers to inform clients about changes without being explicitly requested. This demonstrates the notification system, a key feature that keeps MCP connections synchronized and responsive.</p></details>

#### 解读工具列表变更通知

当服务器可用的工具发生变化时——比如当新的功能可用时，现有工具被修改，或者工具暂时无法使用——服务器可以主动通知连接的客户端：

<details class="mcp-en"><summary>英文对照</summary><p>When the server's available tools change—such as when new functionality becomes available, existing tools are modified, or tools become temporarily unavailable—the server can proactively notify connected clients:</p></details>

*json Request*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/tools/list_changed"&#10;}</code></pre>

#### MCP 通知的关键特征

1. 要求无回复：通知中没有 `id` 字段。 接下来 JSON-RPC 2.0 通知语义，在其中没有预期或发送答复。

<details class="mcp-en"><summary>英文对照</summary><p>1. No Response Required: Notice there's no &#96;id&#96; field in the notification. This follows JSON-RPC 2.0 notification semantics where no response is expected or sent.</p></details>

2. 能力-基于：此通知仅由在初始化期间以工具能力声明 `"listChanged": true` 的服务器发送(如步骤1所示).

<details class="mcp-en"><summary>英文对照</summary><p>2. Capability-Based: This notification is only sent by servers that declared &#96;"listChanged": true&#96; in their tools capability during initialization (as shown in Step 1).</p></details>

3. Event-Driven:服务器根据内部状态变化决定何时发送通知，使 MCP 连接动态和响应性。

<details class="mcp-en"><summary>英文对照</summary><p>3. Event-Driven: The server decides when to send notifications based on internal state changes, making MCP connections dynamic and responsive.</p></details>

#### 客户端如何处理通知

客户在收到此通知后，一般会通过请求更新的工具列表来作出反应。 这就创造了一个更新循环，使客户端对可用工具的理解保持了时下：

<details class="mcp-en"><summary>英文对照</summary><p>Upon receiving this notification, the client typically reacts by requesting the updated tool list. This creates a refresh cycle that keeps the client's understanding of available tools current:</p></details>

*json Request*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "method": "tools/list"&#10;}</code></pre>

#### 为什么通知很重要

之所以建立这一通知制度，是因为以下几个原因：

<details class="mcp-en"><summary>英文对照</summary><p>This notification system is crucial for several reasons:</p></details>

1. 动态环境：工具可能基于服务器状态、 外部依赖性或用户权限来去

<details class="mcp-en"><summary>英文对照</summary><p>1. Dynamic Environments: Tools may come and go based on server state, external dependencies, or user permissions</p></details>

2. 效率：客户不需要为修改进行民意调查;更新时会通知他们

<details class="mcp-en"><summary>英文对照</summary><p>2. Efficiency: Clients don't need to poll for changes; they're notified when updates occur</p></details>

3. 一致性：确保客户端始终掌握关于现有服务器能力的准确信息。

<details class="mcp-en"><summary>英文对照</summary><p>3. Consistency: Ensures clients always have accurate information about available server capabilities</p></details>

4. 实时协作：启用可适应不断变化的环境的响应性AI应用程序

<details class="mcp-en"><summary>英文对照</summary><p>4. Real-time Collaboration: Enables responsive AI applications that can adapt to changing contexts</p></details>

这种通知模式超越工具扩展到其他 MCP 原始人，使得客户端和服务器之间能够进行全面的实时同步。

<details class="mcp-en"><summary>英文对照</summary><p>This notification pattern extends beyond tools to other MCP primitives, enabling comprehensive real-time synchronization between clients and servers.</p></details>

#### AI 应用如何使用这项能力

当AI应用程序收到关于更改工具的通知时，它立即刷新其工具注册，并更新LLM的现有能力。 这确保了正在进行的对话总是能够使用最新的一套工具，LLM可以在获得新功能后动态地适应新功能。

<details class="mcp-en"><summary>英文对照</summary><p>When the AI application receives a notification about changed tools, it immediately refreshes its tool registry and updates the LLM's available capabilities. This ensures that ongoing conversations always have access to the most current set of tools, and the LLM can dynamically adapt to new functionality as it becomes available.</p></details>

*python*

<pre v-pre><code># Pseudo-code for AI application notification handling&#10;async def handle_tools_changed_notification(session):&#10;    tools_response = await session.list_tools()&#10;    app.update_available_tools(session, tools_response.tools)&#10;    if app.conversation.is_active():&#10;        app.conversation.notify_llm_of_new_capabilities()</code></pre>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
