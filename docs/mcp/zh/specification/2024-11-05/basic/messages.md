---
title: "消息"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 消息

[译文目录](/mcp/official)　/　2024-11-05 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2024-11-05/basic/messages.mdx)

> Messages
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 必须 中的所有消息都遵循 JSON-RPC 2.0 的规范。 协议定义了三种类型的消息：

[JSON-RPC 2.0](https://www.jsonrpc.org/specification)

<details class="mcp-en"><summary>英文对照</summary><p>All messages in MCP MUST follow the JSON-RPC 2.0 specification. The protocol defines three types of messages:</p></details>

## 请求

请求从客户端发送到服务器，或者反之亦然。

<details class="mcp-en"><summary>英文对照</summary><p>Requests are sent from the client to the server or vice versa.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  id: string | number;&#10;  method: string;&#10;  params?: {&#10;    [key: string]: unknown;&#10;  };&#10;}</code></pre>

- 请求 必须 包括字符串或整数ID.

<details class="mcp-en"><summary>英文对照</summary><p>- Requests MUST include a string or integer ID.</p></details>

- 与基座 JSON-RPC 不同，ID 不得 是 `null` .

<details class="mcp-en"><summary>英文对照</summary><p>- Unlike base JSON-RPC, the ID MUST NOT be &#96;null&#96;.</p></details>

- 请求ID 不得 此前请求者在同一会话内使用过。

<details class="mcp-en"><summary>英文对照</summary><p>- The request ID MUST NOT have been previously used by the requestor within the same session.</p></details>

## 响应

答复是应请求发出的。

<details class="mcp-en"><summary>英文对照</summary><p>Responses are sent in reply to requests.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  id: string | number;&#10;  result?: {&#10;    [key: string]: unknown;&#10;  }&#10;  error?: {&#10;    code: number;&#10;    message: string;&#10;    data?: unknown;&#10;  }&#10;}</code></pre>

- 答复 必须 包括与其对应的请求相同的身份。

<details class="mcp-en"><summary>英文对照</summary><p>- Responses MUST include the same ID as the request they correspond to.</p></details>

- 要么设定一个 `result` ，要么设定一个 `error` 必须 . 反应 不得 两者都设定了。

<details class="mcp-en"><summary>英文对照</summary><p>- Either a &#96;result&#96; or an &#96;error&#96; MUST be set. A response MUST NOT set both.</p></details>

- 错误代码 必须 为整数。

<details class="mcp-en"><summary>英文对照</summary><p>- Error codes MUST be integers.</p></details>

## 通知

通知从客户端发送到服务器，或者反之亦然。 他们并不期待得到回应。

<details class="mcp-en"><summary>英文对照</summary><p>Notifications are sent from the client to the server or vice versa. They do not expect a response.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  method: string;&#10;  params?: {&#10;    [key: string]: unknown;&#10;  };&#10;}</code></pre>

- 通知 不得 包括身份证。

<details class="mcp-en"><summary>英文对照</summary><p>- Notifications MUST NOT include an ID.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
