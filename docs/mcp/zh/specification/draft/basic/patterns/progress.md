---
title: "进度通知"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 进度通知

[译文目录](/mcp/official)　/　Draft · 草案，内容可能变化　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/draft/basic/patterns/progress.mdx)

> Progress
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )支持通过通知信息对长期运行的操作进行可选进度跟踪。 服务器 可以 发送进度通知，以报告客户端已发出请求的状态。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) supports optional progress tracking for long-running operations through notification messages. The server MAY send progress notifications to report the status of requests the client has issued.</p></details>

**说明**

简而言之，本页的请求示例仅显示 `progressToken` ，省略 `_meta` 请求元数据( `io.modelcontextprotocol/protocolVersion` , `io.modelcontextprotocol/clientInfo` , `io.modelcontextprotocol/clientCapabilities` ). 每一份请求 必须 都包含需要的 `_meta` 字段;见 `_meta` .

[基础协议概览](/mcp/zh/specification/draft/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request example on this page shows only &#96;progressToken&#96; and omits the &#96;_meta&#96; request metadata (&#96;io.modelcontextprotocol/protocolVersion&#96;, &#96;io.modelcontextprotocol/clientInfo&#96;, and &#96;io.modelcontextprotocol/clientCapabilities&#96;). Every request MUST include the required &#96;_meta&#96; fields; see &#96;_meta&#96;.</p></details>

## 进展流量

当客户端想要\_接收\_进程更新请求时，它会在请求元数据中包含一个 `progressToken` .

<details class="mcp-en"><summary>英文对照</summary><p>When a client wants to _receive_ progress updates for a request, it includes a &#96;progressToken&#96; in the request metadata.</p></details>

- 进步符 必须 是字符串或整数值

<details class="mcp-en"><summary>英文对照</summary><p>- Progress tokens MUST be a string or integer value</p></details>

- 进步符可以由客户端使用任何手段选择，但 必须 在所有活动请求中都是独一无二的。

<details class="mcp-en"><summary>英文对照</summary><p>- Progress tokens can be chosen by the client using any means, but MUST be unique across all active requests.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "some_method",&#10;  "params": {&#10;    "_meta": {&#10;      "progressToken": "abc123"&#10;    }&#10;  }&#10;}</code></pre>

服务器 可以 然后发送进度通知，内容包括：

<details class="mcp-en"><summary>英文对照</summary><p>The server MAY then send progress notifications containing:</p></details>

- 原始进度标志

<details class="mcp-en"><summary>英文对照</summary><p>- The original progress token</p></details>

-目前的进展价值

<details class="mcp-en"><summary>英文对照</summary><p>- The current progress value so far</p></details>

- 选择性“总”值

<details class="mcp-en"><summary>英文对照</summary><p>- An optional "total" value</p></details>

- 一种可选的“消息”值

<details class="mcp-en"><summary>英文对照</summary><p>- An optional "message" value</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/progress",&#10;  "params": {&#10;    "progressToken": "abc123",&#10;    "progress": 50,&#10;    "total": 100,&#10;    "message": "Reticulating splines..."&#10;  }&#10;}</code></pre>

- `progress` 值 必须 随每次通知而增加，即使总数不明。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;progress&#96; value MUST increase with each notification, even if the total is unknown.</p></details>

- `progress` 和 `total` 值 可以 是浮点。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;progress&#96; and the &#96;total&#96; values MAY be floating point.</p></details>

- `message` 字段 应该 提供相关的人类可读进展信息。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;message&#96; field SHOULD provide relevant human readable progress information.</p></details>

## 行为要求

1. 进度通知 必须 仅提及：

<details class="mcp-en"><summary>英文对照</summary><p>1. Progress notifications MUST only reference tokens that:</p></details>

- 主动请求中提供

<details class="mcp-en"><summary>英文对照</summary><p>- Were provided in an active request</p></details>

- 与在建行动有关

<details class="mcp-en"><summary>英文对照</summary><p>- Are associated with an in-progress operation</p></details>

2. 服务器接收请求时带有进度符 可以 :

<details class="mcp-en"><summary>英文对照</summary><p>2. Servers receiving a request with a progress token MAY:</p></details>

- 选择不发送任何进度通知

<details class="mcp-en"><summary>英文对照</summary><p>- Choose not to send any progress notifications</p></details>

- 以他们认为适当的频率发出通知

<details class="mcp-en"><summary>英文对照</summary><p>- Send notifications at whatever frequency they deem appropriate</p></details>

-如果未知，关闭总值

<details class="mcp-en"><summary>英文对照</summary><p>- Omit the total value if unknown</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Client,Server: Request with progress token&#10;    Client-&gt;&gt;Server: Method request with progressToken&#10;&#10;    Note over Client,Server: Progress updates&#10;    Server--&gt;&gt;Client: Progress notification (0.2/1.0)&#10;    Server--&gt;&gt;Client: Progress notification (0.6/1.0)&#10;    Server--&gt;&gt;Client: Progress notification (1.0/1.0)&#10;&#10;    Note over Client,Server: Operation complete&#10;    Server-&gt;&gt;Client: Method response</code></pre>

## 实现说明

- 客户端和服务器 应该 跟踪活动进度符

<details class="mcp-en"><summary>英文对照</summary><p>- Clients and servers SHOULD track active progress tokens</p></details>

- 双方 应该 执行限制速率，以防止洪灾

<details class="mcp-en"><summary>英文对照</summary><p>- Both parties SHOULD implement rate limiting to prevent flooding</p></details>

- 进度通知 必须 完成后停止

<details class="mcp-en"><summary>英文对照</summary><p>- Progress notifications MUST stop after completion</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
