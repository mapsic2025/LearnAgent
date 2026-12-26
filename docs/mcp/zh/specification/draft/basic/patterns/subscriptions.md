---
title: "订阅"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 订阅

[译文目录](/mcp/official)　/　Draft · 草案，内容可能变化　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/draft/basic/patterns/subscriptions.mdx)

> Subscriptions
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

`subscriptions/listen` 打开从服务器到客户端的长寿命通知流。 与一次性请求不同，流保持开放，并发送通知直至客户端取消。 它取代了前者 `resources/subscribe` RPC和HTTPGET端点。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;subscriptions/listen&#96; opens a long-lived notification stream from the server to the client. Unlike one-off requests, the stream stays open and delivers notifications until the client cancels it. It replaces the former &#96;resources/subscribe&#96; RPC and the HTTP GET endpoint.</p></details>

## 打开流

客户端发送一个 `subscriptions/listen` 请求，并带有一个 `notifications` 过滤器，指定它想要接收哪些事件类型。 服务器 不得 发送客户端未明确要求的通知类型。

<details class="mcp-en"><summary>英文对照</summary><p>The client sends a &#96;subscriptions/listen&#96; request with a &#96;notifications&#96; filter specifying which event types it wants to receive. The server MUST NOT send notification types the client has not explicitly requested.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "subscriptions/listen",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    },&#10;    "notifications": {&#10;      "toolsListChanged": true,&#10;      "resourceSubscriptions": ["file:///project/config.json"]&#10;    }&#10;  }&#10;}</code></pre>

### 通知过滤器

| 字段<br><small>Field</small> | 类型<br><small>Type</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| `toolsListChanged` | `boolean` | 当工具改变时接收 `notifications/tools/list_changed`<br><small>Receive notifications/tools/list_changed when tools change</small> |
| `promptsListChanged` | `boolean` | 当提示更改时接收 `notifications/prompts/list_changed`<br><small>Receive notifications/prompts/list_changed when prompts change</small> |
| `resourcesListChanged` | `boolean` | 当资源或资源模板列表更改时接收 `notifications/resources/list_changed`<br><small>Receive notifications/resources/list_changed when the resource or resource template list changes</small> |
| `resourceSubscriptions` | `string[]` | 为这些资源接收 `notifications/resources/updated` URI<br><small>Receive notifications/resources/updated for these resource URIs</small> |

所有字段都是可选的。 插入字段相当于未签署该通知类型。

<details class="mcp-en"><summary>英文对照</summary><p>All fields are optional. Omitting a field is equivalent to not subscribing to that notification type.</p></details>

## 承认

服务器 必须 作为第一封在 `io.modelcontextprotocol/subscriptionId` 下 `_meta` 中携带订阅ID的信息发送 `notifications/subscriptions/acknowledged` , 不得 在它面前发送任何关于订阅的通知。 stdio ，每订阅一个频道，此订单由每个订阅ID定义，而不是每个频道：属于其他订阅的信息 可以 在它之前被互换。

<details class="mcp-en"><summary>英文对照</summary><p>The server MUST send &#96;notifications/subscriptions/acknowledged&#96; as the first message carrying the subscription's ID in &#96;_meta&#96; under &#96;io.modelcontextprotocol/subscriptionId&#96;, and MUST NOT send any notification on the subscription before it. On stdio, where every subscription shares one channel, this ordering is defined per subscription ID and not per channel: messages belonging to other subscriptions MAY be interleaved before it.</p></details>

`notifications` 承认中的字段反映了服务器同意的荣誉分集。 服务器不支持的通知类型会被省略。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;notifications&#96; field in the acknowledgment reflects the subset the server agreed to honor. Notification types the server does not support are omitted.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/subscriptions/acknowledged",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": 1&#10;    },&#10;    "notifications": {&#10;      "toolsListChanged": true,&#10;      "resourceSubscriptions": ["file:///project/config.json"]&#10;    }&#10;  }&#10;}</code></pre>

客户端 应该 对照它的要求检查已确认的过滤器，并优雅地处理任何不支持的类型。

<details class="mcp-en"><summary>英文对照</summary><p>The client SHOULD check the acknowledged filter against what it requested and handle any unsupported types gracefully.</p></details>

## 接收通知

在流上发送的所有通知都载 `io.modelcontextprotocol/subscriptionId` 于 `_meta` ，识别打开流的 `subscriptions/listen` 请求。 值是 `subscriptions/listen` 请求的 JSON-RPC ID. 在上述例子中，请求使用了 `"id": 1` ，因此，承认和所有后续通知都带有订阅ID `1` . 在 stdio ，所有消息共享一个频道时，客户端 必须 使用此字段来将通知与他们的原订阅连接起来。

