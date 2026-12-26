---
title: "生命周期"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 生命周期

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/basic/lifecycle.mdx)

> Lifecycle
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )定义了客户端-服务器连接的严格生命周期，以确保适当的能力谈判和国家管理。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) defines a rigorous lifecycle for client-server connections that ensures proper capability negotiation and state management.</p></details>

1. 初始化：能力谈判和协议版本协议

<details class="mcp-en"><summary>英文对照</summary><p>1. Initialization: Capability negotiation and protocol version agreement</p></details>

2. 操作：正常协议通信

<details class="mcp-en"><summary>英文对照</summary><p>2. Operation: Normal protocol communication</p></details>

3. 关闭：连接的慷慨终止

<details class="mcp-en"><summary>英文对照</summary><p>3. Shutdown: Graceful termination of the connection</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Client,Server: Initialization Phase&#10;    activate Client&#10;    Client-&gt;&gt;+Server: initialize request&#10;    Server--&gt;&gt;Client: initialize response&#10;    Client--)Server: initialized notification&#10;&#10;    Note over Client,Server: Operation Phase&#10;    rect rgb(200, 220, 250)&#10;        note over Client,Server: Normal protocol operations&#10;    end&#10;&#10;    Note over Client,Server: Shutdown&#10;    Client--)-Server: Disconnect&#10;    deactivate Server&#10;    Note over Client,Server: Connection closed</code></pre>

## 生命周期阶段

### 初始化

初始化阶段 必须 是客户端和服务器之间的第一个交互。 在这一阶段，客户端和服务器：

<details class="mcp-en"><summary>英文对照</summary><p>The initialization phase MUST be the first interaction between client and server. During this phase, the client and server:</p></details>

- 建立协议版本兼容性

<details class="mcp-en"><summary>英文对照</summary><p>- Establish protocol version compatibility</p></details>

- 交流和谈判能力

<details class="mcp-en"><summary>英文对照</summary><p>- Exchange and negotiate capabilities</p></details>

- 分享执行细节

<details class="mcp-en"><summary>英文对照</summary><p>- Share implementation details</p></details>

客户端 必须 通过发送 `initialize` 个请求启动这一阶段，请求内容包括：

<details class="mcp-en"><summary>英文对照</summary><p>The client MUST initiate this phase by sending an &#96;initialize&#96; request containing:</p></details>

- 协议版本得到支持

<details class="mcp-en"><summary>英文对照</summary><p>- Protocol version supported</p></details>

- 客户能力

<details class="mcp-en"><summary>英文对照</summary><p>- Client capabilities</p></details>

- 客户执行信息

<details class="mcp-en"><summary>英文对照</summary><p>- Client implementation information</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "initialize",&#10;  "params": {&#10;    "protocolVersion": "2025-11-25",&#10;    "capabilities": {&#10;      "roots": {&#10;        "listChanged": true&#10;      },&#10;      "sampling": {},&#10;      "elicitation": {&#10;        "form": {},&#10;        "url": {}&#10;      },&#10;      "tasks": {&#10;        "requests": {&#10;          "elicitation": {&#10;            "create": {}&#10;          },&#10;          "sampling": {&#10;            "createMessage": {}&#10;          }&#10;        }&#10;      }&#10;    },&#10;    "clientInfo": {&#10;      "name": "ExampleClient",&#10;      "title": "Example Client Display Name",&#10;      "version": "1.0.0",&#10;      "description": "An example MCP client application",&#10;      "icons": [&#10;        {&#10;          "src": "https://example.com/icon.png",&#10;          "mimeType": "image/png",&#10;          "sizes": ["48x48"]&#10;        }&#10;      ],&#10;      "websiteUrl": "https://example.com"&#10;    }&#10;  }&#10;}</code></pre>

服务器 必须 以自身能力和信息响应：

