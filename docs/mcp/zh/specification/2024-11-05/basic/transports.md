---
title: "传输协议"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 传输协议

[译文目录](/mcp/official)　/　2024-11-05 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2024-11-05/basic/transports.mdx)

> Transports
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 目前定义了客户端-服务器通信的两个标准传输机制：

<details class="mcp-en"><summary>英文对照</summary><p>MCP currently defines two standard transport mechanisms for client-server communication:</p></details>

1. stdio ，通信超越标准进出

[stdio](https://modelcontextprotocol.io/specification/2024-11-05/basic/transports#stdio)

<details class="mcp-en"><summary>英文对照</summary><p>1. stdio, communication over standard in and standard out</p></details>

2. HTTP 带有服务器- 恒定事件( SSE)

[HTTP with Server-Sent Events](https://modelcontextprotocol.io/specification/2024-11-05/basic/transports#http-with-sse)

<details class="mcp-en"><summary>英文对照</summary><p>2. HTTP with Server-Sent Events (SSE)</p></details>

客户端 应该 尽可能支持 stdio .

<details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD support stdio whenever possible.</p></details>

客户端和服务器也可以以可插件的方式实施自定义传输。

[custom transports](https://modelcontextprotocol.io/specification/2024-11-05/basic/transports#custom-transports)

<details class="mcp-en"><summary>英文对照</summary><p>It is also possible for clients and servers to implement custom transports in a pluggable fashion.</p></details>

## stdio

stdio 传输中：

<details class="mcp-en"><summary>英文对照</summary><p>In the stdio transport:</p></details>

- 客户端发射 MCP 服务器作为子进程。

<details class="mcp-en"><summary>英文对照</summary><p>- The client launches the MCP server as a subprocess.</p></details>

- 服务器收到 JSON-RPC 条信息，内容是标准输入( `stdin` )，并写下对其标准输出( `stdout` )的回复。

<details class="mcp-en"><summary>英文对照</summary><p>- The server receives JSON-RPC messages on its standard input (&#96;stdin&#96;) and writes responses to its standard output (&#96;stdout&#96;).</p></details>

- 消息之间以换行符分隔，消息内部不得包含换行符。

<details class="mcp-en"><summary>英文对照</summary><p>- Messages are delimited by newlines, and MUST NOT contain embedded newlines.</p></details>

- 服务器 可以 将 UTF-8 字符串写入其标准错误( `stderr` )，以进行记录。 客户端 可以 抓取，转发，或忽略此日志。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY write UTF-8 strings to its standard error (&#96;stderr&#96;) for logging purposes. Clients MAY capture, forward, or ignore this logging.</p></details>

- 服务器不得向自己的 `stdout` 写入有效 MCP 消息以外的任何内容。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MUST NOT write anything to its &#96;stdout&#96; that is not a valid MCP message.</p></details>

- 客户端不得向服务器的 `stdin` 写入有效 MCP 消息以外的任何内容。

<details class="mcp-en"><summary>英文对照</summary><p>- The client MUST NOT write anything to the server's &#96;stdin&#96; that is not a valid MCP message.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server Process&#10;&#10;    Client-&gt;&gt;+Server Process: Launch subprocess&#10;    loop Message Exchange&#10;        Client-&gt;&gt;Server Process: Write to stdin&#10;        Server Process-&gt;&gt;Client: Write to stdout&#10;        Server Process--)Client: Optional logs on stderr&#10;    end&#10;    Client-&gt;&gt;Server Process: Close stdin, terminate subprocess&#10;    deactivate Server Process</code></pre>

## 带SSE的 HTTP

在SSE传输中，服务器作为独立的进程运行，可以处理多个客户端连接。

<details class="mcp-en"><summary>英文对照</summary><p>In the SSE transport, the server operates as an independent process that can handle multiple client connections.</p></details>

#### 安全警告

在使用SSE传输方式执行 HTTP 时：

<details class="mcp-en"><summary>英文对照</summary><p>When implementing HTTP with SSE transport:</p></details>

1. 服务器 必须 验证所有接通的 `Origin` 头，以防止 DNS 重新绑定攻击

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST validate the &#96;Origin&#96; header on all incoming connections to prevent DNS rebinding attacks</p></details>

2. 当本地运行时，服务器 应该 仅绑定到localhost(127.0.0.1) 而不是所有的网络接口(0.0.0.0)

<details class="mcp-en"><summary>英文对照</summary><p>2. When running locally, servers SHOULD bind only to localhost (127.0.0.1) rather than all network interfaces (0.0.0.0)</p></details>

3. 服务器 应该 对所有连接实施适当的认证

<details class="mcp-en"><summary>英文对照</summary><p>3. Servers SHOULD implement proper authentication for all connections</p></details>

如果缺少这些保护措施，攻击者可能通过 DNS 重绑定，从远程网站访问本地的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Without these protections, attackers could use DNS rebinding to interact with local MCP servers from remote websites.</p></details>

服务器 必须 提供了两个终点：

<details class="mcp-en"><summary>英文对照</summary><p>The server MUST provide two endpoints:</p></details>

1. SSE 端点，用于客户端建立连接并接收服务器发送的信息

<details class="mcp-en"><summary>英文对照</summary><p>1. An SSE endpoint, for clients to establish a connection and receive messages from the server</p></details>

2. 一个供客户端发送消息给服务器的普通 HTTP POST 端点

<details class="mcp-en"><summary>英文对照</summary><p>2. A regular HTTP POST endpoint for clients to send messages to the server</p></details>

客户端连接时，服务器必须发送 `endpoint` 事件，提供客户端发送消息所用的 URI。 所有后续客户端消息 必须 作为HTTP POST请求发送到这个端点。

<details class="mcp-en"><summary>英文对照</summary><p>When a client connects, the server MUST send an &#96;endpoint&#96; event containing a URI for the client to use for sending messages. All subsequent client messages MUST be sent as HTTP POST requests to this endpoint.</p></details>

服务器消息作为SSE `message` 事件发送，事件数据中消息内容编码为JSON.

<details class="mcp-en"><summary>英文对照</summary><p>Server messages are sent as SSE &#96;message&#96; events, with the message content encoded as JSON in the event data.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: Open SSE connection&#10;    Server-&gt;&gt;Client: endpoint event&#10;    loop Message Exchange&#10;        Client-&gt;&gt;Server: HTTP POST messages&#10;        Server-&gt;&gt;Client: SSE message events&#10;    end&#10;    Client-&gt;&gt;Server: Close SSE connection</code></pre>

## 自定义传输

客户端和服务器 可以 实施额外的定制传输机制，以适应其具体需求。 协议是可忽略的传输，可以在任何支持双向消息交换的通信通道上执行。

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers MAY implement additional custom transport mechanisms to suit their specific needs. The protocol is transport-agnostic and can be implemented over any communication channel that supports bidirectional message exchange.</p></details>

选择支持自定义传输的实现者 必须 确保保留 JSON-RPC 由 MCP 定义的电文格式和生命周期要求。 自定义传输 应该 记录了他们特定的连接建立和消息交换模式，以帮助互操作性。

<details class="mcp-en"><summary>英文对照</summary><p>Implementers who choose to support custom transports MUST ensure they preserve the JSON-RPC message format and lifecycle requirements defined by MCP. Custom transports SHOULD document their specific connection establishment and message exchange patterns to aid interoperability.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