<details class="mcp-en"><summary>英文对照</summary><p>All notifications delivered on the stream carry &#96;io.modelcontextprotocol/subscriptionId&#96; in &#96;_meta&#96;, identifying the &#96;subscriptions/listen&#96; request that opened the stream. The value is the JSON-RPC ID of the &#96;subscriptions/listen&#96; request. In the examples above, the request used &#96;"id": 1&#96;, so the acknowledgment and all subsequent notifications carry the subscription ID &#96;1&#96;. On stdio, where all messages share a single channel, clients MUST use this field to correlate notifications with their originating subscription.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/resources/updated",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": 1&#10;    },&#10;    "uri": "file:///project/config.json"&#10;  }&#10;}</code></pre>

## 多个同时订阅

一个客户端 可以 同时拥有多个活动订阅——例如，一个是听工具列表更改，另一个是资源更新。 每个订阅由 JSON-RPC 请求的其 `subscriptions/listen` 请求的ID来识别，流上的每一条通知都携带 `io.modelcontextprotocol/subscriptionId` 中的ID，因此客户端可以将其解析。

<details class="mcp-en"><summary>英文对照</summary><p>A client MAY have multiple active subscriptions concurrently — for example, one listening for tools-list changes and another for resource updates. Each subscription is identified by the JSON-RPC request ID of its &#96;subscriptions/listen&#96; request, and every notification on the stream carries that ID in &#96;io.modelcontextprotocol/subscriptionId&#96; so clients can demultiplex them.</p></details>

## 取消请求

订阅结束于：

<details class="mcp-en"><summary>英文对照</summary><p>A subscription ends when:</p></details>

-客户端取消它——关闭SSE流(HTTP)或发送 `notifications/cancelled` 引用 `subscriptions/listen` 请求ID( stdio ).

<details class="mcp-en"><summary>英文对照</summary><p>- The client cancels it — close the SSE stream (HTTP) or send &#96;notifications/cancelled&#96; referencing the &#96;subscriptions/listen&#96; request ID (stdio).</p></details>

- 服务器将其撕裂(例如在关闭期间)——它 应该 发送成功 `subscriptions/listen` 的响应，以示优雅的结束(见Graceful Close)，然后关闭流。

[Graceful Closure](https://modelcontextprotocol.io/specification/draft/basic/patterns/subscriptions#graceful-closure)

<details class="mcp-en"><summary>英文对照</summary><p>- The server tears it down (e.g., during shutdown) — it SHOULD send a successful &#96;subscriptions/listen&#96; response to signal a graceful end (see Graceful Closure), then close the stream.</p></details>

- 基础传输关闭(HTTP超时，TCP断开， stdio 进程退出).

<details class="mcp-en"><summary>英文对照</summary><p>- The underlying transport closes (HTTP timeout, TCP disconnect, stdio process exit).</p></details>

### 优雅的关闭

当服务器主动结束订阅(例如关闭期间)时，它 应该 对原 `subscriptions/listen` 请求做出回应，并在关闭流前获得完成结果。 其结果除了标准结果字段和订阅元数据外，没有具体方法的数据。 这是 JSON-RPC 对长寿请求的回应，与其 `id` 相关，并表明订阅的结束优雅——而不是突然的传输下降，没有反应。

<details class="mcp-en"><summary>英文对照</summary><p>When the server ends a subscription on its own initiative (for example, during shutdown), it SHOULD respond to the original &#96;subscriptions/listen&#96; request with a completion result before closing the stream. The result carries no method-specific data beyond the standard result fields and subscription metadata. This is the JSON-RPC response to the long-lived request, correlated by its &#96;id&#96;, and signals that the subscription ended gracefully — as opposed to an abrupt transport drop, which carries no response.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": 1&#10;    }&#10;  }&#10;}</code></pre>

与溪流上的其他消息一样，响应带 `io.modelcontextprotocol/subscriptionId` 在 `_meta` 中，确定哪些订阅关闭。 值与原 `subscriptions/listen` 请求的 JSON-RPC `id` 相符。

<details class="mcp-en"><summary>英文对照</summary><p>Like every other message on the stream, the response carries &#96;io.modelcontextprotocol/subscriptionId&#96; in &#96;_meta&#96;, identifying which subscription it closes. The value matches the JSON-RPC &#96;id&#96; of the originating &#96;subscriptions/listen&#96; request.</p></details>

接收此响应的客户端知道订阅关闭干净;关闭的传输显示意外断开，客户端 可以 将其作为重联的触发器。

<details class="mcp-en"><summary>英文对照</summary><p>A client that receives this response knows the subscription closed cleanly; a transport that closes without it indicates an unexpected disconnect, which the client MAY treat as a trigger to reconnect.</p></details>

stdio ，如果连接终止，然后重新建立，客户端 必须 重新发送 `subscriptions/listen` ，重新建立订阅——服务器在重新连接之间没有保持订阅状态。

<details class="mcp-en"><summary>英文对照</summary><p>On stdio, if the connection is terminated and then re-established, the client MUST re-send &#96;subscriptions/listen&#96; to re-establish its subscriptions — the server holds no subscription state across reconnections.</p></details>

完整的规则见取消。

[取消请求](/mcp/zh/specification/draft/basic/patterns/cancellation)

<details class="mcp-en"><summary>英文对照</summary><p>See Cancellation for the full rules.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