<details class="mcp-en"><summary>英文对照</summary><p>The server MUST respond with its own capabilities and information:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "protocolVersion": "2025-11-25",&#10;    "capabilities": {&#10;      "logging": {},&#10;      "prompts": {&#10;        "listChanged": true&#10;      },&#10;      "resources": {&#10;        "subscribe": true,&#10;        "listChanged": true&#10;      },&#10;      "tools": {&#10;        "listChanged": true&#10;      },&#10;      "tasks": {&#10;        "list": {},&#10;        "cancel": {},&#10;        "requests": {&#10;          "tools": {&#10;            "call": {}&#10;          }&#10;        }&#10;      }&#10;    },&#10;    "serverInfo": {&#10;      "name": "ExampleServer",&#10;      "title": "Example Server Display Name",&#10;      "version": "1.0.0",&#10;      "description": "An example MCP server providing tools and resources",&#10;      "icons": [&#10;        {&#10;          "src": "https://example.com/server-icon.svg",&#10;          "mimeType": "image/svg+xml",&#10;          "sizes": ["any"]&#10;        }&#10;      ],&#10;      "websiteUrl": "https://example.com/server"&#10;    },&#10;    "instructions": "Optional instructions for the client"&#10;  }&#10;}</code></pre>

成功初始化后，客户端 必须 发送 `initialized` 通知，表示准备开始正常运行：

<details class="mcp-en"><summary>英文对照</summary><p>After successful initialization, the client MUST send an &#96;initialized&#96; notification to indicate it is ready to begin normal operations:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/initialized"&#10;}</code></pre>

- 客户端 不应 在服务器回复 `initialize` 请求之前发送除pings以外的请求。

[连通性检查（Ping）](/mcp/zh/specification/2025-11-25/basic/utilities/ping)

<details class="mcp-en"><summary>英文对照</summary><p>- The client SHOULD NOT send requests other than pings before the server has responded to the &#96;initialize&#96; request.</p></details>

- 服务器 不应 在收到 `initialized` 通知之前发送除pings和记录以外的请求。

[连通性检查（Ping）](/mcp/zh/specification/2025-11-25/basic/utilities/ping) · [日志](/mcp/zh/specification/2025-11-25/server/utilities/logging)

<details class="mcp-en"><summary>英文对照</summary><p>- The server SHOULD NOT send requests other than pings and logging before receiving the &#96;initialized&#96; notification.</p></details>

#### 版本谈判

在 `initialize` 请求中，客户端 必须 发送一个它支持的协议版本。 应该 是客户端支持的\_latest\_版本。

<details class="mcp-en"><summary>英文对照</summary><p>In the &#96;initialize&#96; request, the client MUST send a protocol version it supports. This SHOULD be the _latest_ version supported by the client.</p></details>

如果服务器支持请求的协议版本，则它 必须 以同一版本的响应。 否则，服务器 必须 会用它支持的另一个协议版本来响应。 此 应该 是服务器支持的\_latest\_ 版本。

<details class="mcp-en"><summary>英文对照</summary><p>If the server supports the requested protocol version, it MUST respond with the same version. Otherwise, the server MUST respond with another protocol version it supports. This SHOULD be the _latest_ version supported by the server.</p></details>

如果客户端不支持服务器响应中的版本，则断开 应该 .

<details class="mcp-en"><summary>英文对照</summary><p>If the client does not support the version in the server's response, it SHOULD disconnect.</p></details>

**说明**

如果使用HTTP，客户端 必须 在随后对 MCP 服务器的所有请求中都包含 `MCP-Protocol-Version: <protocol-version>` HTTP头。 详情见"传输"中的"协议版头"部分。

[传输协议](/mcp/zh/specification/2025-11-25/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>If using HTTP, the client MUST include the &#96;MCP-Protocol-Version: &lt;protocol-version&gt;&#96; HTTP header on all subsequent requests to the MCP server. For details, see the Protocol Version Header section in Transports.</p></details>

#### 能力谈判

客户和服务器能力确定会期内将具备哪些任择议定书功能。

<details class="mcp-en"><summary>英文对照</summary><p>Client and server capabilities establish which optional protocol features will be available during the session.</p></details>

主要能力包括：

<details class="mcp-en"><summary>英文对照</summary><p>Key capabilities include:</p></details>

| 类别<br><small>Category</small> | 能力<br><small>Capability</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| 客户端<br><small>Client</small> | `roots` | 提供文件系统根的能力<br><small>Ability to provide filesystem roots</small><br>[根目录（Roots）](/mcp/zh/specification/2025-11-25/client/roots) |
| 客户端<br><small>Client</small> | `sampling` | 支持LLM采样请求<br><small>Support for LLM sampling requests</small><br>[采样（Sampling）](/mcp/zh/specification/2025-11-25/client/sampling) |
| 客户端<br><small>Client</small> | `elicitation` | 支持服务器引出请求<br><small>Support for server elicitation requests</small><br>[向用户征询信息（Elicitation）](/mcp/zh/specification/2025-11-25/client/elicitation) |
| 客户端<br><small>Client</small> | `tasks` | 支持任务响应客户请求<br><small>Support for task-augmented client requests</small><br>[任务](/mcp/zh/specification/2025-11-25/basic/utilities/tasks) |
| 客户端<br><small>Client</small> | `experimental` | 描述对非标准实验特征的支持<br><small>Describes support for non-standard experimental features</small> |
| 服务器<br><small>Server</small> | `prompts` | 提供快速模板<br><small>Offers prompt templates</small><br>[提示模板（Prompts）](/mcp/zh/specification/2025-11-25/server/prompts) |
| 服务器<br><small>Server</small> | `resources` | 提供可读资源<br><small>Provides readable resources</small><br>[资源（Resources）](/mcp/zh/specification/2025-11-25/server/resources) |
| 服务器<br><small>Server</small> | `tools` | 可供调用的工具<br><small>Exposes callable tools</small><br>[工具（Tools）](/mcp/zh/specification/2025-11-25/server/tools) |
| 服务器<br><small>Server</small> | `logging` | 输入结构化日志消息<br><small>Emits structured log messages</small><br>[日志](/mcp/zh/specification/2025-11-25/server/utilities/logging) |
| 服务器<br><small>Server</small> | `completions` | 支持参数自动补全<br><small>Supports argument autocompletion</small><br>[自动补全](/mcp/zh/specification/2025-11-25/server/utilities/completion) |
| 服务器<br><small>Server</small> | `tasks` | 支持任务响应服务器请求<br><small>Support for task-augmented server requests</small><br>[任务](/mcp/zh/specification/2025-11-25/basic/utilities/tasks) |
| 服务器<br><small>Server</small> | `experimental` | 描述对非标准实验特征的支持<br><small>Describes support for non-standard experimental features</small> |

能力对象可以描述子能力，如：

<details class="mcp-en"><summary>英文对照</summary><p>Capability objects can describe sub-capabilities like:</p></details>

- `listChanged` :支持列表更改通知(用于提示、资源和工具)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;listChanged&#96;: Support for list change notifications (for prompts, resources, and tools)</p></details>

- `subscribe` :支持订阅单个项目修改(仅限资源)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;subscribe&#96;: Support for subscribing to individual items' changes (resources only)</p></details>

### 运行

在操作阶段，客户端和服务器根据谈判能力交换消息。

<details class="mcp-en"><summary>英文对照</summary><p>During the operation phase, the client and server exchange messages according to the negotiated capabilities.</p></details>

双方 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>Both parties MUST:</p></details>

- 尊重谈判商定的协议文本

<details class="mcp-en"><summary>英文对照</summary><p>- Respect the negotiated protocol version</p></details>

-只使用经成功谈判的能力

<details class="mcp-en"><summary>英文对照</summary><p>- Only use capabilities that were successfully negotiated</p></details>

### 关闭

在关闭阶段，一方(通常是客户端)清理地终止协议连接。 无需定义具体的关闭电文，相反，应当使用基本的传输机制来指示连接终止：

<details class="mcp-en"><summary>英文对照</summary><p>During the shutdown phase, one side (usually the client) cleanly terminates the protocol connection. No specific shutdown messages are defined—instead, the underlying transport mechanism should be used to signal connection termination:</p></details>

#### stdio

stdio 传输，客户 应该 启动关闭：

[传输协议](/mcp/zh/specification/2025-11-25/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>For the stdio transport, the client SHOULD initiate shutdown by:</p></details>

1. 首先，关闭对子进程(服务器)的输入流

<details class="mcp-en"><summary>英文对照</summary><p>1. First, closing the input stream to the child process (the server)</p></details>

2. 等待服务器退出，或者如果服务器未在合理时间内退出，则发送 `SIGTERM`

<details class="mcp-en"><summary>英文对照</summary><p>2. Waiting for the server to exit, or sending &#96;SIGTERM&#96; if the server does not exit within a reasonable time</p></details>

3. `SIGKILL` 如果服务器在 `SIGTERM` 之后的合理时间内没有退出，则发送 `SIGKILL`

<details class="mcp-en"><summary>英文对照</summary><p>3. Sending &#96;SIGKILL&#96; if the server does not exit within a reasonable time after &#96;SIGTERM&#96;</p></details>

服务器也可以主动关闭通往客户端的输出流，然后退出。

<details class="mcp-en"><summary>英文对照</summary><p>The server MAY initiate shutdown by closing its output stream to the client and exiting.</p></details>

#### HTTP

对于HTTP传输，通过关闭相关的HTTP连接来表示关闭。

[传输协议](/mcp/zh/specification/2025-11-25/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>For HTTP transports, shutdown is indicated by closing the associated HTTP connection(s).</p></details>

## 超时

执行 应该 为所有发送的请求设定超时，以防止挂断连接和资源耗尽。 当请求在超时期内未收到成功或错误回复时，发送方 应该 为该请求发布注销通知，并停止等待回复。

[取消请求](/mcp/zh/specification/2025-11-25/basic/utilities/cancellation)

<details class="mcp-en"><summary>英文对照</summary><p>Implementations SHOULD establish timeouts for all sent requests, to prevent hung connections and resource exhaustion. When the request has not received a success or error response within the timeout period, the sender SHOULD issue a cancellation notification for that request and stop waiting for a response.</p></details>

SDKs和其他中间软件 应该 允许这些超时按请求配置。

<details class="mcp-en"><summary>英文对照</summary><p>SDKs and other middleware SHOULD allow these timeouts to be configured on a per-request basis.</p></details>

执行 可以 选择在收到与请求相应的进度通知时重置超时钟，因为这意味着工作实际上正在发生。 然而，执行 应该 总是执行一个最大超时，不管进度通知如何，以限制一个行为不当的客户端或服务器的影响。

[进度通知](/mcp/zh/specification/2025-11-25/basic/utilities/progress)

<details class="mcp-en"><summary>英文对照</summary><p>Implementations MAY choose to reset the timeout clock when receiving a progress notification corresponding to the request, as this implies that work is actually happening. However, implementations SHOULD always enforce a maximum timeout, regardless of progress notifications, to limit the impact of a misbehaving client or server.</p></details>

## 错误处理

执行 应该 准备处理这些错误案件：

<details class="mcp-en"><summary>英文对照</summary><p>Implementations SHOULD be prepared to handle these error cases:</p></details>

- 协议版本不匹配

<details class="mcp-en"><summary>英文对照</summary><p>- Protocol version mismatch</p></details>

- 未能谈判所需能力

<details class="mcp-en"><summary>英文对照</summary><p>- Failure to negotiate required capabilities</p></details>

- 要求暂停

[timeouts](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle#timeouts)

<details class="mcp-en"><summary>英文对照</summary><p>- Request timeouts</p></details>

示例初始化错误：

<details class="mcp-en"><summary>英文对照</summary><p>Example initialization error:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "error": {&#10;    "code": -32602,&#10;    "message": "Unsupported protocol version",&#10;    "data": {&#10;      "supported": ["2024-11-05"],&#10;      "requested": "1.0.0"&#10;    }&#10;  }&#10;}</code></pre>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
