---
title: "数据结构参考（Schema）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 数据结构参考（Schema）

[译文目录](/mcp/official)　/　Draft · 草案，内容可能变化　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/draft/schema.mdx)

> Schema Reference
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

## JSON-RPC

### `JSONRPCErrorResponse`

*typescript*

<pre v-pre><code>interface JSONRPCErrorResponse {&#10;  jsonrpc: "2.0";&#10;  id?: RequestId;&#10;  error: Error;&#10;}</code></pre>

对显示错误的请求作出了答复。

<details class="mcp-en"><summary>英文对照</summary><p>A response to a request that indicates an error occurred.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id?: RequestId

error: Error

### `JSONRPCMessage`

*typescript*

<pre v-pre><code>JSONRPCMessage: JSONRPCRequest | JSONRPCNotification | JSONRPCResponse</code></pre>

指任何有效的 JSON-RPC 对象，可以解码出线，或者编码出线发送。

<details class="mcp-en"><summary>英文对照</summary><p>Refers to any valid JSON-RPC object that can be decoded off the wire, or encoded to be sent.</p></details>

### `JSONRPCNotification`

*typescript*

<pre v-pre><code>interface JSONRPCNotification {&#10;  method: string;&#10;  params?: { [key: string]: any };&#10;  jsonrpc: "2.0";&#10;}</code></pre>

一份不需要答复的通知。

<details class="mcp-en"><summary>英文对照</summary><p>A notification which does not expect a response.</p></details>

method: string

参数：&\#123;&\#123;&\#123;&\#123;&\#125;\[键：字符串\]:任何&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; [key: string]: any &#125;</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

### `JSONRPCRequest`

*typescript*

<pre v-pre><code>interface JSONRPCRequest {&#10;  method: string;&#10;  params?: { [key: string]: any };&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;}</code></pre>

要求得到回应

<details class="mcp-en"><summary>英文对照</summary><p>A request that expects a response.</p></details>

method: string

参数：&\#123;&\#123;&\#123;&\#123;&\#125;\[键：字符串\]:任何&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; [key: string]: any &#125;</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

### `JSONRPCResponse`

*typescript*

<pre v-pre><code>JSONRPCResponse: JSONRPCResultResponse | JSONRPCErrorResponse</code></pre>

对请求的回应，包含结果或错误。

<details class="mcp-en"><summary>英文对照</summary><p>A response to a request, containing either the result or error.</p></details>

### `JSONRPCResultResponse`

*typescript*

<pre v-pre><code>interface JSONRPCResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: Result;&#10;}</code></pre>

成功(非过错)响应请求。

<details class="mcp-en"><summary>英文对照</summary><p>A successful (non-error) response to a request.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

result: Result

## 常见类型

### `Annotations`

*typescript*

<pre v-pre><code>interface Annotations {&#10;  audience?: Role[];&#10;  priority?: number;&#10;  lastModified?: string;&#10;}</code></pre>

客户端的可选说明。 客户端可以使用注释来告知对象的使用或显示方式

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client. The client can use annotations to inform how objects are used or displayed</p></details>

示例：用户受众说明

<details class="mcp-en"><summary>英文对照</summary><p>Example: Annotations for user audience</p></details>

*typescript*

<pre v-pre><code>{&#10;  "audience": ["user"],&#10;  "priority": 0.8,&#10;  "lastModified": "2025-01-12T15:00:58Z"&#10;} </code></pre>

audience?: Role\[\]

描述此对象或数据的目标对象是谁。

<details class="mcp-en"><summary>英文对照</summary><p>Describes who the intended audience of this object or data is.</p></details>

它可以包括多个条目，以表示对多个受众有用的内容(如 `["user", "assistant"]` ).

<details class="mcp-en"><summary>英文对照</summary><p>It can include multiple entries to indicate content useful for multiple audiences (e.g., &#96;["user", "assistant"]&#96;).</p></details>

priority?: number

描述此数据对服务器操作有多重要。

<details class="mcp-en"><summary>英文对照</summary><p>Describes how important this data is for operating the server.</p></details>

1值表示"最重要的"，表示数据是有效需要的，0表示"最不重要的"，表示数据是完全可选的。

<details class="mcp-en"><summary>英文对照</summary><p>A value of 1 means "most important," and indicates that the data is effectively required, while 0 means "least important," and indicates that the data is entirely optional.</p></details>

lastModified?: string

资源最后一次被修改的时刻，作为ISO 8601格式化的字符串。

<details class="mcp-en"><summary>英文对照</summary><p>The moment the resource was last modified, as an ISO 8601 formatted string.</p></details>

应该是ISO 8601格式化的字符串(例如"2025-01-12T15:00:58Z").

<details class="mcp-en"><summary>英文对照</summary><p>Should be an ISO 8601 formatted string (e.g., "2025-01-12T15:00:58Z").</p></details>

示例：打开文件中的最后一个活动时间戳，资源被附加时的时间戳等。

<details class="mcp-en"><summary>英文对照</summary><p>Examples: last activity timestamp in an open file, timestamp when the resource was attached, etc.</p></details>

### `Cursor`

*typescript*

<pre v-pre><code>Cursor: string</code></pre>

用于表示光标的不透明符号。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token used to represent a cursor for pagination.</p></details>

### `EmptyResult`

*typescript*

<pre v-pre><code>EmptyResult: Result</code></pre>

结果表明成功，但没有数据。

<details class="mcp-en"><summary>英文对照</summary><p>A result that indicates success but carries no data.</p></details>

### `Icon`

*typescript*

<pre v-pre><code>interface Icon {&#10;  src: string;&#10;  mimeType?: string;&#10;  sizes?: string[];&#10;  theme?: "light" | "dark";&#10;}</code></pre>

可选大小的图标，可以在用户界面中显示。

<details class="mcp-en"><summary>英文对照</summary><p>An optionally-sized icon that can be displayed in a user interface.</p></details>

示例：已扩大的PNG 图标

<details class="mcp-en"><summary>英文对照</summary><p>Example: Sized PNG icon</p></details>

*typescript*

<pre v-pre><code>{&#10;  "src": "https://example.com/weather-icon.png",&#10;  "mimeType": "image/png",&#10;  "sizes": ["48x48"]&#10;} </code></pre>

示例：暗主题的可缩放 SVG 图标

<details class="mcp-en"><summary>英文对照</summary><p>Example: Scalable SVG icon for dark theme</p></details>

*typescript*

<pre v-pre><code>{&#10;  "src": "https://example.com/weather-icon-dark.svg",&#10;  "mimeType": "image/svg+xml",&#10;  "sizes": ["any"],&#10;  "theme": "dark"&#10;} </code></pre>

src: string

指向图标资源的标准 URI。 可能是HTTP/HTTPS URL或 `data:` 具有Base64编码图像数据的URI.

<details class="mcp-en"><summary>英文对照</summary><p>A standard URI pointing to an icon resource. May be an HTTP/HTTPS URL or a &#96;data:&#96; URI with Base64-encoded image data.</p></details>

应该 消费者采取步骤确保服务图标的URL与客户端/服务器或一个可信任域来自同一个域。

<details class="mcp-en"><summary>英文对照</summary><p>Consumers SHOULD take steps to ensure URLs serving icons are from the same domain as the client/server or a trusted domain.</p></details>

应该 消费者在消耗SVG时会采取适当的防范措施，因为它们可以包含可执行的JavaScript.

<details class="mcp-en"><summary>英文对照</summary><p>Consumers SHOULD take appropriate precautions when consuming SVGs as they can contain executable JavaScript.</p></details>

mimeType?: string

如果缺少源 MIME 类型或通用，可选择 MIME 类型覆盖。 例如： `"image/png"` , `"image/jpeg"` ，或 `"image/svg+xml"` .

<details class="mcp-en"><summary>英文对照</summary><p>Optional MIME type override if the source MIME type is missing or generic. For example: &#96;"image/png"&#96;, &#96;"image/jpeg"&#96;, or &#96;"image/svg+xml"&#96;.</p></details>

大小吗 ?: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>sizes?: string[]</p></details>

可选的字符串，指定图标可以使用的大小。 每个字符串都应该采用WxH格式(如 `"48x48"` , `"96x96"` )或 `"any"` ，用于SVG等可缩放格式。

<details class="mcp-en"><summary>英文对照</summary><p>Optional array of strings that specify sizes at which the icon can be used. Each string should be in WxH format (e.g., &#96;"48x48"&#96;, &#96;"96x96"&#96;) or &#96;"any"&#96; for scalable formats like SVG.</p></details>

如果不提供，客户端应当假设图标可以任意大小使用。

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the client should assume that the icon can be used at any size.</p></details>

主题?:"光" `黑暗'

<details class="mcp-en"><summary>英文对照</summary><p>theme?: "light" | "dark"</p></details>

此图标设计的主题的可选指定词。 `"light"` 表示图标被设计为使用带有浅色背景， `"dark"` 表示图标被设计为使用带有暗色背景。

<details class="mcp-en"><summary>英文对照</summary><p>Optional specifier for the theme this icon is designed for. &#96;"light"&#96; indicates the icon is designed to be used with a light background, and &#96;"dark"&#96; indicates the icon is designed to be used with a dark background.</p></details>

如果不提供，客户端应当假设图标可以与任何主题一起使用。

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the client should assume the icon can be used with any theme.</p></details>

### `InputResponseRequestParams`

*typescript*

<pre v-pre><code>interface InputResponseRequestParams {&#10;  _meta: RequestMetaObject;&#10;  inputResponses?: InputResponses;&#10;  requestState?: string;&#10;}</code></pre>

任何请求都使用普通的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Common params for any request.</p></details>

\_meta: RequestMetaObject

inputResponses?: InputResponses

requestState?: string

### `JSONArray`

*typescript*

<pre v-pre><code>JSONArray: JSONValue[]</code></pre>

### `JSONObject`

*typescript*

<pre v-pre><code>JSONObject: { [key: string]: JSONValue }</code></pre>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

### `JSONValue`

*typescript*

<pre v-pre><code>JSONValue: string | number | boolean | null | JSONObject | JSONArray</code></pre>

### `LoggingLevel`

*typescript*

<pre v-pre><code>LoggingLevel:&#10;  | "debug"&#10;  | "info"&#10;  | "notice"&#10;  | "warning"&#10;  | "error"&#10;  | "critical"&#10;  | "alert"&#10;  | "emergency"</code></pre>

日志信息的严重性。

<details class="mcp-en"><summary>英文对照</summary><p>The severity of a log message.</p></details>

这些 syslog 消息断裂图，如 RFC-5424 中指定的： https://datatracker.ietf.org/doc/html/rfc5424\#section-6.2.1

<details class="mcp-en"><summary>英文对照</summary><p>These map to syslog message severities, as specified in RFC-5424: https://datatracker.ietf.org/doc/html/rfc5424#section-6.2.1</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

### `MetaObject`

*typescript*

<pre v-pre><code>MetaObject: Record&lt;string, unknown&gt;</code></pre>

代表一个 `_meta` 字段的内容，客户端和服务器使用这个字段在互动中附加额外的元数据。

<details class="mcp-en"><summary>英文对照</summary><p>Represents the contents of a &#96;_meta&#96; field, which clients and servers use to attach additional metadata to their interactions.</p></details>

某些关键名称由 MCP 保留给协议级元数据;执行 不得 在这些密钥上对值作出假设。 此外，具体计划定义可能保留特定目的元数据的具体名称，如这些定义所宣布的那样。

<details class="mcp-en"><summary>英文对照</summary><p>Certain key names are reserved by MCP for protocol-level metadata; implementations MUST NOT make assumptions about values at these keys. Additionally, specific schema definitions may reserve particular names for purpose-specific metadata, as declared in those definitions.</p></details>

有效密钥有两个部分：

<details class="mcp-en"><summary>英文对照</summary><p>Valid keys have two segments:</p></details>

前缀：

<details class="mcp-en"><summary>英文对照</summary><p>Prefix:</p></details>

可选性——如果指定， 必须 是一系列由点( `.` )分隔的标签，然后是斜线( `/` ).

<details class="mcp-en"><summary>英文对照</summary><p>Optional — if specified, MUST be a series of labels separated by dots (&#96;.&#96;), followed by a slash (&#96;/&#96;).</p></details>

标签 必须 从字母开始，最后以字母或数字结尾。 内字符可以是字母，数字，或连字符( `-` ).

<details class="mcp-en"><summary>英文对照</summary><p>Labels MUST start with a letter and end with a letter or digit. Interior characters may be letters, digits, or hyphens (&#96;-&#96;).</p></details>

执行 应该 使用反向DNS注解(如 `com.example/` 而非 `example.com/` ).

<details class="mcp-en"><summary>英文对照</summary><p>Implementations SHOULD use reverse DNS notation (e.g., &#96;com.example/&#96; rather than &#96;example.com/&#96;).</p></details>

任何第二标签为 `modelcontextprotocol` 或 `mcp` 的前缀都保留给 MCP 使用。 例如： `io.modelcontextprotocol/` , `dev.mcp/` , `org.modelcontextprotocol.api/` , `com.mcp.tools/` 都保留。 然而， `com.example.mcp/` 并不保留，因为第二个标签是 `example` .

<details class="mcp-en"><summary>英文对照</summary><p>Any prefix where the second label is &#96;modelcontextprotocol&#96; or &#96;mcp&#96; is reserved for MCP use. For example: &#96;io.modelcontextprotocol/&#96;, &#96;dev.mcp/&#96;, &#96;org.modelcontextprotocol.api/&#96;, and &#96;com.mcp.tools/&#96; are all reserved. However, &#96;com.example.mcp/&#96; is NOT reserved, as the second label is &#96;example&#96;.</p></details>

名称：

<details class="mcp-en"><summary>英文对照</summary><p>Name:</p></details>

除非是空的， 必须 开头和结尾都有一个字母的字符( `[a-z0-9A-Z]` ).

<details class="mcp-en"><summary>英文对照</summary><p>Unless empty, MUST start and end with an alphanumeric character (&#96;[a-z0-9A-Z]&#96;).</p></details>

内置字符可以是字母，连字符( `-` )，下划线( `_` )，或点( `.` ).

<details class="mcp-en"><summary>英文对照</summary><p>Interior characters may be alphanumeric, hyphens (&#96;-&#96;), underscores (&#96;_&#96;), or dots (&#96;.&#96;).</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

一般田： `_meta` 详见。

<details class="mcp-en"><summary>英文对照</summary><p>General fields: &#96;_meta&#96; for more details.</p></details>

### `NotificationMetaObject`

*typescript*

<pre v-pre><code>interface NotificationMetaObject {&#10;  "io.modelcontextprotocol/subscriptionId"?: RequestId;&#10;  [key: string]: unknown;&#10;}</code></pre>

扩展 Meta Object 并添加特定通知字段。 `MetaObject` 所有关键命名规则适用。

<details class="mcp-en"><summary>英文对照</summary><p>Extends MetaObject with additional notification-specific fields. All key naming rules from &#96;MetaObject&#96; apply.</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

用于密钥命名规则和保留前缀的MetaObject。

<details class="mcp-en"><summary>英文对照</summary><p>MetaObject for key naming rules and reserved prefixes.</p></details>

一般田： `_meta` 详见。

<details class="mcp-en"><summary>英文对照</summary><p>General fields: &#96;_meta&#96; for more details.</p></details>

"io.modelcontextprotocol/订阅Id"?:请求Id 互联网档案馆的存檔，存档日期2013-12-21.

<details class="mcp-en"><summary>英文对照</summary><p>"io.modelcontextprotocol/subscriptionId"?: RequestId</p></details>

确定订阅流程中发送了通知。 服务器 必须 在通过订阅/ listen 流发送的每一份通知上都包含这个密钥，因此客户端可以将通知与原订阅联系起来。 关键在于未通过订阅程序发送的通知(例如飞行中请求的进度通知)，因此此处可选。

<details class="mcp-en"><summary>英文对照</summary><p>Identifies the subscription stream a notification was delivered on. The server MUST include this key on every notification delivered via a subscriptions/listen stream, so the client can correlate the notification with the originating subscription. The key is absent on notifications not delivered via a subscription stream (e.g. progress notifications for an in-flight request), which is why it is optional here.</p></details>

值是打开流的 `subscriptions/listen` 请求的 JSON-RPC ID.

<details class="mcp-en"><summary>英文对照</summary><p>The value is the JSON-RPC ID of the &#96;subscriptions/listen&#96; request that opened the stream.</p></details>

### `NotificationParams`

*typescript*

<pre v-pre><code>interface NotificationParams {&#10;  _meta?: NotificationMetaObject;&#10;}</code></pre>

任何通知的通用参数。

<details class="mcp-en"><summary>英文对照</summary><p>Common params for any notification.</p></details>

\_meta?: NotificationMetaObject

### `PaginatedRequestParams`

*typescript*

<pre v-pre><code>interface PaginatedRequestParams {&#10;  _meta: RequestMetaObject;&#10;  cursor?: string;&#10;}</code></pre>

常见的标注请求参数。

<details class="mcp-en"><summary>英文对照</summary><p>Common params for paginated requests.</p></details>

示例：带有光标的列表请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: List request with cursor</p></details>

*typescript*

<pre v-pre><code>{&#10;  "_meta": {&#10;    "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;    "io.modelcontextprotocol/clientInfo": {&#10;      "name": "ExampleClient",&#10;      "version": "1.0.0"&#10;    },&#10;    "io.modelcontextprotocol/clientCapabilities": {}&#10;  },&#10;  "cursor": "eyJwYWdlIjogMn0="&#10;} </code></pre>

\_meta: RequestMetaObject

cursor?: string

代表当前 pagination 位置的不透明符号。 如果提供了，服务器应该返回从此光标后开始的结果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the current pagination position. If provided, the server should return results starting after this cursor.</p></details>

### `ProgressToken`

*typescript*

<pre v-pre><code>ProgressToken: string | number</code></pre>

进度符号，用于将进度通知与原始请求联系起来。

<details class="mcp-en"><summary>英文对照</summary><p>A progress token, used to associate progress notifications with the original request.</p></details>

### `RequestId`

*typescript*

<pre v-pre><code>RequestId: string | number</code></pre>

JSON-RPC 请求中唯一识别的ID.

<details class="mcp-en"><summary>英文对照</summary><p>A uniquely identifying ID for a request in JSON-RPC.</p></details>

### `RequestMetaObject`

*typescript*

<pre v-pre><code>interface RequestMetaObject {&#10;  progressToken?: ProgressToken;&#10;  "io.modelcontextprotocol/protocolVersion": string;&#10;  "io.modelcontextprotocol/clientInfo"?: Implementation;&#10;  "io.modelcontextprotocol/clientCapabilities": ClientCapabilities;&#10;  "io.modelcontextprotocol/logLevel"?: LoggingLevel;&#10;  [key: string]: unknown;&#10;}</code></pre>

以额外的特定请求字段扩展 MetaObject。 `MetaObject` 所有关键命名规则适用。

<details class="mcp-en"><summary>英文对照</summary><p>Extends MetaObject with additional request-specific fields. All key naming rules from &#96;MetaObject&#96; apply.</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

用于密钥命名规则和保留前缀的MetaObject。

<details class="mcp-en"><summary>英文对照</summary><p>MetaObject for key naming rules and reserved prefixes.</p></details>

一般田： `_meta` 详见。

<details class="mcp-en"><summary>英文对照</summary><p>General fields: &#96;_meta&#96; for more details.</p></details>

progressToken?: ProgressToken

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

"io.modelcontextprotocol/protocolVersion":字符串：

<details class="mcp-en"><summary>英文对照</summary><p>"io.modelcontextprotocol/protocolVersion": string</p></details>

MCP 正在使用协议版本来进行此请求。 Required.

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Protocol Version being used for this request. Required.</p></details>

对于HTTP传输，此值 必须 与 `MCP-Protocol-Version` 头匹配;否则服务器 必须 返回一个 `400 Bad Request` . 如果服务器不支持请求的版本，则它 必须 返回一个不支持的PreatyVersionError.

<details class="mcp-en"><summary>英文对照</summary><p>For the HTTP transport, this value MUST match the &#96;MCP-Protocol-Version&#96; header; otherwise the server MUST return a &#96;400 Bad Request&#96;. If the server does not support the requested version, it MUST return an UnsupportedProtocolVersionError.</p></details>

"io.modelcontextprotocol/客户信息"?:执行

<details class="mcp-en"><summary>英文对照</summary><p>"io.modelcontextprotocol/clientInfo"?: Implementation</p></details>

确定请求的客户端软件。 客户端 应该 在每次请求中都包含此字段，除非具体配置不这样做。

<details class="mcp-en"><summary>英文对照</summary><p>Identifies the client software making the request. Clients SHOULD include this field on every request unless specifically configured not to do so.</p></details>

执行计划要求 `name` 和 `version` ;其他字段是可选的。

<details class="mcp-en"><summary>英文对照</summary><p>The Implementation schema requires &#96;name&#96; and &#96;version&#96;; other fields are optional.</p></details>

值由客户端自行报告，不通过协议进行验证。 用于显示、记录和调试。 服务器 不应 用它来改变他们的行为， 不应 依靠它来做出安全决定。

<details class="mcp-en"><summary>英文对照</summary><p>The value is self-reported by the client and is not verified by the protocol. It is intended for display, logging, and debugging. Servers SHOULD NOT use it to change their behavior, and SHOULD NOT rely on it for security decisions.</p></details>

"io.modelcontextprotocol/客户能力":客户能力

<details class="mcp-en"><summary>英文对照</summary><p>"io.modelcontextprotocol/clientCapabilities": ClientCapabilities</p></details>

客户端的能力用于这个具体请求。 Required.

<details class="mcp-en"><summary>英文对照</summary><p>The client's capabilities for this specific request. Required.</p></details>

能力被宣布为每个请求而不是初始化时一次;空对象意味着客户端支持不选择能力。 服务器 不得 从先前的请求推断出能力。

<details class="mcp-en"><summary>英文对照</summary><p>Capabilities are declared per-request rather than once at initialization; an empty object means the client supports no optional capabilities. Servers MUST NOT infer capabilities from prior requests.</p></details>

"io.modelcontextprotocol/log Level"?:日志级别(英语：Logging Level) 互联网档案馆的存檔，存档日期2013-09-02.

<details class="mcp-en"><summary>英文对照</summary><p>"io.modelcontextprotocol/logLevel"?: LoggingLevel</p></details>

此请求的预期日志级别。 Optional.

<details class="mcp-en"><summary>英文对照</summary><p>The desired log level for this request. Optional.</p></details>

如果缺席，服务器 不得 会为此项请求发送任何通知/消息通知。 客户端选择通过明确设置关卡来登录消息。 替换前作 `logging/setLevel` RPC.

<details class="mcp-en"><summary>英文对照</summary><p>If absent, the server MUST NOT send any notifications/message notifications for this request. The client opts in to log messages by explicitly setting a level. Replaces the former &#96;logging/setLevel&#96; RPC.</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

### `RequestParams`

*typescript*

<pre v-pre><code>interface RequestParams {&#10;  _meta: RequestMetaObject;&#10;}</code></pre>

任何请求都使用普通的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Common params for any request.</p></details>

\_meta: RequestMetaObject

### `Result`

*typescript*

<pre v-pre><code>interface Result {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  [key: string]: unknown;&#10;}</code></pre>

共同成果领域。

<details class="mcp-en"><summary>英文对照</summary><p>Common result fields.</p></details>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

### `ResultMetaObject`

*typescript*

<pre v-pre><code>interface ResultMetaObject {&#10;  "io.modelcontextprotocol/serverInfo"?: Implementation;&#10;  [key: string]: unknown;&#10;}</code></pre>

扩展 Meta Object 并添加特定结果字段。 `MetaObject` 所有关键命名规则适用。

<details class="mcp-en"><summary>英文对照</summary><p>Extends MetaObject with additional result-specific fields. All key naming rules from &#96;MetaObject&#96; apply.</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

用于密钥命名规则和保留前缀的MetaObject。

<details class="mcp-en"><summary>英文对照</summary><p>MetaObject for key naming rules and reserved prefixes.</p></details>

一般田： `_meta` 详见。

<details class="mcp-en"><summary>英文对照</summary><p>General fields: &#96;_meta&#96; for more details.</p></details>

"io.modelcontextprotocol/serverInfo"?:执行

<details class="mcp-en"><summary>英文对照</summary><p>"io.modelcontextprotocol/serverInfo"?: Implementation</p></details>

识别生成响应的服务器软件。 服务器 应该 在每个响应上都包含此字段，除非具体配置不这样做。

<details class="mcp-en"><summary>英文对照</summary><p>Identifies the server software producing the response. Servers SHOULD include this field on every response unless specifically configured not to do so.</p></details>

执行计划要求 `name` 和 `version` ;其他字段是可选的。

<details class="mcp-en"><summary>英文对照</summary><p>The Implementation schema requires &#96;name&#96; and &#96;version&#96;; other fields are optional.</p></details>

该值由服务器自行报告，而协议未对此进行校验。 用于显示、记录和调试。 客户 不应 用它来改变他们的行为， 不应 依靠它来做出安全决定。

<details class="mcp-en"><summary>英文对照</summary><p>The value is self-reported by the server and is not verified by the protocol. It is intended for display, logging, and debugging. Clients SHOULD NOT use it to change their behavior, and SHOULD NOT rely on it for security decisions.</p></details>

### `ResultType`

*typescript*

<pre v-pre><code>ResultType: "complete" | "input_required" | string</code></pre>

指示结果对象的类型，允许客户端确定如何解析响应。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of a Result object, allowing the client to determine how to parse the response.</p></details>

完成 - 请求成功完成，结果包含最终内容。输入\_需要 - 请求需要额外的输入，结果包含一个输入需要的Result对象，指令客户端在重新尝试原始请求之前提供额外输入。

<details class="mcp-en"><summary>英文对照</summary><p>complete - the request completed successfully and the result contains the final content. input_required - the request requires additional input and the result contains an InputRequiredResult object with instructions for the client to provide additional input before retrying the original request.</p></details>

### `Role`

*typescript*

<pre v-pre><code>Role: "user" | "assistant"</code></pre>

谈话中消息和数据的发送者或收件人。

<details class="mcp-en"><summary>英文对照</summary><p>The sender or recipient of messages and data in a conversation.</p></details>

## 错误

### `Error`

*typescript*

<pre v-pre><code>interface Error {&#10;  code: number;&#10;  message: string;&#10;  data?: unknown;&#10;}</code></pre>

code: number

发生错误类型。

<details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details>

message: string

错误的简短描述。 消息 应该 仅限简洁单句。

<details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details>

数据 ?: 未知

<details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details>

有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).

<details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details>

### `HEADER_MISMATCH`

*typescript*

<pre v-pre><code>HEADER_MISMATCH: -32020</code></pre>

当请求中的HTTP头与请求中的相应值不符，或者需要的头缺失或形状不齐全时，错误代码返回。

<details class="mcp-en"><summary>英文对照</summary><p>Error code returned when the HTTP headers of a request do not match the corresponding values in the request body, or required headers are missing or malformed.</p></details>

### `HeaderMismatchError`

*typescript*

<pre v-pre><code>interface HeaderMismatchError {&#10;  jsonrpc: "2.0";&#10;  id?: RequestId;&#10;  error: Error &amp; { code: -32020 };&#10;}</code></pre>

当服务器拒绝请求时返回，因为HTTP头中的值与请求中的相应值不符，或者因为需要的头缺失或变形。 对于HTTP，响应状态代码 必须 为 `400 Bad Request` .

<details class="mcp-en"><summary>英文对照</summary><p>Returned when a server rejects a request because the values in the HTTP headers do not match the corresponding values in the request body, or because required headers are missing or malformed. For HTTP, the response status code MUST be &#96;400 Bad Request&#96;.</p></details>

示例：标题不匹配

<details class="mcp-en"><summary>英文对照</summary><p>Example: Header mismatch</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "error": {&#10;    "code": -32020,&#10;    "message": "Header mismatch: Mcp-Name header value 'foo' does not match body value 'bar'"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id?: RequestId

错误：错误&amp; &\#123;代码：-32020&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>error: Error &amp; &#123; code: -32020 &#125;</p></details>

### `InternalError`

*typescript*

<pre v-pre><code>interface InternalError {&#10;  message: string;&#10;  data?: unknown;&#10;  code: -32603;&#10;}</code></pre>

A JSON-RPC 错误，表明接收器发生了内部错误。 当接收器遇到无法满足请求的意外条件时，此错误会被返回。

<details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that an internal error occurred on the receiver. This error is returned when the receiver encounters an unexpected condition that prevents it from fulfilling the request.</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

JSON-RPC 2.0 错误对象

<details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details>

示例：意外错误

<details class="mcp-en"><summary>英文对照</summary><p>Example: Unexpected error</p></details>

*typescript*

<pre v-pre><code>{&#10;  "code": -32603,&#10;  "message": "Internal error"&#10;} </code></pre>

message: string

错误的简短描述。 消息 应该 仅限简洁单句。

<details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details>

数据 ?: 未知

<details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details>

有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).

<details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details>

代码：-32603

<details class="mcp-en"><summary>英文对照</summary><p>code: -32603</p></details>

发生错误类型。

<details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details>

### `InvalidParamsError`

*typescript*

<pre v-pre><code>interface InvalidParamsError {&#10;  message: string;&#10;  data?: unknown;&#10;  code: -32602;&#10;}</code></pre>

A JSON-RPC 错误，表示方法参数无效或结构不合理。

<details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that the method parameters are invalid or malformed.</p></details>

MCP 中，当请求参数失败验证时，此错误会在各种上下文中返回：

<details class="mcp-en"><summary>英文对照</summary><p>In MCP, this error is returned in various contexts when request parameters fail validation:</p></details>

工具：未知的工具名称，或不能满足 `CallToolRequest` 计划的请求。 无效的工具参数被报告为工具执行错误， `isError` 设置为 true

<details class="mcp-en"><summary>英文对照</summary><p>Tools: Unknown tool name, or a request that does not satisfy the &#96;CallToolRequest&#96; schema. Invalid tool arguments are instead reported as tool execution errors, with &#96;isError&#96; set to true</p></details>

提示：未知的提示名称或缺少所需的参数

<details class="mcp-en"><summary>英文对照</summary><p>Prompts: Unknown prompt name or missing required arguments</p></details>

插座：无效或过期的光标值

<details class="mcp-en"><summary>英文对照</summary><p>Pagination: Invalid or expired cursor values</p></details>

日志( 已过期): 无效的日志级别

<details class="mcp-en"><summary>英文对照</summary><p>Logging (deprecated): Invalid log level</p></details>

抽样(已过期):缺少工具结果或工具结果与其他内容混合

<details class="mcp-en"><summary>英文对照</summary><p>Sampling (deprecated): Missing tool result or tool results mixed with other content</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

JSON-RPC 2.0 错误对象

<details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details>

示例：未知工具

<details class="mcp-en"><summary>英文对照</summary><p>Example: Unknown tool</p></details>

*typescript*

<pre v-pre><code>{&#10;  "code": -32602,&#10;  "message": "Unknown tool: invalid_tool_name"&#10;} </code></pre>

示例：工具调用不当

<details class="mcp-en"><summary>英文对照</summary><p>Example: Malformed tool call</p></details>

*typescript*

<pre v-pre><code>{&#10;  "code": -32602,&#10;  "message": "Invalid params for tools/call: 'arguments' must be an object"&#10;} </code></pre>

示例：未知的提示

<details class="mcp-en"><summary>英文对照</summary><p>Example: Unknown prompt</p></details>

*typescript*

<pre v-pre><code>{&#10;  "code": -32602,&#10;  "message": "Unknown prompt: invalid_prompt_name"&#10;} </code></pre>

示例：无效的光标

<details class="mcp-en"><summary>英文对照</summary><p>Example: Invalid cursor</p></details>

*typescript*

<pre v-pre><code>{&#10;  "code": -32602,&#10;  "message": "Invalid cursor"&#10;} </code></pre>

message: string

错误的简短描述。 消息 应该 仅限简洁单句。

<details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details>

数据 ?: 未知

<details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details>

有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).

<details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details>

代码：-32602

<details class="mcp-en"><summary>英文对照</summary><p>code: -32602</p></details>

发生错误类型。

<details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details>

### `InvalidRequestError`

*typescript*

<pre v-pre><code>interface InvalidRequestError {&#10;  message: string;&#10;  data?: unknown;&#10;  code: -32600;&#10;}</code></pre>

A JSON-RPC 错误表示请求不是有效的请求对象。 当消息结构不符合 JSON-RPC 2.0 对请求的规范要求(例如，缺少像 `jsonrpc` 或 `method` 这样的所需字段，或者在这些字段使用无效类型)时，此错误会被返回。

<details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that the request is not a valid request object. This error is returned when the message structure does not conform to the JSON-RPC 2.0 specification requirements for a request (e.g., missing required fields like &#96;jsonrpc&#96; or &#96;method&#96;, or using invalid types for these fields).</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

JSON-RPC 2.0 错误对象

<details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details>

示例：缺少方法

<details class="mcp-en"><summary>英文对照</summary><p>Example: Missing method</p></details>

*typescript*

<pre v-pre><code>{&#10;  "code": -32600,&#10;  "message": "Invalid Request: missing required field: method"&#10;} </code></pre>

message: string

错误的简短描述。 消息 应该 仅限简洁单句。

<details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details>

数据 ?: 未知

<details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details>

有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).

<details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details>

代码：-32600

<details class="mcp-en"><summary>英文对照</summary><p>code: -32600</p></details>

发生错误类型。

<details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details>

### `MethodNotFoundError`

*typescript*

<pre v-pre><code>interface MethodNotFoundError {&#10;  message: string;&#10;  data?: unknown;&#10;  code: -32601;&#10;}</code></pre>

A JSON-RPC 错误，表示所请求的方法不存在或不存在。

<details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that the requested method does not exist or is not available.</p></details>

在 MCP 中，当客户端引用服务器不执行的方法时，服务器返回这个错误——或者说是一种真正未知的方法，或者在服务器能力后面加一个门，服务器没有广告(例如，在 `prompts` 能力没有广告时，调用 `prompts/list` ).

<details class="mcp-en"><summary>英文对照</summary><p>In MCP, a server returns this error when a client invokes a method the server does not implement — either a genuinely unknown method, or one gated behind a server capability the server did not advertise (e.g., calling &#96;prompts/list&#96; when the &#96;prompts&#96; capability was not advertised).</p></details>

需要客户端能力的请求，客户端没有声明，而是由"缺失必备 CapaliableError"( `-32021` )表示。

<details class="mcp-en"><summary>英文对照</summary><p>A request that requires a client capability the client did not declare is signalled instead by MissingRequiredClientCapabilityError (&#96;-32021&#96;).</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

JSON-RPC 2.0 错误对象

<details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details>

示例：不支持提示

<details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts not supported</p></details>

*typescript*

<pre v-pre><code>{&#10;  "code": -32601,&#10;  "message": "Prompts not supported",&#10;  "data": {&#10;    "reason": "Server does not support the prompts capability"&#10;  }&#10;} </code></pre>

message: string

错误的简短描述。 消息 应该 仅限简洁单句。

<details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details>

数据 ?: 未知

<details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details>

有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).

<details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details>

代码：-32601

<details class="mcp-en"><summary>英文对照</summary><p>code: -32601</p></details>

发生错误类型。

<details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details>

### `MISSING_REQUIRED_CLIENT_CAPABILITY`

*typescript*

<pre v-pre><code>MISSING_REQUIRED_CLIENT_CAPABILITY: -32021</code></pre>

当服务器需要客户端能力而请求中未声明时，错误代码返回 `clientCapabilities` .

<details class="mcp-en"><summary>英文对照</summary><p>Error code returned when a server requires a client capability that was not declared in the request's &#96;clientCapabilities&#96;.</p></details>

### `MissingRequiredClientCapabilityError`

*typescript*

<pre v-pre><code>interface MissingRequiredClientCapabilityError {&#10;  jsonrpc: "2.0";&#10;  id?: RequestId;&#10;  error: Error &amp; {&#10;    code: -32021;&#10;    data: { requiredCapabilities: ClientCapabilities };&#10;  };&#10;}</code></pre>

当处理请求需要能力时返回，客户端没有在 `clientCapabilities` 中声明。 对于HTTP，响应状态代码 必须 为 `400 Bad Request` .

<details class="mcp-en"><summary>英文对照</summary><p>Returned when processing a request requires a capability the client did not declare in &#96;clientCapabilities&#96;. For HTTP, the response status code MUST be &#96;400 Bad Request&#96;.</p></details>

实例：缺乏引领能力

<details class="mcp-en"><summary>英文对照</summary><p>Example: Missing elicitation capability</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "error": {&#10;    "code": -32021,&#10;    "message": "Server requires the elicitation capability for this request",&#10;    "data": {&#10;      "requiredCapabilities": {&#10;        "elicitation": {}&#10;      }&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id?: RequestId

错误：错误&amp; &\#123;代码：-32021; 数据：&\#123; 需要的能力：客户能力&\#125;&\#125;;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>error: Error &amp; &#123; code: -32021; data: &#123; requiredCapabilities: ClientCapabilities &#125;; &#125;</p></details>

### `ParseError`

*typescript*

<pre v-pre><code>interface ParseError {&#10;  message: string;&#10;  data?: unknown;&#10;  code: -32700;&#10;}</code></pre>

A JSON-RPC 错误，表示服务器收到了无效的JSON. 当服务器无法解析消息的 JSON 文本时，返回此错误。

<details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that invalid JSON was received by the server. This error is returned when the server cannot parse the JSON text of a message.</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

JSON-RPC 2.0 错误对象

<details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details>

示例：无效的 JSON

<details class="mcp-en"><summary>英文对照</summary><p>Example: Invalid JSON</p></details>

*typescript*

<pre v-pre><code>{&#10;  "code": -32700,&#10;  "message": "Parse error: Invalid JSON"&#10;} </code></pre>

message: string

错误的简短描述。 消息 应该 仅限简洁单句。

<details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details>

数据 ?: 未知

<details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details>

有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).

<details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details>

代码：-32700

<details class="mcp-en"><summary>英文对照</summary><p>code: -32700</p></details>

发生错误类型。

<details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details>

### `UNSUPPORTED_PROTOCOL_VERSION`

*typescript*

<pre v-pre><code>UNSUPPORTED_PROTOCOL_VERSION: -32022</code></pre>

当请求的协议版本不被服务器支持时，错误代码返回。

<details class="mcp-en"><summary>英文对照</summary><p>Error code returned when the request's protocol version is not supported by the server.</p></details>

### `UnsupportedProtocolVersionError`

*typescript*

<pre v-pre><code>interface UnsupportedProtocolVersionError {&#10;  jsonrpc: "2.0";&#10;  id?: RequestId;&#10;  error: Error &amp; {&#10;    code: -32022;&#10;    data: { supported: string[]; requested: string };&#10;  };&#10;}</code></pre>

当请求的协议版本对服务器未知或不支持时返回(例如，服务器选择不执行的已知实验版本或草稿版本). 对于HTTP，响应状态代码 必须 为 `400 Bad Request` .

<details class="mcp-en"><summary>英文对照</summary><p>Returned when the request's protocol version is unknown to the server or unsupported (e.g., a known experimental or draft version the server has chosen not to implement). For HTTP, the response status code MUST be &#96;400 Bad Request&#96;.</p></details>

示例：不支持的协议版本

<details class="mcp-en"><summary>英文对照</summary><p>Example: Unsupported protocol version</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "error": {&#10;    "code": -32022,&#10;    "message": "Unsupported protocol version",&#10;    "data": {&#10;      "supported": [&#10;        "2026-07-28",&#10;        "2025-11-25"&#10;      ],&#10;      "requested": "1900-01-01"&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id?: RequestId

错误：错误和&\#123;代码：-32022;数据：&\#123;支持：字符串\[\];请求：字符串&\#125;;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>error: Error &amp; &#123; code: -32022; data: &#123; supported: string[]; requested: string &#125;; &#125;</p></details>

## 内容

### `AudioContent`

*typescript*

<pre v-pre><code>interface AudioContent {&#10;  type: "audio";&#10;  data: string;&#10;  mimeType: string;&#10;  annotations?: Annotations;&#10;  _meta?: MetaObject;&#10;}</code></pre>

音频提供或从LLM。

<details class="mcp-en"><summary>英文对照</summary><p>Audio provided to or from an LLM.</p></details>

示例： `audio/wav` 内容

<details class="mcp-en"><summary>英文对照</summary><p>Example: &#96;audio/wav&#96; content</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "audio",&#10;  "data": "UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",&#10;  "mimeType": "audio/wav"&#10;} </code></pre>

类型：“ 音频 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "audio"</p></details>

data: string

基础64-编码音频数据。

<details class="mcp-en"><summary>英文对照</summary><p>The base64-encoded audio data.</p></details>

mimeType: string

音频的MIME类型。 不同的提供商可能支持不同的音频类型。

<details class="mcp-en"><summary>英文对照</summary><p>The MIME type of the audio. Different providers may support different audio types.</p></details>

annotations?: Annotations

客户端的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details>

\_meta?: MetaObject

### `BlobResourceContents`

*typescript*

<pre v-pre><code>interface BlobResourceContents {&#10;  uri: string;&#10;  mimeType?: string;&#10;  _meta?: MetaObject;&#10;  blob: string;&#10;}</code></pre>

示例：图像文件内容

<details class="mcp-en"><summary>英文对照</summary><p>Example: Image file contents</p></details>

*typescript*

<pre v-pre><code>{&#10;  "uri": "file:///example.png",&#10;  "mimeType": "image/png",&#10;  "blob": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="&#10;} </code></pre>

uri: string

此资源的URI.

<details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details>

mimeType?: string

如果知道，此资源的 MIME 类型。

<details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details>

\_meta?: MetaObject

blob: string

一个代表项目二进制数据的基数64-编码字符串。

<details class="mcp-en"><summary>英文对照</summary><p>A base64-encoded string representing the binary data of the item.</p></details>

### `ContentBlock`

*typescript*

<pre v-pre><code>ContentBlock:&#10;  | TextContent&#10;  | ImageContent&#10;  | AudioContent&#10;  | ResourceLink&#10;  | EmbeddedResource</code></pre>

### `EmbeddedResource`

*typescript*

<pre v-pre><code>interface EmbeddedResource {&#10;  type: "resource";&#10;  resource: TextResourceContents | BlobResourceContents;&#10;  annotations?: Annotations;&#10;  _meta?: MetaObject;&#10;}</code></pre>

资源的内容，嵌入到一个即时或工具调用结果中。

<details class="mcp-en"><summary>英文对照</summary><p>The contents of a resource, embedded into a prompt or tool call result.</p></details>

如何最好地为LLM和/或用户提供嵌入式资源，这取决于客户端。

<details class="mcp-en"><summary>英文对照</summary><p>It is up to the client how best to render embedded resources for the benefit of the LLM and/or the user.</p></details>

示例：带有说明的文件资源

<details class="mcp-en"><summary>英文对照</summary><p>Example: Embedded file resource with annotations</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "resource",&#10;  "resource": {&#10;    "uri": "file:///project/src/main.rs",&#10;    "mimeType": "text/x-rust",&#10;    "text": "fn main() {\n    println!(\"Hello world!\");\n}"&#10;  },&#10;  "annotations": {&#10;    "audience": ["user", "assistant"],&#10;    "priority": 0.7,&#10;    "lastModified": "2025-05-03T14:30:00Z"&#10;  }&#10;} </code></pre>

类型：“ 资源”

<details class="mcp-en"><summary>英文对照</summary><p>type: "resource"</p></details>

资源：文本资源 QQ Blob资源资源

<details class="mcp-en"><summary>英文对照</summary><p>resource: TextResourceContents | BlobResourceContents</p></details>

annotations?: Annotations

客户端的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details>

\_meta?: MetaObject

### `ImageContent`

*typescript*

<pre v-pre><code>interface ImageContent {&#10;  type: "image";&#10;  data: string;&#10;  mimeType: string;&#10;  annotations?: Annotations;&#10;  _meta?: MetaObject;&#10;}</code></pre>

向LLM提供图像或从中提供图像。

<details class="mcp-en"><summary>英文对照</summary><p>An image provided to or from an LLM.</p></details>

示例： `image/png` 内容，附有说明

<details class="mcp-en"><summary>英文对照</summary><p>Example: &#96;image/png&#96; content with annotations</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "image",&#10;  "data": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",&#10;  "mimeType": "image/png",&#10;  "annotations": {&#10;    "audience": ["user"],&#10;    "priority": 0.9&#10;  }&#10;} </code></pre>

类型：“ 图像 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "image"</p></details>

data: string

基础64-编码图像数据。

<details class="mcp-en"><summary>英文对照</summary><p>The base64-encoded image data.</p></details>

mimeType: string

图像的MIME类型。 不同的提供者可能支持不同的图像类型。

<details class="mcp-en"><summary>英文对照</summary><p>The MIME type of the image. Different providers may support different image types.</p></details>

annotations?: Annotations

客户端的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details>

\_meta?: MetaObject

### `ResourceLink`

*typescript*

<pre v-pre><code>interface ResourceLink {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  uri: string;&#10;  description?: string;&#10;  mimeType?: string;&#10;  annotations?: Annotations;&#10;  size?: number;&#10;  _meta?: MetaObject;&#10;  type: "resource_link";&#10;}</code></pre>

服务器能够读取的资源，包含在即时或工具调用结果中。

<details class="mcp-en"><summary>英文对照</summary><p>A resource that the server is capable of reading, included in a prompt or tool call result.</p></details>

说明：无法保证工具返回的资源链接在资源/清单请求的结果中出现。

<details class="mcp-en"><summary>英文对照</summary><p>Note: resource links returned by tools are not guaranteed to appear in the results of resources/list requests.</p></details>

示例：文件资源链接

<details class="mcp-en"><summary>英文对照</summary><p>Example: File resource link</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "resource_link",&#10;  "uri": "file:///project/src/main.rs",&#10;  "name": "main.rs",&#10;  "description": "Primary application entry point",&#10;  "mimeType": "text/x-rust"&#10;} </code></pre>

icons?: Icon\[\]

可选的一组大小图标，客户端可以在用户界面中显示。

<details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details>

支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details>

`image/png` - PNG 图像(安全，普遍兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/png&#96; - PNG images (safe, universal compatibility)</p></details>

`image/jpeg` (和 `image/jpg` ) - JPEG 图像(安全，通用兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/jpeg&#96; (and &#96;image/jpg&#96;) - JPEG images (safe, universal compatibility)</p></details>

支持渲染图标的客户端 应该 也支持：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details>

`image/svg+xml` - SVG图像(可缩放但需要安全防范)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/svg+xml&#96; - SVG images (scalable but requires security precautions)</p></details>

`image/webp` - WebP 图像(现代，高效格式)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/webp&#96; - WebP images (modern, efficient format)</p></details>

name: string

用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn't present).</p></details>

title?: string

用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details>

如果不提供，则应当使用名称来显示(工具除外，工具 `annotations.title` 应优先于使用 `name` ，如果存在的话).

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where &#96;annotations.title&#96; should be given precedence over using &#96;name&#96;, if present).</p></details>

uri: string

此资源的URI.

<details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details>

description?: string

描述此资源代表什么。

<details class="mcp-en"><summary>英文对照</summary><p>A description of what this resource represents.</p></details>

客户端可以利用这个方法来提高LLM对现有资源的理解。 可以认为是"物"对模型。

<details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.</p></details>

mimeType?: string

如果知道，此资源的 MIME 类型。

<details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details>

annotations?: Annotations

客户端的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details>

size?: number

原始资源内容的大小，以字节(即基数64编码或任何符号化之前)表示，如果知道的话。

<details class="mcp-en"><summary>英文对照</summary><p>The size of the raw resource content, in bytes (i.e., before base64 encoding or any tokenization), if known.</p></details>

这可以被Hosts用来显示文件大小和估计上下文窗口的使用。

<details class="mcp-en"><summary>英文对照</summary><p>This can be used by Hosts to display file sizes and estimate context window usage.</p></details>

\_meta?: MetaObject

类型：“ 资源\_ 链接 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "resource_link"</p></details>

### `TextContent`

*typescript*

<pre v-pre><code>interface TextContent {&#10;  type: "text";&#10;  text: string;&#10;  annotations?: Annotations;&#10;  _meta?: MetaObject;&#10;}</code></pre>

文本提供给或来自LLM。

<details class="mcp-en"><summary>英文对照</summary><p>Text provided to or from an LLM.</p></details>

示例：文本内容

<details class="mcp-en"><summary>英文对照</summary><p>Example: Text content</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "text",&#10;  "text": "Tool result text"&#10;} </code></pre>

类型：“text”

<details class="mcp-en"><summary>英文对照</summary><p>type: "text"</p></details>

text: string

腾讯的文本内容。

<details class="mcp-en"><summary>英文对照</summary><p>The text content of the message.</p></details>

annotations?: Annotations

客户端的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details>

\_meta?: MetaObject

### `TextResourceContents`

*typescript*

<pre v-pre><code>interface TextResourceContents {&#10;  uri: string;&#10;  mimeType?: string;&#10;  _meta?: MetaObject;&#10;  text: string;&#10;}</code></pre>

示例：文本文件内容

<details class="mcp-en"><summary>英文对照</summary><p>Example: Text file contents</p></details>

*typescript*

<pre v-pre><code>{&#10;  "uri": "file:///example.txt",&#10;  "mimeType": "text/plain",&#10;  "text": "Resource content"&#10;} </code></pre>

uri: string

此资源的URI.

<details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details>

mimeType?: string

如果知道，此资源的 MIME 类型。

<details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details>

\_meta?: MetaObject

text: string

标本之文。 只有当项目实际上能够作为文本(不是二进制数据)来表示时，才能设置此功能。

<details class="mcp-en"><summary>英文对照</summary><p>The text of the item. This must only be set if the item can actually be represented as text (not binary data).</p></details>

## `completion/complete`

### `CompleteRequest`

*typescript*

<pre v-pre><code>interface CompleteRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "completion/complete";&#10;  params: CompleteRequestParams;&#10;}</code></pre>

客户端向服务器请求，请求完成选项。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the client to the server, to ask for completion options.</p></details>

示例：完成请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Completion request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "completion-example",&#10;  "method": "completion/complete",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    },&#10;    "ref": {&#10;      "type": "ref/prompt",&#10;      "name": "code_review"&#10;    },&#10;    "argument": {&#10;      "name": "language",&#10;      "value": "py"&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 完成/完成”

<details class="mcp-en"><summary>英文对照</summary><p>method: "completion/complete"</p></details>

params: CompleteRequestParams

### `CompleteRequestParams`

*typescript*

<pre v-pre><code>interface CompleteRequestParams {&#10;  _meta: RequestMetaObject;&#10;  ref: PromptReference | ResourceTemplateReference;&#10;  argument: { name: string; value: string };&#10;  context?: { arguments?: { [key: string]: string } };&#10;}</code></pre>

a `completion/complete` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;completion/complete&#96; request.</p></details>

示例：快速参数补全

<details class="mcp-en"><summary>英文对照</summary><p>Example: Prompt argument completion</p></details>

*typescript*

<pre v-pre><code>{&#10;  "_meta": {&#10;    "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;    "io.modelcontextprotocol/clientInfo": {&#10;      "name": "ExampleClient",&#10;      "version": "1.0.0"&#10;    },&#10;    "io.modelcontextprotocol/clientCapabilities": {}&#10;  },&#10;  "ref": {&#10;    "type": "ref/prompt",&#10;    "name": "code_review"&#10;  },&#10;  "argument": {&#10;    "name": "language",&#10;    "value": "py"&#10;  }&#10;} </code></pre>

示例：快速完成上下文的参数

<details class="mcp-en"><summary>英文对照</summary><p>Example: Prompt argument completion with context</p></details>

*typescript*

<pre v-pre><code>{&#10;  "_meta": {&#10;    "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;    "io.modelcontextprotocol/clientInfo": {&#10;      "name": "ExampleClient",&#10;      "version": "1.0.0"&#10;    },&#10;    "io.modelcontextprotocol/clientCapabilities": {}&#10;  },&#10;  "ref": {&#10;    "type": "ref/prompt",&#10;    "name": "code_review"&#10;  },&#10;  "argument": {&#10;    "name": "framework",&#10;    "value": "fla"&#10;  },&#10;  "context": {&#10;    "arguments": {&#10;      "language": "python"&#10;    }&#10;  }&#10;} </code></pre>

\_meta: RequestMetaObject

参考：快速参考 QQ 资源调试参考

<details class="mcp-en"><summary>英文对照</summary><p>ref: PromptReference | ResourceTemplateReference</p></details>

参数：&\#123;名称：字符串; 值：字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>argument: &#123; name: string; value: string &#125;</p></details>

论点的资料

<details class="mcp-en"><summary>英文对照</summary><p>The argument's information</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

name: string

参数的名称

<details class="mcp-en"><summary>英文对照</summary><p>The name of the argument</p></details>

value: string

用于补全匹配的参数值。

<details class="mcp-en"><summary>英文对照</summary><p>The value of the argument to use for completion matching.</p></details>

上下文 ?: &\#123;参数：&\#123; \[关键：字符串\]: 字符串&\#125;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>context?: &#123; arguments?: &#123; [key: string]: string &#125; &#125;</p></details>

完成工作的额外、可选背景

<details class="mcp-en"><summary>英文对照</summary><p>Additional, optional context for completions</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 参数?: &\#123; \[键：字符串\]:字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;arguments?: &#123; [key: string]: string &#125;</p></details>

先前在URI模板或即时中解析的变量。

<details class="mcp-en"><summary>英文对照</summary><p>Previously-resolved variables in a URI template or prompt.</p></details>

### `CompleteResultResponse`

*typescript*

<pre v-pre><code>interface CompleteResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: CompleteResult;&#10;}</code></pre>

服务器成功响应完成/ 完成请求。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a completion/complete request.</p></details>

示例：完成结果反应

<details class="mcp-en"><summary>英文对照</summary><p>Example: Completion result response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "completion-example",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "completion": {&#10;      "values": ["flask"],&#10;      "total": 1,&#10;      "hasMore": false&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

result: CompleteResult

### `CompleteResult`

*typescript*

<pre v-pre><code>interface CompleteResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  completion: { values: string[]; total?: number; hasMore?: boolean };&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器返回的结果以完成/ 完成请求。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a completion/complete request.</p></details>

示例：单项完成值

<details class="mcp-en"><summary>英文对照</summary><p>Example: Single completion value</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "completion": {&#10;    "values": ["flask"],&#10;    "total": 1,&#10;    "hasMore": false&#10;  }&#10;} </code></pre>

示例：多个可获取的完成值

<details class="mcp-en"><summary>英文对照</summary><p>Example: Multiple completion values with more available</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "completion": {&#10;    "values": ["python", "pytorch", "pyside"],&#10;    "total": 10,&#10;    "hasMore": true&#10;  }&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

补全：&\#123; 值：字符串\[ \]; 总计?: 数; 是否更多?: 布尔 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>completion: &#123; values: string[]; total?: number; hasMore?: boolean &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

值：字符串\[\]

<details class="mcp-en"><summary>英文对照</summary><p>values: string[]</p></details>

一系列的完成值。 不得超过100件

<details class="mcp-en"><summary>英文对照</summary><p>An array of completion values. Must not exceed 100 items.</p></details>

`Optional` 总计?: 数目

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;total?: number</p></details>

现有完成选项总数。 这可以超过响应中实际发送的数值数。

<details class="mcp-en"><summary>英文对照</summary><p>The total number of completion options available. This can exceed the number of values actually sent in the response.</p></details>

`Optional` 更多吗：布尔

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;hasMore?: boolean</p></details>

说明除当前答复中提供的选项外，是否还有其他的完成选项，即使确切的总数不详。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates whether there are additional completion options beyond those provided in the current response, even if the exact total is unknown.</p></details>

### `PromptReference`

*typescript*

<pre v-pre><code>interface PromptReference {&#10;  name: string;&#10;  title?: string;&#10;  type: "ref/prompt";&#10;}</code></pre>

确定一个提示。

<details class="mcp-en"><summary>英文对照</summary><p>Identifies a prompt.</p></details>

name: string

用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn't present).</p></details>

title?: string

用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details>

如果不提供，则应当使用名称来显示(工具除外，工具 `annotations.title` 应优先于使用 `name` ，如果存在的话).

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where &#96;annotations.title&#96; should be given precedence over using &#96;name&#96;, if present).</p></details>

类型：“ ref/ 立即”

<details class="mcp-en"><summary>英文对照</summary><p>type: "ref/prompt"</p></details>

### `ResourceTemplateReference`

*typescript*

<pre v-pre><code>interface ResourceTemplateReference {&#10;  type: "ref/resource";&#10;  uri: string;&#10;}</code></pre>

引用资源或资源模板定义。

<details class="mcp-en"><summary>英文对照</summary><p>A reference to a resource or resource template definition.</p></details>

类型：“ ref/资源”

<details class="mcp-en"><summary>英文对照</summary><p>type: "ref/resource"</p></details>

uri: string

资源中的 URI 或 URI 模板。

<details class="mcp-en"><summary>英文对照</summary><p>The URI or URI template of the resource.</p></details>

## `elicitation/create`

### `ElicitRequest`

*typescript*

<pre v-pre><code>interface ElicitRequest {&#10;  method: "elicitation/create";&#10;  params: ElicitRequestParams;&#10;}</code></pre>

服务器请求通过客户端向用户获取更多信息。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the server to elicit additional information from the user via the client.</p></details>

示例：以词请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "method": "elicitation/create",&#10;  "params": {&#10;    "mode": "form",&#10;    "message": "Please provide your GitHub username",&#10;    "requestedSchema": {&#10;      "type": "object",&#10;      "properties": {&#10;        "name": {&#10;          "type": "string",&#10;          "title": "GitHub Username",&#10;          "description": "Your GitHub username"&#10;        }&#10;      },&#10;      "required": ["name"]&#10;    }&#10;  }&#10;} </code></pre>

方法：“ 引用/ 创建 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "elicitation/create"</p></details>

params: ElicitRequestParams

### `ElicitRequestParams`

*typescript*

<pre v-pre><code>ElicitRequestParams: ElicitRequestFormParams | ElicitRequestURLParams</code></pre>

请求通过客户端获取用户补充资料的参数。

<details class="mcp-en"><summary>英文对照</summary><p>The parameters for a request to elicit additional information from the user via the client.</p></details>

### `ElicitResult`

*typescript*

<pre v-pre><code>interface ElicitResult {&#10;  action: "accept" | "decline" | "cancel";&#10;  content?: { [key: string]: string | number | boolean | string[] };&#10;  _meta?: MetaObject;&#10;}</code></pre>

客户端返回的求出/ 创建请求结果。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the client for an elicitation/create request.</p></details>

示例：输入单字段

<details class="mcp-en"><summary>英文对照</summary><p>Example: Input single field</p></details>

*typescript*

<pre v-pre><code>{&#10;  "action": "accept",&#10;  "content": {&#10;    "name": "octocat"&#10;  }&#10;} </code></pre>

示例：输入多个字段

<details class="mcp-en"><summary>英文对照</summary><p>Example: Input multiple fields</p></details>

*typescript*

<pre v-pre><code>{&#10;  "action": "accept",&#10;  "content": {&#10;    "name": "Monalisa Octocat",&#10;    "email": "octocat@github.com",&#10;    "age": 30&#10;  }&#10;} </code></pre>

示例：输入分数

<details class="mcp-en"><summary>英文对照</summary><p>Example: Input a fractional number</p></details>

*typescript*

<pre v-pre><code>{&#10;  "action": "accept",&#10;  "content": {&#10;    "temperature": 21.5&#10;  }&#10;} </code></pre>

示例：接受 URL 模式(无内容)

<details class="mcp-en"><summary>英文对照</summary><p>Example: Accept URL mode (no content)</p></details>

*typescript*

<pre v-pre><code>{&#10;  "action": "accept"&#10;} </code></pre>

动作："接受" QQ"decline" QQ"取消"

<details class="mcp-en"><summary>英文对照</summary><p>action: "accept" | "decline" | "cancel"</p></details>

用户对诱导的反应行动。

<details class="mcp-en"><summary>英文对照</summary><p>The user action in response to the elicitation.</p></details>

`"accept"` :用户提交表格/确认动作

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"accept"&#96;: User submitted the form/confirmed the action</p></details>

`"decline"` :用户明确拒绝动作

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"decline"&#96;: User explicitly declined the action</p></details>

`"cancel"` :用户在没有明确选择的情况下被解职。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"cancel"&#96;: User dismissed without making an explicit choice</p></details>

内容：&\#123; \[键：字符串\]: 字符串编号 &\#123;&\#125; 布尔 &\#123;&\#125; 字符串 &\#123;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>content?: &#123; [key: string]: string | number | boolean | string[] &#125;</p></details>

提交的形式数据，仅在动作为 `"accept"` 时存在，模式为 `"form"` . 包含符合要求的图案的值。 被接收到的带外模式响应。

<details class="mcp-en"><summary>英文对照</summary><p>The submitted form data, only present when action is &#96;"accept"&#96; and mode was &#96;"form"&#96;. Contains values matching the requested schema. Omitted for out-of-band mode responses.</p></details>

\_meta?: MetaObject

### `BooleanSchema`

*typescript*

<pre v-pre><code>interface BooleanSchema {&#10;  type: "boolean";&#10;  title?: string;&#10;  description?: string;&#10;  default?: boolean;&#10;}</code></pre>

示例：布尔输入方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: Boolean input schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "boolean",&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "default": false&#10;} </code></pre>

类型：“ 布尔 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "boolean"</p></details>

title?: string

description?: string

default?: boolean

### `ElicitRequestFormParams`

*typescript*

<pre v-pre><code>interface ElicitRequestFormParams {&#10;  mode?: "form";&#10;  message: string;&#10;  requestedSchema: {&#10;    $schema?: string;&#10;    type: "object";&#10;    properties: { [key: string]: PrimitiveSchemaDefinition };&#10;    required?: string[];&#10;  };&#10;  _meta?: MetaObject;&#10;}</code></pre>

请求通过客户端的表格从用户获取非敏感信息的参数。

<details class="mcp-en"><summary>英文对照</summary><p>The parameters for a request to elicit non-sensitive information from the user via a form in the client.</p></details>

示例：合法单字段

<details class="mcp-en"><summary>英文对照</summary><p>Example: Elicit single field</p></details>

*typescript*

<pre v-pre><code>{&#10;  "mode": "form",&#10;  "message": "Please provide your GitHub username",&#10;  "requestedSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "name": {&#10;        "type": "string"&#10;      }&#10;    },&#10;    "required": ["name"]&#10;  }&#10;} </code></pre>

示例：合法多个字段

<details class="mcp-en"><summary>英文对照</summary><p>Example: Elicit multiple fields</p></details>

*typescript*

<pre v-pre><code>{&#10;  "mode": "form",&#10;  "message": "Please provide your contact information",&#10;  "requestedSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "name": {&#10;        "type": "string",&#10;        "description": "Your full name"&#10;      },&#10;      "email": {&#10;        "type": "string",&#10;        "format": "email",&#10;        "description": "Your email address"&#10;      },&#10;      "age": {&#10;        "type": "number",&#10;        "minimum": 18,&#10;        "description": "Your age"&#10;      }&#10;    },&#10;    "required": ["name", "email"]&#10;  }&#10;} </code></pre>

模式 ?: “ 形式”

<details class="mcp-en"><summary>英文对照</summary><p>mode?: "form"</p></details>

诱导模式。

<details class="mcp-en"><summary>英文对照</summary><p>The elicitation mode.</p></details>

message: string

向用户介绍所请求的信息的信息。

<details class="mcp-en"><summary>英文对照</summary><p>The message to present to the user describing what information is being requested.</p></details>

请求的Schema: &\#123; $schema?: 字符串; 类型：“对象”; 属性：&\#123; \[关键：字符串\]: 原始的Schema定义&\#125;; 需要吗：字符串\[;\] ?

<details class="mcp-en"><summary>英文对照</summary><p>requestedSchema: &#123; $schema?: string; type: "object"; properties: &#123; [key: string]: PrimitiveSchemaDefinition &#125;; required?: string[]; &#125;</p></details>

限制子集 JSON Schema . 只有顶级属性是允许的，不筑巢。

<details class="mcp-en"><summary>英文对照</summary><p>A restricted subset of JSON Schema. Only top-level properties are allowed, without nesting.</p></details>

\_meta?: MetaObject

### `ElicitRequestURLParams`

*typescript*

<pre v-pre><code>interface ElicitRequestURLParams {&#10;  mode: "url";&#10;  message: string;&#10;  url: string;&#10;  _meta?: MetaObject;&#10;}</code></pre>

通过客户端的URL向用户获取信息的请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>The parameters for a request to elicit information from the user via a URL in the client.</p></details>

示例：合法敏感数据

<details class="mcp-en"><summary>英文对照</summary><p>Example: Elicit sensitive data</p></details>

*typescript*

<pre v-pre><code>{&#10;  "mode": "url",&#10;  "url": "https://mcp.example.com/ui/set_api_key",&#10;  "message": "Please provide your API key to continue."&#10;} </code></pre>

模式：“ url ”

<details class="mcp-en"><summary>英文对照</summary><p>mode: "url"</p></details>

诱导模式。

<details class="mcp-en"><summary>英文对照</summary><p>The elicitation mode.</p></details>

message: string

向用户提供说明为何需要互动的信息。

<details class="mcp-en"><summary>英文对照</summary><p>The message to present to the user explaining why the interaction is needed.</p></details>

url: string

用户应该导航的 URL。

<details class="mcp-en"><summary>英文对照</summary><p>The URL that the user should navigate to.</p></details>

\_meta?: MetaObject

### `EnumSchema`

*typescript*

<pre v-pre><code>EnumSchema:&#10;  | SingleSelectEnumSchema&#10;  | MultiSelectEnumSchema&#10;  | LegacyTitledEnumSchema</code></pre>

### `LegacyTitledEnumSchema`

*typescript*

<pre v-pre><code>interface LegacyTitledEnumSchema {&#10;  type: "string";&#10;  title?: string;&#10;  description?: string;&#10;  enum: string[];&#10;  enumNames?: string[];&#10;  default?: string;&#10;}</code></pre>

使用标题SingleSele ElectEnumSchema 代替。 未来版本中将删除此界面。

<details class="mcp-en"><summary>英文对照</summary><p>Use TitledSingleSelectEnumSchema instead. This interface will be removed in a future version.</p></details>

类型：“ 字符串 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "string"</p></details>

title?: string

description?: string

enum: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>enum: string[]</p></details>

语句名称?: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>enumNames?: string[]</p></details>

(Legacy) 显示 enum 值的名称。 根据JSON schema 2020-12. 标本不标准。

<details class="mcp-en"><summary>英文对照</summary><p>(Legacy) Display names for enum values. Non-standard according to JSON schema 2020-12.</p></details>

default?: string

### `MultiSelectEnumSchema`

*typescript*

<pre v-pre><code>MultiSelectEnumSchema:&#10;  | UntitledMultiSelectEnumSchema&#10;  | TitledMultiSelectEnumSchema</code></pre>

### `NumberSchema`

*typescript*

<pre v-pre><code>interface NumberSchema {&#10;  type: "number" | "integer";&#10;  title?: string;&#10;  description?: string;&#10;  minimum?: number;&#10;  maximum?: number;&#10;  default?: number;&#10;}</code></pre>

示例：数字输入方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: Number input schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "number",&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "minimum": 0,&#10;  "maximum": 100,&#10;  "default": 50&#10;} </code></pre>

类型：“ 数” +“ 整数”

<details class="mcp-en"><summary>英文对照</summary><p>type: "number" | "integer"</p></details>

title?: string

description?: string

minimum?: number

maximum?: number

default?: number

### `PrimitiveSchemaDefinition`

*typescript*

<pre v-pre><code>PrimitiveSchemaDefinition:&#10;  | StringSchema&#10;  | NumberSchema&#10;  | BooleanSchema&#10;  | EnumSchema</code></pre>

限制对弦，数字，布尔斯，和enums的图案定义，没有巢中的对象。 唯一允许的阵列是多选义。

<details class="mcp-en"><summary>英文对照</summary><p>Restricted schema definitions for strings, numbers, booleans, and enums, without nested objects. The only arrays allowed are multi-select enums.</p></details>

### `SingleSelectEnumSchema`

*typescript*

<pre v-pre><code>SingleSelectEnumSchema:&#10;  | UntitledSingleSelectEnumSchema&#10;  | TitledSingleSelectEnumSchema</code></pre>

### `StringSchema`

*typescript*

<pre v-pre><code>interface StringSchema {&#10;  type: "string";&#10;  title?: string;&#10;  description?: string;&#10;  minLength?: number;&#10;  maxLength?: number;&#10;  format?: "uri" | "email" | "date" | "date-time";&#10;  default?: string;&#10;}</code></pre>

示例：电子邮件输入方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: Email input schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "string",&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "minLength": 3,&#10;  "maxLength": 50,&#10;  "format": "email",&#10;  "default": "user@example.com"&#10;} </code></pre>

类型：“ 字符串 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "string"</p></details>

title?: string

description?: string

minLength?: number

maxLength?: number

格式?:"uri" QQ "电子邮件" QQ "日期" QQ "日期-时间"

<details class="mcp-en"><summary>英文对照</summary><p>format?: "uri" | "email" | "date" | "date-time"</p></details>

default?: string

### `TitledMultiSelectEnumSchema`

*typescript*

<pre v-pre><code>interface TitledMultiSelectEnumSchema {&#10;  type: "array";&#10;  title?: string;&#10;  description?: string;&#10;  minItems?: number;&#10;  maxItems?: number;&#10;  items: { anyOf: { const: string; title: string }[] };&#10;  default?: string[];&#10;}</code></pre>

用于多选题的 Schema 计数，每个选项都显示标题。

<details class="mcp-en"><summary>英文对照</summary><p>Schema for multiple-selection enumeration with display titles for each option.</p></details>

示例：标题颜色多选择方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: Titled color multi-select schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "array",&#10;  "title": "Color Selection",&#10;  "description": "Choose your favorite colors",&#10;  "minItems": 1,&#10;  "maxItems": 2,&#10;  "items": {&#10;    "anyOf": [&#10;      { "const": "#FF0000", "title": "Red" },&#10;      { "const": "#00FF00", "title": "Green" },&#10;      { "const": "#0000FF", "title": "Blue" }&#10;    ]&#10;  },&#10;  "default": ["#FF0000", "#00FF00"]&#10;} </code></pre>

类型：“ 阵列 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "array"</p></details>

title?: string

enum 字段的可选标题。

<details class="mcp-en"><summary>英文对照</summary><p>Optional title for the enum field.</p></details>

description?: string

enum 字段的可选描述。

<details class="mcp-en"><summary>英文对照</summary><p>Optional description for the enum field.</p></details>

minItems?: number

要选择的项目最少数。

<details class="mcp-en"><summary>英文对照</summary><p>Minimum number of items to select.</p></details>

maxItems?: number

要选择的最大项目数。

<details class="mcp-en"><summary>英文对照</summary><p>Maximum number of items to select.</p></details>

项：&\#123; const:string; 标题：tyring&\#125;&\#125;&\#125; \[\]&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>items: &#123; anyOf: &#123; const: string; title: string &#125;[] &#125;</p></details>

带有 enum 选项和显示标签的阵列项的图示。

<details class="mcp-en"><summary>英文对照</summary><p>Schema for array items with enum options and display labels.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

任何 &\#123; const:string; 标题：string&\#125; \[\]

<details class="mcp-en"><summary>英文对照</summary><p>anyOf: &#123; const: string; title: string &#125;[]</p></details>

带有数值和显示标签的 enum 选项组。

<details class="mcp-en"><summary>英文对照</summary><p>Array of enum options with values and display labels.</p></details>

默认 ?: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>default?: string[]</p></details>

可选的默认值。

<details class="mcp-en"><summary>英文对照</summary><p>Optional default value.</p></details>

### `TitledSingleSelectEnumSchema`

*typescript*

<pre v-pre><code>interface TitledSingleSelectEnumSchema {&#10;  type: "string";&#10;  title?: string;&#10;  description?: string;&#10;  oneOf: { const: string; title: string }[];&#10;  default?: string;&#10;}</code></pre>

用于单选的列表的 Schema，并附有每个选项的显示标题。

<details class="mcp-en"><summary>英文对照</summary><p>Schema for single-selection enumeration with display titles for each option.</p></details>

示例：标题颜色选择方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: Titled color select schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "string",&#10;  "title": "Color Selection",&#10;  "description": "Choose your favorite color",&#10;  "oneOf": [&#10;    { "const": "#FF0000", "title": "Red" },&#10;    { "const": "#00FF00", "title": "Green" },&#10;    { "const": "#0000FF", "title": "Blue" }&#10;  ],&#10;  "default": "#FF0000"&#10;} </code></pre>

类型：“ 字符串 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "string"</p></details>

title?: string

enum 字段的可选标题。

<details class="mcp-en"><summary>英文对照</summary><p>Optional title for the enum field.</p></details>

description?: string

enum 字段的可选描述。

<details class="mcp-en"><summary>英文对照</summary><p>Optional description for the enum field.</p></details>

&\#123; const:string; 标题：string&\#125; \[\]

<details class="mcp-en"><summary>英文对照</summary><p>oneOf: &#123; const: string; title: string &#125;[]</p></details>

带有数值和显示标签的 enum 选项组。

<details class="mcp-en"><summary>英文对照</summary><p>Array of enum options with values and display labels.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

const: string

电荷值。

<details class="mcp-en"><summary>英文对照</summary><p>The enum value.</p></details>

title: string

显示此选项的标签。

<details class="mcp-en"><summary>英文对照</summary><p>Display label for this option.</p></details>

default?: string

可选的默认值。

<details class="mcp-en"><summary>英文对照</summary><p>Optional default value.</p></details>

### `UntitledMultiSelectEnumSchema`

*typescript*

<pre v-pre><code>interface UntitledMultiSelectEnumSchema {&#10;  type: "array";&#10;  title?: string;&#10;  description?: string;&#10;  minItems?: number;&#10;  maxItems?: number;&#10;  items: { type: "string"; enum: string[] };&#10;  default?: string[];&#10;}</code></pre>

用于多选的列表的 Schema，不显示选项的标题。

<details class="mcp-en"><summary>英文对照</summary><p>Schema for multiple-selection enumeration without display titles for options.</p></details>

示例：颜色多选择方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: Color multi-select schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "array",&#10;  "title": "Color Selection",&#10;  "description": "Choose your favorite colors",&#10;  "minItems": 1,&#10;  "maxItems": 2,&#10;  "items": {&#10;    "type": "string",&#10;    "enum": ["Red", "Green", "Blue"]&#10;  },&#10;  "default": ["Red", "Green"]&#10;} </code></pre>

类型：“ 阵列 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "array"</p></details>

title?: string

enum 字段的可选标题。

<details class="mcp-en"><summary>英文对照</summary><p>Optional title for the enum field.</p></details>

description?: string

enum 字段的可选描述。

<details class="mcp-en"><summary>英文对照</summary><p>Optional description for the enum field.</p></details>

minItems?: number

要选择的项目最少数。

<details class="mcp-en"><summary>英文对照</summary><p>Minimum number of items to select.</p></details>

maxItems?: number

要选择的最大项目数。

<details class="mcp-en"><summary>英文对照</summary><p>Maximum number of items to select.</p></details>

项：&\#123;类型："字符串"; enum:string\[\]&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>items: &#123; type: "string"; enum: string[] &#125;</p></details>

阵列项的图示。

<details class="mcp-en"><summary>英文对照</summary><p>Schema for the array items.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

类型：“ 字符串 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "string"</p></details>

enum: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>enum: string[]</p></details>

要选择的 enum 值的矩阵。

<details class="mcp-en"><summary>英文对照</summary><p>Array of enum values to choose from.</p></details>

默认 ?: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>default?: string[]</p></details>

可选的默认值。

<details class="mcp-en"><summary>英文对照</summary><p>Optional default value.</p></details>

### `UntitledSingleSelectEnumSchema`

*typescript*

<pre v-pre><code>interface UntitledSingleSelectEnumSchema {&#10;  type: "string";&#10;  title?: string;&#10;  description?: string;&#10;  enum: string[];&#10;  default?: string;&#10;}</code></pre>

用于单选的列表的 Schema，但不显示选项的标题。

<details class="mcp-en"><summary>英文对照</summary><p>Schema for single-selection enumeration without display titles for options.</p></details>

示例：颜色选择方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: Color select schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "string",&#10;  "title": "Color Selection",&#10;  "description": "Choose your favorite color",&#10;  "enum": ["Red", "Green", "Blue"],&#10;  "default": "Red"&#10;} </code></pre>

类型：“ 字符串 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "string"</p></details>

title?: string

enum 字段的可选标题。

<details class="mcp-en"><summary>英文对照</summary><p>Optional title for the enum field.</p></details>

description?: string

enum 字段的可选描述。

<details class="mcp-en"><summary>英文对照</summary><p>Optional description for the enum field.</p></details>

enum: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>enum: string[]</p></details>

要选择的 enum 值的矩阵。

<details class="mcp-en"><summary>英文对照</summary><p>Array of enum values to choose from.</p></details>

default?: string

可选的默认值。

<details class="mcp-en"><summary>英文对照</summary><p>Optional default value.</p></details>

## `notifications/cancelled`

### `CancelledNotification`

*typescript*

<pre v-pre><code>interface CancelledNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/cancelled";&#10;  params: CancelledNotificationParams;&#10;}</code></pre>

客户发出这一通知是为了表明，它正在取消它以前发出的一项请求。

<details class="mcp-en"><summary>英文对照</summary><p>This notification is sent by the client to indicate that it is cancelling a request it previously issued.</p></details>

在 stdio 上，服务器也发送此通知，仅用于终止订阅/ listenstream:它引用了打开该流的 `subscriptions/listen` 请求的ID. 服务器 不得 使用此通知取消任何其他请求。

<details class="mcp-en"><summary>英文对照</summary><p>On stdio, the server also sends this notification, solely to terminate a subscriptions/listen stream: it references the ID of the &#96;subscriptions/listen&#96; request that opened the stream. Servers MUST NOT use this notification to cancel any other request.</p></details>

请求此时应该仍在处理中，但由于通信延迟，这条通知也可能在请求已经结束后才到达。

<details class="mcp-en"><summary>英文对照</summary><p>The request SHOULD still be in-flight, but due to communication latency, it is always possible that this notification MAY arrive after the request has already finished.</p></details>

这份通知表明结果将被使用，因此任何相关处理 应该 都会停止。

<details class="mcp-en"><summary>英文对照</summary><p>This notification indicates that the result will be unused, so any associated processing SHOULD cease.</p></details>

示例：用户请求的取消

<details class="mcp-en"><summary>英文对照</summary><p>Example: User-requested cancellation</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/cancelled",&#10;  "params": {&#10;    "requestId": "123",&#10;    "reason": "User requested cancellation"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/注销”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/cancelled"</p></details>

params: CancelledNotificationParams

### `CancelledNotificationParams`

*typescript*

<pre v-pre><code>interface CancelledNotificationParams {&#10;  _meta?: NotificationMetaObject;&#10;  requestId: RequestId;&#10;  reason?: string;&#10;}</code></pre>

a `notifications/cancelled` 通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;notifications/cancelled&#96; notification.</p></details>

示例：用户请求的取消

<details class="mcp-en"><summary>英文对照</summary><p>Example: User-requested cancellation</p></details>

*typescript*

<pre v-pre><code>{&#10;  "requestId": "123",&#10;  "reason": "User requested cancellation"&#10;} </code></pre>

\_meta?: NotificationMetaObject

requestId: RequestId

取消请求的ID。

<details class="mcp-en"><summary>英文对照</summary><p>The ID of the request to cancel.</p></details>

这 必须 对应的是客户端之前发布的请求的ID.

<details class="mcp-en"><summary>英文对照</summary><p>This MUST correspond to the ID of a request the client previously issued.</p></details>

reason?: string

描述取消原因的可选字符串。 可以 记录或提交用户。

<details class="mcp-en"><summary>英文对照</summary><p>An optional string describing the reason for the cancellation. This MAY be logged or presented to the user.</p></details>

## `notifications/message`

### `LoggingMessageNotification`

*typescript*

<pre v-pre><code>interface LoggingMessageNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/message";&#10;  params: LoggingMessageNotificationParams;&#10;}</code></pre>

JSONRPCNotization 日志消息从服务器传递给客户端。 客户端选择通过设置 `"io.modelcontextprotocol/logLevel"` 在请求的 `_meta` 中进行。

<details class="mcp-en"><summary>英文对照</summary><p>JSONRPCNotification of a log message passed from server to client. The client opts in by setting &#96;"io.modelcontextprotocol/logLevel"&#96; in a request's &#96;_meta&#96;.</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

示例：日志数据库连接失败

<details class="mcp-en"><summary>英文对照</summary><p>Example: Log database connection failed</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/message",&#10;  "params": {&#10;    "level": "error",&#10;    "logger": "database",&#10;    "data": {&#10;      "error": "Connection failed",&#10;      "details": {&#10;        "host": "localhost",&#10;        "port": 5432&#10;      }&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/信息”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/message"</p></details>

params: LoggingMessageNotificationParams

### `LoggingMessageNotificationParams`

*typescript*

<pre v-pre><code>interface LoggingMessageNotificationParams {&#10;  _meta?: NotificationMetaObject;&#10;  level: LoggingLevel;&#10;  logger?: string;&#10;  data: unknown;&#10;}</code></pre>

a `notifications/message` 通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;notifications/message&#96; notification.</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

示例：日志数据库连接失败

<details class="mcp-en"><summary>英文对照</summary><p>Example: Log database connection failed</p></details>

*typescript*

<pre v-pre><code>{&#10;  "level": "error",&#10;  "logger": "database",&#10;  "data": {&#10;    "error": "Connection failed",&#10;    "details": {&#10;      "host": "localhost",&#10;      "port": 5432&#10;    }&#10;  }&#10;} </code></pre>

\_meta?: NotificationMetaObject

level: LoggingLevel

日志信息的严重性。

<details class="mcp-en"><summary>英文对照</summary><p>The severity of this log message.</p></details>

logger?: string

发布此消息的日志的可选名称。

<details class="mcp-en"><summary>英文对照</summary><p>An optional name of the logger issuing this message.</p></details>

数据：未知

<details class="mcp-en"><summary>英文对照</summary><p>data: unknown</p></details>

要记录的数据，如字符串消息或对象。 任何JSON序列类型在此允许。

<details class="mcp-en"><summary>英文对照</summary><p>The data to be logged, such as a string message or an object. Any JSON serializable type is allowed here.</p></details>

## `notifications/progress`

### `ProgressNotification`

*typescript*

<pre v-pre><code>interface ProgressNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/progress";&#10;  params: ProgressNotificationParams;&#10;}</code></pre>

用于向接收者通报长期请求的最新进展情况的带外通知。

<details class="mcp-en"><summary>英文对照</summary><p>An out-of-band notification used to inform the receiver of a progress update for a long-running request.</p></details>

示例：进度信息

<details class="mcp-en"><summary>英文对照</summary><p>Example: Progress message</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/progress",&#10;  "params": {&#10;    "progressToken": "oivaizmir",&#10;    "progress": 50,&#10;    "total": 100,&#10;    "message": "Reticulating splines..."&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/进展”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/progress"</p></details>

params: ProgressNotificationParams

### `ProgressNotificationParams`

*typescript*

<pre v-pre><code>interface ProgressNotificationParams {&#10;  _meta?: NotificationMetaObject;&#10;  progressToken: ProgressToken;&#10;  progress: number;&#10;  total?: number;&#10;  message?: string;&#10;}</code></pre>

通知/进展通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a notifications/progress notification.</p></details>

示例：进度信息

<details class="mcp-en"><summary>英文对照</summary><p>Example: Progress message</p></details>

*typescript*

<pre v-pre><code>{&#10;  "progressToken": "oivaizmir",&#10;  "progress": 50,&#10;  "total": 100,&#10;  "message": "Reticulating splines..."&#10;} </code></pre>

\_meta?: NotificationMetaObject

progressToken: ProgressToken

最初请求中给出的进展标志，用于将本通知与正在处理的请求联系起来。

<details class="mcp-en"><summary>英文对照</summary><p>The progress token which was given in the initial request, used to associate this notification with the request that is proceeding.</p></details>

progress: number

迄今取得的进展。 每当取得进展时，即使总数不明，也应增加。

<details class="mcp-en"><summary>英文对照</summary><p>The progress thus far. This should increase every time progress is made, even if the total is unknown.</p></details>

total?: number

处理项目总数(或需要的全部进展)，如果知道的话。

<details class="mcp-en"><summary>英文对照</summary><p>Total number of items to process (or total progress required), if known.</p></details>

message?: string

描述当前进展的可选消息。

<details class="mcp-en"><summary>英文对照</summary><p>An optional message describing the current progress.</p></details>

## `notifications/prompts/list_changed`

### `PromptListChangedNotification`

*typescript*

<pre v-pre><code>interface PromptListChangedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/prompts/list_changed";&#10;  params?: NotificationParams;&#10;}</code></pre>

服务器向客户端发送的可选通知，告知其提供的提示列表已经更改。 只有在客户端通过 `promptsListChanged` 过滤字段请求时，此选项才会在订阅/收听流中交付。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of prompts it offers has changed. This is only delivered on a subscriptions/listen stream when the client requested it via the &#96;promptsListChanged&#96; filter field.</p></details>

示例：提示列表已更改

<details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts list changed</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/prompts/list_changed",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": "listen-1"&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/即时/列表\_已更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/prompts/list_changed"</p></details>

params?: NotificationParams

## `notifications/resources/list_changed`

### `ResourceListChangedNotification`

*typescript*

<pre v-pre><code>interface ResourceListChangedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/resources/list_changed";&#10;  params?: NotificationParams;&#10;}</code></pre>

服务器向客户端发送的可选通知，告知其可以从中读取的资源或资源模板列表已经更改。 只有在客户端通过 `resourcesListChanged` 过滤字段请求时，此选项才会在订阅/收听流中交付。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of resources or resource templates it can read from has changed. This is only delivered on a subscriptions/listen stream when the client requested it via the &#96;resourcesListChanged&#96; filter field.</p></details>

示例：资源列表已更改

<details class="mcp-en"><summary>英文对照</summary><p>Example: Resources list changed</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/resources/list_changed",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": "listen-1"&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/资源/列表\_已更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/resources/list_changed"</p></details>

params?: NotificationParams

## `notifications/resources/updated`

### `ResourceUpdatedNotification`

*typescript*

<pre v-pre><code>interface ResourceUpdatedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/resources/updated";&#10;  params: ResourceUpdatedNotificationParams;&#10;}</code></pre>

服务器向客户端发送通知，告知某资源已经改变，可能需要再次阅读。 仅通过用户选择通过 `resourceSubscriptions` 域订阅/收听请求发送资源。

<details class="mcp-en"><summary>英文对照</summary><p>A notification from the server to the client, informing it that a resource has changed and may need to be read again. This is only sent for resources the client opted in to via the &#96;resourceSubscriptions&#96; field of a subscriptions/listen request.</p></details>

示例：文件资源更新通知

<details class="mcp-en"><summary>英文对照</summary><p>Example: File resource updated notification</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/resources/updated",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": "listen-1"&#10;    },&#10;    "uri": "file:///project/src/main.rs"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/资源/更新”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/resources/updated"</p></details>

params: ResourceUpdatedNotificationParams

### `ResourceUpdatedNotificationParams`

*typescript*

<pre v-pre><code>interface ResourceUpdatedNotificationParams {&#10;  _meta?: NotificationMetaObject;&#10;  uri: string;&#10;}</code></pre>

a `notifications/resources/updated` 通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;notifications/resources/updated&#96; notification.</p></details>

示例：文件资源更新

<details class="mcp-en"><summary>英文对照</summary><p>Example: File resource updated</p></details>

*typescript*

<pre v-pre><code>{&#10;  "uri": "file:///project/src/main.rs"&#10;} </code></pre>

\_meta?: NotificationMetaObject

uri: string

更新的资源的 URI。 这也许是客户实际订阅的次资源。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource that has been updated. This might be a sub-resource of the one that the client actually subscribed to.</p></details>

## `notifications/subscriptions/acknowledged`

### `SubscriptionsAcknowledgedNotification`

*typescript*

<pre v-pre><code>interface SubscriptionsAcknowledgedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/subscriptions/acknowledged";&#10;  params: SubscriptionsAcknowledgedNotificationParams;&#10;}</code></pre>

由服务器发送，以确认已建立订阅/收听订阅，并报告它同意遵守哪些通知类型。

<details class="mcp-en"><summary>英文对照</summary><p>Sent by the server to acknowledge that a subscriptions/listen subscription has been established and to report which notification types it agreed to honor.</p></details>

此通知 必须 是服务器在 `io.modelcontextprotocol/subscriptionId` 中发送的首个带有订阅ID的信息。 服务器 不得 在确认之前会发出任何关于订阅的通知。 stdio ，每订阅一个频道，此订单由每个订阅ID定义，而不是每个频道：属于其他订阅的信息 可以 在它之前被互换。

<details class="mcp-en"><summary>英文对照</summary><p>This notification MUST be the first message the server sends carrying the subscription's ID in &#96;io.modelcontextprotocol/subscriptionId&#96;. The server MUST NOT send any notification on the subscription before acknowledging it. On stdio, where every subscription shares one channel, this ordering is defined per subscription ID and not per channel: messages belonging to other subscriptions MAY be interleaved before it.</p></details>

示例：已确认聆听

<details class="mcp-en"><summary>英文对照</summary><p>Example: Listen acknowledged</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/subscriptions/acknowledged",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": "listen-1"&#10;    },&#10;    "notifications": {&#10;      "toolsListChanged": true,&#10;      "resourceSubscriptions": ["file:///project/config.json"]&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/订阅/承认”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/subscriptions/acknowledged"</p></details>

params: SubscriptionsAcknowledgedNotificationParams

### `SubscriptionsAcknowledgedNotificationParams`

*typescript*

<pre v-pre><code>interface SubscriptionsAcknowledgedNotificationParams {&#10;  _meta?: NotificationMetaObject;&#10;  notifications: SubscriptionFilter;&#10;}</code></pre>

通知/签署/承认的通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a notifications/subscriptions/acknowledged notification.</p></details>

\_meta?: NotificationMetaObject

notifications: SubscriptionFilter

服务器同意遵守的要求通知类型子集。 只包括服务器实际支持的通知类型;如果客户端请求一个不支持的类型(例如当服务器没有提示时 `promptsListChanged` )，则从此集中省略。

<details class="mcp-en"><summary>英文对照</summary><p>The subset of requested notification types the server agreed to honor. Only includes notification types the server actually supports; if the client requested an unsupported type (e.g., &#96;promptsListChanged&#96; when the server has no prompts), it is omitted from this set.</p></details>

## `notifications/tools/list_changed`

### `ToolListChangedNotification`

*typescript*

<pre v-pre><code>interface ToolListChangedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/tools/list_changed";&#10;  params?: NotificationParams;&#10;}</code></pre>

服务器向客户端发送可选通知，告知其提供的工具清单已经改变。 只有在客户端通过 `toolsListChanged` 过滤字段请求时，此选项才会在订阅/收听流中交付。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of tools it offers has changed. This is only delivered on a subscriptions/listen stream when the client requested it via the &#96;toolsListChanged&#96; filter field.</p></details>

示例：工具列表已更改

<details class="mcp-en"><summary>英文对照</summary><p>Example: Tools list changed</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/tools/list_changed",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": "listen-1"&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/工具/列表\_更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/tools/list_changed"</p></details>

params?: NotificationParams

## 多回合曲线

### `InputRequests`

*typescript*

<pre v-pre><code>InputRequests: any</code></pre>

服务器启动的请求地图，客户端必须完成。 密钥是服务器指定的标识符;值是请求对象。

<details class="mcp-en"><summary>英文对照</summary><p>A map of server-initiated requests that the client must fulfill. Keys are server-assigned identifiers; values are the request objects.</p></details>

示例：说明和抽样输入请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation and sampling input requests</p></details>

*typescript*

<pre v-pre><code>{&#10;  "github_login": {&#10;    "method": "elicitation/create",&#10;    "params": {&#10;      "mode": "form",&#10;      "message": "Please provide your GitHub username",&#10;      "requestedSchema": {&#10;        "type": "object",&#10;        "properties": {&#10;          "name": {&#10;            "type": "string"&#10;          }&#10;        },&#10;        "required": ["name"]&#10;      }&#10;    }&#10;  },&#10;  "capital_of_france": {&#10;    "method": "sampling/createMessage",&#10;    "params": {&#10;      "messages": [&#10;        {&#10;          "role": "user",&#10;          "content": {&#10;            "type": "text",&#10;            "text": "What is the capital of France?"&#10;          }&#10;        }&#10;      ],&#10;      "maxTokens": 100&#10;    }&#10;  }&#10;} </code></pre>

### `InputRequiredResult`

*typescript*

<pre v-pre><code>interface InputRequiredResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  inputRequests?: InputRequests;&#10;  requestState?: string;&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器发送的输入请求(Involution RequiredResult)，以表示在完成请求前需要额外的输入。

<details class="mcp-en"><summary>英文对照</summary><p>An InputRequiredResult sent by the server to indicate that additional input is needed before the request can be completed.</p></details>

`inputRequests` 或 `requestState` 必须 中至少有一个在场。

<details class="mcp-en"><summary>英文对照</summary><p>At least one of &#96;inputRequests&#96; or &#96;requestState&#96; MUST be present.</p></details>

示例：输入要求附有引引和抽样输入请求和请求状态

<details class="mcp-en"><summary>英文对照</summary><p>Example: InputRequiredResult with elicitation and sampling input requests and request state</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "input_required",&#10;  "inputRequests": {&#10;    "github_login": {&#10;      "method": "elicitation/create",&#10;      "params": {&#10;        "message": "Please provide your GitHub username",&#10;        "requestedSchema": {&#10;          "type": "object",&#10;          "properties": {&#10;            "name": {&#10;              "type": "string"&#10;            }&#10;          },&#10;          "required": ["name"]&#10;        }&#10;      }&#10;    },&#10;    "capital_of_france": {&#10;      "method": "sampling/createMessage",&#10;      "params": {&#10;        "messages": [&#10;          {&#10;            "role": "user",&#10;            "content": {&#10;              "type": "text",&#10;              "text": "What is the capital of France?"&#10;            }&#10;          }&#10;        ],&#10;        "maxTokens": 100&#10;      }&#10;    }&#10;  },&#10;  "requestState": "eyJsb2NhdGlvbiI6Ik5ldyBZb3JrIn0"&#10;} </code></pre>

示例：仅请求状态的输入要求保留(装入预留)

<details class="mcp-en"><summary>英文对照</summary><p>Example: InputRequiredResult with request state only (load shedding)</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "input_required",&#10;  "requestState": "eyJwcm9ncmVzcyI6IjUwJSIsInN0YXRlIjoicHJvY2Vzc2luZyJ9"&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

inputRequests?: InputRequests

requestState?: string

### `InputResponses`

*typescript*

<pre v-pre><code>InputResponses: any</code></pre>

客户端对服务器启动的请求的响应地图。 密钥对应输入请求图中的密钥;值是每个请求的客户端结果。

<details class="mcp-en"><summary>英文对照</summary><p>A map of client responses to server-initiated requests. Keys correspond to the keys in the InputRequests map; values are the client's result for each request.</p></details>

实例：以词和抽样输入答复

<details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation and sampling input responses</p></details>

*typescript*

<pre v-pre><code>{&#10;  "github_login": {&#10;    "action": "accept",&#10;    "content": {&#10;      "name": "octocat"&#10;    }&#10;  },&#10;  "capital_of_france": {&#10;    "role": "assistant",&#10;    "content": {&#10;      "type": "text",&#10;      "text": "The capital of France is Paris."&#10;    },&#10;    "model": "claude-3-sonnet-20240307",&#10;    "stopReason": "endTurn"&#10;  }&#10;} </code></pre>

## `prompts/get`

### `GetPromptRequest`

*typescript*

<pre v-pre><code>interface GetPromptRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "prompts/get";&#10;  params: GetPromptRequestParams;&#10;}</code></pre>

客户端用来获取服务器提供的提示。

<details class="mcp-en"><summary>英文对照</summary><p>Used by the client to get a prompt provided by the server.</p></details>

示例：获取快速请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Get prompt request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "get-prompt-example",&#10;  "method": "prompts/get",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    },&#10;    "name": "code_review",&#10;    "arguments": {&#10;      "code": "def hello():\n    print('world')"&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 瞬间/ 秒”

<details class="mcp-en"><summary>英文对照</summary><p>method: "prompts/get"</p></details>

params: GetPromptRequestParams

### `GetPromptRequestParams`

*typescript*

<pre v-pre><code>interface GetPromptRequestParams {&#10;  _meta: RequestMetaObject;&#10;  inputResponses?: InputResponses;&#10;  requestState?: string;&#10;  name: string;&#10;  arguments?: { [key: string]: string };&#10;}</code></pre>

a `prompts/get` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;prompts/get&#96; request.</p></details>

示例：获取代码审查提示

<details class="mcp-en"><summary>英文对照</summary><p>Example: Get code review prompt</p></details>

*typescript*

<pre v-pre><code>{&#10;  "_meta": {&#10;    "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;    "io.modelcontextprotocol/clientInfo": {&#10;      "name": "ExampleClient",&#10;      "version": "1.0.0"&#10;    },&#10;    "io.modelcontextprotocol/clientCapabilities": {}&#10;  },&#10;  "name": "code_review",&#10;  "arguments": {&#10;    "code": "def hello():\n    print('world')"&#10;  }&#10;} </code></pre>

\_meta: RequestMetaObject

inputResponses?: InputResponses

requestState?: string

name: string

即时或即时模板的名称。

<details class="mcp-en"><summary>英文对照</summary><p>The name of the prompt or prompt template.</p></details>

参数 ?: &\#123; \[关键词：字符串\]:string &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>arguments?: &#123; [key: string]: string &#125;</p></details>

用来诱导催眠的争论。

<details class="mcp-en"><summary>英文对照</summary><p>Arguments to use for templating the prompt.</p></details>

### `GetPromptResultResponse`

*typescript*

<pre v-pre><code>interface GetPromptResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: InputRequiredResult | GetPromptResult;&#10;}</code></pre>

服务器对一个提示/ 获取请求的成功响应。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a prompts/get request.</p></details>

示例：获得及时的结果反应

<details class="mcp-en"><summary>英文对照</summary><p>Example: Get prompt result response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "get-prompt-example",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "description": "Code review prompt",&#10;    "messages": [&#10;      {&#10;        "role": "user",&#10;        "content": {&#10;          "type": "text",&#10;          "text": "Please review this Python code:\ndef hello():\n    print('world')"&#10;        }&#10;      }&#10;    ]&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

结果：输入需要的“ 获得”。

<details class="mcp-en"><summary>英文对照</summary><p>result: InputRequiredResult | GetPromptResult</p></details>

### `GetPromptResult`

*typescript*

<pre v-pre><code>interface GetPromptResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  description?: string;&#10;  messages: PromptMessage[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器返回的 protes/ get 请求结果。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a prompts/get request.</p></details>

示例：代码审查即时

<details class="mcp-en"><summary>英文对照</summary><p>Example: Code review prompt</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "description": "Code review prompt",&#10;  "messages": [&#10;    {&#10;      "role": "user",&#10;      "content": {&#10;        "type": "text",&#10;        "text": "Please review this Python code:\ndef hello():\n    print('world')"&#10;      }&#10;    }&#10;  ]&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

description?: string

提示的可选描述。

<details class="mcp-en"><summary>英文对照</summary><p>An optional description for the prompt.</p></details>

messages: PromptMessage\[\]

### `PromptMessage`

*typescript*

<pre v-pre><code>interface PromptMessage {&#10;  role: Role;&#10;  content: ContentBlock;&#10;}</code></pre>

描述作为提示的一部分返回的消息。

<details class="mcp-en"><summary>英文对照</summary><p>Describes a message returned as part of a prompt.</p></details>

这与抽样Message类似，但也支持嵌入来自 MCP 服务器的资源。

<details class="mcp-en"><summary>英文对照</summary><p>This is similar to SamplingMessage, but also supports the embedding of resources from the MCP server.</p></details>

示例：带有文本内容的用户信息

<details class="mcp-en"><summary>英文对照</summary><p>Example: User message with text content</p></details>

*typescript*

<pre v-pre><code>{&#10;  "role": "user",&#10;  "content": {&#10;    "type": "text",&#10;    "text": "Please review this Python code:\ndef hello():\n    print('world')"&#10;  }&#10;} </code></pre>

role: Role

content: ContentBlock

## `prompts/list`

### `ListPromptsRequest`

*typescript*

<pre v-pre><code>interface ListPromptsRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  params: PaginatedRequestParams;&#10;  method: "prompts/list";&#10;}</code></pre>

客户端发送请求服务器拥有的提示和提示模板列表。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of prompts and prompt templates the server has.</p></details>

示例：列表提示请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: List prompts request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "list-prompts-example",&#10;  "method": "prompts/list",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

params: PaginatedRequestParams

方法：“ 瞬间/ 列表 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "prompts/list"</p></details>

### `ListPromptsResultResponse`

*typescript*

<pre v-pre><code>interface ListPromptsResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: ListPromptsResult;&#10;}</code></pre>

服务器对 points/ list 请求的成功响应。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a prompts/list request.</p></details>

示例：列表提示结果响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: List prompts result response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "list-prompts-example",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "prompts": [&#10;      {&#10;        "name": "code_review",&#10;        "title": "Request Code Review",&#10;        "description": "Asks the LLM to analyze code quality and suggest improvements",&#10;        "arguments": [&#10;          {&#10;            "name": "code",&#10;            "description": "The code to review",&#10;            "required": true&#10;          }&#10;        ],&#10;        "icons": [&#10;          {&#10;            "src": "https://example.com/review-icon.svg",&#10;            "mimeType": "image/svg+xml",&#10;            "sizes": ["any"]&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "nextCursor": "next-page-cursor",&#10;    "ttlMs": 600000,&#10;    "cacheScope": "public"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

result: ListPromptsResult

### `ListPromptsResult`

*typescript*

<pre v-pre><code>interface ListPromptsResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  nextCursor?: string;&#10;  ttlMs: number;&#10;  cacheScope: "public" | "private";&#10;  prompts: Prompt[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器返回的 express/ list 请求结果。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a prompts/list request.</p></details>

示例：带有光标和 TTL 的提示列表

<details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts list with cursor and TTL</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "prompts": [&#10;    {&#10;      "name": "code_review",&#10;      "title": "Request Code Review",&#10;      "description": "Asks the LLM to analyze code quality and suggest improvements",&#10;      "arguments": [&#10;        {&#10;          "name": "code",&#10;          "description": "The code to review",&#10;          "required": true&#10;        }&#10;      ],&#10;      "icons": [&#10;        {&#10;          "src": "https://example.com/review-icon.svg",&#10;          "mimeType": "image/svg+xml",&#10;          "sizes": ["any"]&#10;        }&#10;      ]&#10;    }&#10;  ],&#10;  "nextCursor": "next-page-cursor",&#10;  "ttlMs": 600000,&#10;  "cacheScope": "public"&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

nextCursor?: string

代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details>

ttlMs: number

服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。

<details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details>

0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。

<details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details>

如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。

<details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details>

缓存范围："公" QQ"私"

<details class="mcp-en"><summary>英文对照</summary><p>cacheScope: "public" | "private"</p></details>

表示缓存响应的预期范围，类似于HTTP `Cache-Control: public` vs `Cache-Control: private` .

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP &#96;Cache-Control: public&#96; vs &#96;Cache-Control: private&#96;.</p></details>

`"public"` :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"public"&#96;: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details>

`"private"` :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"private"&#96;: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details>

prompts: Prompt\[\]

### `Prompt`

*typescript*

<pre v-pre><code>interface Prompt {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  description?: string;&#10;  arguments?: PromptArgument[];&#10;  _meta?: MetaObject;&#10;}</code></pre>

服务器提供的即时或即时模板。

<details class="mcp-en"><summary>英文对照</summary><p>A prompt or prompt template that the server offers.</p></details>

示例：带参数的代码审查提示

<details class="mcp-en"><summary>英文对照</summary><p>Example: Code review prompt with arguments</p></details>

*typescript*

<pre v-pre><code>{&#10;  "name": "code_review",&#10;  "title": "Request Code Review",&#10;  "description": "Asks the LLM to analyze code quality and suggest improvements",&#10;  "arguments": [&#10;    {&#10;      "name": "code",&#10;      "description": "The code to review",&#10;      "required": true&#10;    },&#10;    {&#10;      "name": "focus",&#10;      "description": "Aspect of the code to focus on, such as security or performance",&#10;      "required": false&#10;    }&#10;  ]&#10;} </code></pre>

icons?: Icon\[\]

可选的一组大小图标，客户端可以在用户界面中显示。

<details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details>

支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details>

`image/png` - PNG 图像(安全，普遍兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/png&#96; - PNG images (safe, universal compatibility)</p></details>

`image/jpeg` (和 `image/jpg` ) - JPEG 图像(安全，通用兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/jpeg&#96; (and &#96;image/jpg&#96;) - JPEG images (safe, universal compatibility)</p></details>

支持渲染图标的客户端 应该 也支持：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details>

`image/svg+xml` - SVG图像(可缩放但需要安全防范)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/svg+xml&#96; - SVG images (scalable but requires security precautions)</p></details>

`image/webp` - WebP 图像(现代，高效格式)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/webp&#96; - WebP images (modern, efficient format)</p></details>

name: string

用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn't present).</p></details>

title?: string

用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details>

如果不提供，则应当使用名称来显示(工具除外，工具 `annotations.title` 应优先于使用 `name` ，如果存在的话).

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where &#96;annotations.title&#96; should be given precedence over using &#96;name&#96;, if present).</p></details>

description?: string

此提示提供的可选描述

<details class="mcp-en"><summary>英文对照</summary><p>An optional description of what this prompt provides</p></details>

arguments?: PromptArgument\[\]

用于诱导提示的参数列表。

<details class="mcp-en"><summary>英文对照</summary><p>A list of arguments to use for templating the prompt.</p></details>

\_meta?: MetaObject

### `PromptArgument`

*typescript*

<pre v-pre><code>interface PromptArgument {&#10;  name: string;&#10;  title?: string;&#10;  description?: string;&#10;  required?: boolean;&#10;}</code></pre>

描述一个可以被一个提示接受的论据。

<details class="mcp-en"><summary>英文对照</summary><p>Describes an argument that a prompt can accept.</p></details>

示例：标题下的必要参数

<details class="mcp-en"><summary>英文对照</summary><p>Example: Required argument with title</p></details>

*typescript*

<pre v-pre><code>{&#10;  "name": "code",&#10;  "title": "Code",&#10;  "description": "The code to review",&#10;  "required": true&#10;} </code></pre>

name: string

用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn't present).</p></details>

title?: string

用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details>

如果不提供，则应当使用名称来显示(工具除外，工具 `annotations.title` 应优先于使用 `name` ，如果存在的话).

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where &#96;annotations.title&#96; should be given precedence over using &#96;name&#96;, if present).</p></details>

description?: string

人可读论论之描述。

<details class="mcp-en"><summary>英文对照</summary><p>A human-readable description of the argument.</p></details>

required?: boolean

是否必须提供这一论点。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this argument must be provided.</p></details>

## `resources/list`

### `ListResourcesRequest`

*typescript*

<pre v-pre><code>interface ListResourcesRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  params: PaginatedRequestParams;&#10;  method: "resources/list";&#10;}</code></pre>

客户端发送请求服务器拥有的资源列表。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of resources the server has.</p></details>

示例：列表资源请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: List resources request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "list-resources-example",&#10;  "method": "resources/list",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

params: PaginatedRequestParams

方法：“资源/清单”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/list"</p></details>

### `ListResourcesResultResponse`

*typescript*

<pre v-pre><code>interface ListResourcesResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: ListResourcesResult;&#10;}</code></pre>

服务器对资源/列表请求的成功响应。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a resources/list request.</p></details>

示例：列出资源结果响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: List resources result response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "list-resources-example",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "resources": [&#10;      {&#10;        "uri": "file:///project/src/main.rs",&#10;        "name": "main.rs",&#10;        "title": "Rust Software Application Main File",&#10;        "description": "Primary application entry point",&#10;        "mimeType": "text/x-rust",&#10;        "icons": [&#10;          {&#10;            "src": "https://example.com/rust-file-icon.png",&#10;            "mimeType": "image/png",&#10;            "sizes": ["48x48"]&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "nextCursor": "eyJwYWdlIjogM30=",&#10;    "ttlMs": 600000,&#10;    "cacheScope": "private"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

result: ListResourcesResult

### `ListResourcesResult`

*typescript*

<pre v-pre><code>interface ListResourcesResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  nextCursor?: string;&#10;  ttlMs: number;&#10;  cacheScope: "public" | "private";&#10;  resources: Resource[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器返回的用于资源/列表请求的结果。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a resources/list request.</p></details>

示例：带有光标和 TTL 的资源列表

<details class="mcp-en"><summary>英文对照</summary><p>Example: Resources list with cursor and TTL</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "resources": [&#10;    {&#10;      "uri": "file:///project/src/main.rs",&#10;      "name": "main.rs",&#10;      "title": "Rust Software Application Main File",&#10;      "description": "Primary application entry point",&#10;      "mimeType": "text/x-rust",&#10;      "icons": [&#10;        {&#10;          "src": "https://example.com/rust-file-icon.png",&#10;          "mimeType": "image/png",&#10;          "sizes": ["48x48"]&#10;        }&#10;      ]&#10;    }&#10;  ],&#10;  "nextCursor": "eyJwYWdlIjogM30=",&#10;  "ttlMs": 600000,&#10;  "cacheScope": "private"&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

nextCursor?: string

代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details>

ttlMs: number

服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。

<details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details>

0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。

<details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details>

如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。

<details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details>

缓存范围："公" QQ"私"

<details class="mcp-en"><summary>英文对照</summary><p>cacheScope: "public" | "private"</p></details>

表示缓存响应的预期范围，类似于HTTP `Cache-Control: public` vs `Cache-Control: private` .

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP &#96;Cache-Control: public&#96; vs &#96;Cache-Control: private&#96;.</p></details>

`"public"` :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"public"&#96;: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details>

`"private"` :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"private"&#96;: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details>

resources: Resource\[\]

### `Resource`

*typescript*

<pre v-pre><code>interface Resource {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  uri: string;&#10;  description?: string;&#10;  mimeType?: string;&#10;  annotations?: Annotations;&#10;  size?: number;&#10;  _meta?: MetaObject;&#10;}</code></pre>

服务器能够读取的已知资源。

<details class="mcp-en"><summary>英文对照</summary><p>A known resource that the server is capable of reading.</p></details>

示例：带有说明的文件资源

<details class="mcp-en"><summary>英文对照</summary><p>Example: File resource with annotations</p></details>

*typescript*

<pre v-pre><code>{&#10;  "uri": "file:///project/README.md",&#10;  "name": "README.md",&#10;  "title": "Project Documentation",&#10;  "mimeType": "text/markdown",&#10;  "annotations": {&#10;    "audience": ["user"],&#10;    "priority": 0.8,&#10;    "lastModified": "2025-01-12T15:00:58Z"&#10;  }&#10;} </code></pre>

icons?: Icon\[\]

可选的一组大小图标，客户端可以在用户界面中显示。

<details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details>

支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details>

`image/png` - PNG 图像(安全，普遍兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/png&#96; - PNG images (safe, universal compatibility)</p></details>

`image/jpeg` (和 `image/jpg` ) - JPEG 图像(安全，通用兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/jpeg&#96; (and &#96;image/jpg&#96;) - JPEG images (safe, universal compatibility)</p></details>

支持渲染图标的客户端 应该 也支持：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details>

`image/svg+xml` - SVG图像(可缩放但需要安全防范)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/svg+xml&#96; - SVG images (scalable but requires security precautions)</p></details>

`image/webp` - WebP 图像(现代，高效格式)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/webp&#96; - WebP images (modern, efficient format)</p></details>

name: string

用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn't present).</p></details>

title?: string

用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details>

如果不提供，则应当使用名称来显示(工具除外，工具 `annotations.title` 应优先于使用 `name` ，如果存在的话).

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where &#96;annotations.title&#96; should be given precedence over using &#96;name&#96;, if present).</p></details>

uri: string

此资源的URI.

<details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details>

description?: string

描述此资源代表什么。

<details class="mcp-en"><summary>英文对照</summary><p>A description of what this resource represents.</p></details>

客户端可以利用这个方法来提高LLM对现有资源的理解。 可以认为是"物"对模型。

<details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.</p></details>

mimeType?: string

如果知道，此资源的 MIME 类型。

<details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details>

annotations?: Annotations

客户端的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details>

size?: number

原始资源内容的大小，以字节(即基数64编码或任何符号化之前)表示，如果知道的话。

<details class="mcp-en"><summary>英文对照</summary><p>The size of the raw resource content, in bytes (i.e., before base64 encoding or any tokenization), if known.</p></details>

这可以被Hosts用来显示文件大小和估计上下文窗口的使用。

<details class="mcp-en"><summary>英文对照</summary><p>This can be used by Hosts to display file sizes and estimate context window usage.</p></details>

\_meta?: MetaObject

## `resources/read`

### `ReadResourceRequest`

*typescript*

<pre v-pre><code>interface ReadResourceRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "resources/read";&#10;  params: ReadResourceRequestParams;&#10;}</code></pre>

从客户端发送到服务器，读取特定资源URI.

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to the server, to read a specific resource URI.</p></details>

示例：读取资源请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Read resource request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "read-resource-example",&#10;  "method": "resources/read",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    },&#10;    "uri": "file:///project/src/main.rs"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 资源/ 读取 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/read"</p></details>

params: ReadResourceRequestParams

### `ReadResourceRequestParams`

*typescript*

<pre v-pre><code>interface ReadResourceRequestParams {&#10;  _meta: RequestMetaObject;&#10;  inputResponses?: InputResponses;&#10;  requestState?: string;&#10;  uri: string;&#10;}</code></pre>

a `resources/read` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;resources/read&#96; request.</p></details>

\_meta: RequestMetaObject

inputResponses?: InputResponses

requestState?: string

uri: string

资源URI. URI可以使用任何协议;它取决于服务器如何解释。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource. The URI can use any protocol; it is up to the server how to interpret it.</p></details>

### `ReadResourceResultResponse`

*typescript*

<pre v-pre><code>interface ReadResourceResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: InputRequiredResult | ReadResourceResult;&#10;}</code></pre>

服务器对资源/阅读请求的成功响应。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a resources/read request.</p></details>

示例：读取资源结果响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: Read resource result response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "read-resource-example",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "contents": [&#10;      {&#10;        "uri": "file:///project/src/main.rs",&#10;        "mimeType": "text/x-rust",&#10;        "text": "fn main() {\n    println!(\"Hello world!\");\n}"&#10;      }&#10;    ]&#10;  }&#10;} </code></pre>

示例：用 TTL 读取资源结果响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: Read resource result response with TTL</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "read-resource-with-ttl-example",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "contents": [&#10;      {&#10;        "uri": "file:///project/src/main.rs",&#10;        "mimeType": "text/x-rust",&#10;        "text": "fn main() {\n    println!(\"Hello world!\");\n}"&#10;      }&#10;    ],&#10;    "ttlMs": 60000,&#10;    "cacheScope": "private"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

结果：输入需要 QQ 读取资源 Result

<details class="mcp-en"><summary>英文对照</summary><p>result: InputRequiredResult | ReadResourceResult</p></details>

### `ReadResourceResult`

*typescript*

<pre v-pre><code>interface ReadResourceResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  ttlMs: number;&#10;  cacheScope: "public" | "private";&#10;  contents: (TextResourceContents | BlobResourceContents)[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器返回的结果为资源/ 读取请求。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a resources/read request.</p></details>

示例：文件资源内容

<details class="mcp-en"><summary>英文对照</summary><p>Example: File resource contents</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "contents": [&#10;    {&#10;      "uri": "file:///project/src/main.rs",&#10;      "mimeType": "text/x-rust",&#10;      "text": "fn main() {\n    println!(\"Hello world!\");\n}"&#10;    }&#10;  ],&#10;  "ttlMs": 60000,&#10;  "cacheScope": "private"&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

ttlMs: number

服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。

<details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details>

0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。

<details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details>

如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。

<details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details>

缓存范围："公" QQ"私"

<details class="mcp-en"><summary>英文对照</summary><p>cacheScope: "public" | "private"</p></details>

表示缓存响应的预期范围，类似于HTTP `Cache-Control: public` vs `Cache-Control: private` .

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP &#96;Cache-Control: public&#96; vs &#96;Cache-Control: private&#96;.</p></details>

`"public"` :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"public"&#96;: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details>

`"private"` :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"private"&#96;: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details>

内容：(电文资源 QQ BlobResourcents) \[\]

<details class="mcp-en"><summary>英文对照</summary><p>contents: (TextResourceContents | BlobResourceContents)[]</p></details>

## `resources/templates/list`

### `ListResourceTemplatesRequest`

*typescript*

<pre v-pre><code>interface ListResourceTemplatesRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  params: PaginatedRequestParams;&#10;  method: "resources/templates/list";&#10;}</code></pre>

客户端发送请求服务器拥有的资源模板列表。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of resource templates the server has.</p></details>

示例：列出资源模板请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: List resource templates request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "list-resource-templates-example",&#10;  "method": "resources/templates/list",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

params: PaginatedRequestParams

方法：“资源/电价/列表”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/templates/list"</p></details>

### `ListResourceTemplatesResultResponse`

*typescript*

<pre v-pre><code>interface ListResourceTemplatesResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: ListResourceTemplatesResult;&#10;}</code></pre>

服务器对资源/ 模板/ 列表请求的成功响应。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a resources/templates/list request.</p></details>

示例：列出资源模板结果响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: List resource templates result response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "list-resource-templates-example",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "resourceTemplates": [&#10;      {&#10;        "uriTemplate": "file:///{path}",&#10;        "name": "Project Files",&#10;        "title": "Project Files",&#10;        "description": "Access files in the project directory",&#10;        "mimeType": "application/octet-stream",&#10;        "icons": [&#10;          {&#10;            "src": "https://example.com/folder-icon.png",&#10;            "mimeType": "image/png",&#10;            "sizes": ["48x48"]&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "ttlMs": 3600000,&#10;    "cacheScope": "public"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

result: ListResourceTemplatesResult

### `ListResourceTemplatesResult`

*typescript*

<pre v-pre><code>interface ListResourceTemplatesResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  nextCursor?: string;&#10;  ttlMs: number;&#10;  cacheScope: "public" | "private";&#10;  resourceTemplates: ResourceTemplate[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器返回的结果用于资源/ 模板/ 列表请求。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a resources/templates/list request.</p></details>

示例：带有光标和 TTL 的资源模板列表

<details class="mcp-en"><summary>英文对照</summary><p>Example: Resource templates list with cursor and TTL</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "resourceTemplates": [&#10;    {&#10;      "uriTemplate": "file:///{path}",&#10;      "name": "Project Files",&#10;      "title": "📁 Project Files",&#10;      "description": "Access files in the project directory",&#10;      "mimeType": "application/octet-stream",&#10;      "icons": [&#10;        {&#10;          "src": "https://example.com/folder-icon.png",&#10;          "mimeType": "image/png",&#10;          "sizes": ["48x48"]&#10;        }&#10;      ]&#10;    }&#10;  ],&#10;  "nextCursor": "next-page-cursor",&#10;  "ttlMs": 3600000,&#10;  "cacheScope": "public"&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

nextCursor?: string

代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details>

ttlMs: number

服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。

<details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details>

0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。

<details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details>

如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。

<details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details>

缓存范围："公" QQ"私"

<details class="mcp-en"><summary>英文对照</summary><p>cacheScope: "public" | "private"</p></details>

表示缓存响应的预期范围，类似于HTTP `Cache-Control: public` vs `Cache-Control: private` .

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP &#96;Cache-Control: public&#96; vs &#96;Cache-Control: private&#96;.</p></details>

`"public"` :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"public"&#96;: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details>

`"private"` :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"private"&#96;: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details>

resourceTemplates: ResourceTemplate\[\]

### `ResourceTemplate`

*typescript*

<pre v-pre><code>interface ResourceTemplate {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  uriTemplate: string;&#10;  description?: string;&#10;  mimeType?: string;&#10;  annotations?: Annotations;&#10;  _meta?: MetaObject;&#10;}</code></pre>

服务器上可用的资源模板描述。

<details class="mcp-en"><summary>英文对照</summary><p>A template description for resources available on the server.</p></details>

示例：带有说明的文件资源模板

<details class="mcp-en"><summary>英文对照</summary><p>Example: File resource template with annotations</p></details>

*typescript*

<pre v-pre><code>{&#10;  "uriTemplate": "file:///project/docs/{name}.md",&#10;  "name": "project_docs",&#10;  "title": "Project Documentation",&#10;  "description": "Markdown documentation pages in the project directory",&#10;  "mimeType": "text/markdown",&#10;  "annotations": {&#10;    "audience": ["user", "assistant"],&#10;    "priority": 0.8&#10;  }&#10;} </code></pre>

icons?: Icon\[\]

可选的一组大小图标，客户端可以在用户界面中显示。

<details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details>

支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details>

`image/png` - PNG 图像(安全，普遍兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/png&#96; - PNG images (safe, universal compatibility)</p></details>

`image/jpeg` (和 `image/jpg` ) - JPEG 图像(安全，通用兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/jpeg&#96; (and &#96;image/jpg&#96;) - JPEG images (safe, universal compatibility)</p></details>

支持渲染图标的客户端 应该 也支持：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details>

`image/svg+xml` - SVG图像(可缩放但需要安全防范)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/svg+xml&#96; - SVG images (scalable but requires security precautions)</p></details>

`image/webp` - WebP 图像(现代，高效格式)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/webp&#96; - WebP images (modern, efficient format)</p></details>

name: string

用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn't present).</p></details>

title?: string

用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details>

如果不提供，则应当使用名称来显示(工具除外，工具 `annotations.title` 应优先于使用 `name` ，如果存在的话).

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where &#96;annotations.title&#96; should be given precedence over using &#96;name&#96;, if present).</p></details>

uriTemplate: string

一个URI模板(根据 RFC 6570 )，可用于构建资源URI.

<details class="mcp-en"><summary>英文对照</summary><p>A URI template (according to RFC 6570) that can be used to construct resource URIs.</p></details>

description?: string

描述此模板的用途。

<details class="mcp-en"><summary>英文对照</summary><p>A description of what this template is for.</p></details>

客户端可以利用这个方法来提高LLM对现有资源的理解。 可以认为是"物"对模型。

<details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.</p></details>

mimeType?: string

匹配此模板的所有资源的 MIME 类型。 只有在匹配此模板的所有资源都具有相同类型时，才应当包含此内容。

<details class="mcp-en"><summary>英文对照</summary><p>The MIME type for all resources that match this template. This should only be included if all resources matching this template have the same type.</p></details>

annotations?: Annotations

客户端的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details>

\_meta?: MetaObject

## `roots/list`

### `ListRootsRequest`

*typescript*

<pre v-pre><code>interface ListRootsRequest {&#10;  method: "roots/list";&#10;  params?: { _meta?: MetaObject };&#10;}</code></pre>

从服务器发送请求客户端提供根 URI 列表。 根允许服务器请求特定的目录或文件操作。 根的一个常见例子是提供一套服务器应运行的寄存器或目录。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the server to request a list of root URIs from the client. Roots allow servers to ask for specific directories or files to operate on. A common example for roots is providing a set of repositories or directories a server should operate on.</p></details>

通常当服务器需要了解文件系统结构或访问客户端有权限读取的特定位置时，会使用这个请求。

<details class="mcp-en"><summary>英文对照</summary><p>This request is typically used when the server needs to understand the file system structure or access specific locations that the client has permission to read from.</p></details>

示例：列出根请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: List roots request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "id": "list-roots-example",&#10;  "method": "roots/list"&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

方法：“ 根/ 列表 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "roots/list"</p></details>

参数：&\#123; μta ?: Meta Object&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: MetaObject &#125;</p></details>

### `ListRootsResult`

*typescript*

<pre v-pre><code>interface ListRootsResult {&#10;  roots: Root[];&#10;  _meta?: MetaObject;&#10;}</code></pre>

客户端返回的结果用于请求根/ 列表。 这个结果包含一个Root对象的数组，每个代表一个根目录或服务器可以操作的文件。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the client for a roots/list request. This result contains an array of Root objects, each representing a root directory or file that the server can operate on.</p></details>

示例：单一根目录

<details class="mcp-en"><summary>英文对照</summary><p>Example: Single root directory</p></details>

*typescript*

<pre v-pre><code>{&#10;  "roots": [&#10;    {&#10;      "uri": "file:///home/user/projects/myproject",&#10;      "name": "My Project"&#10;    }&#10;  ]&#10;} </code></pre>

示例：多个根目录

<details class="mcp-en"><summary>英文对照</summary><p>Example: Multiple root directories</p></details>

*typescript*

<pre v-pre><code>{&#10;  "roots": [&#10;    {&#10;      "uri": "file:///home/user/repos/frontend",&#10;      "name": "Frontend Repository"&#10;    },&#10;    {&#10;      "uri": "file:///home/user/repos/backend",&#10;      "name": "Backend Repository"&#10;    }&#10;  ]&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

roots: Root\[\]

\_meta?: MetaObject

### `Root`

*typescript*

<pre v-pre><code>interface Root {&#10;  uri: string;&#10;  name?: string;&#10;  _meta?: MetaObject;&#10;}</code></pre>

代表服务器可以操作的根目录或文件。

<details class="mcp-en"><summary>英文对照</summary><p>Represents a root directory or file that the server can operate on.</p></details>

示例：项目目录根

<details class="mcp-en"><summary>英文对照</summary><p>Example: Project directory root</p></details>

*typescript*

<pre v-pre><code>{&#10;  "uri": "file:///home/user/projects/myproject",&#10;  "name": "My Project"&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

uri: string

URI识别根。 这必须从 `file://` 开始，暂时。 在未来版本的协议中，这种限制可能会放宽，以允许其他URI计划。

<details class="mcp-en"><summary>英文对照</summary><p>The URI identifying the root. This must start with &#96;file://&#96; for now. This restriction may be relaxed in future versions of the protocol to allow other URI schemes.</p></details>

name?: string

根的可选名称。 这可用于为根提供人可读的标识符，这可能有助于显示目的或用于在应用程序其他部分引用根。

<details class="mcp-en"><summary>英文对照</summary><p>An optional name for the root. This can be used to provide a human-readable identifier for the root, which may be useful for display purposes or for referencing the root in other parts of the application.</p></details>

\_meta?: MetaObject

## `sampling/createMessage`

### `CreateMessageRequest`

*typescript*

<pre v-pre><code>interface CreateMessageRequest {&#10;  method: "sampling/createMessage";&#10;  params: CreateMessageRequestParams;&#10;}</code></pre>

服务器请求通过客户端对 LLM 进行样本。 客户对选择哪种模式有充分的酌处权。 客户在开始采样前还应当告知用户，以便他们检查请求(人环)，并决定是否批准请求。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the server to sample an LLM via the client. The client has full discretion over which model to select. The client should also inform the user before beginning sampling, to allow them to inspect the request (human in the loop) and decide whether to approve it.</p></details>

示例：抽样请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Sampling request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "method": "sampling/createMessage",&#10;  "params": {&#10;    "messages": [&#10;      {&#10;        "role": "user",&#10;        "content": {&#10;          "type": "text",&#10;          "text": "What is the capital of France?"&#10;        }&#10;      }&#10;    ],&#10;    "modelPreferences": {&#10;      "hints": [&#10;        {&#10;          "name": "claude-3-sonnet"&#10;        }&#10;      ],&#10;      "intelligencePriority": 0.8,&#10;      "speedPriority": 0.5&#10;    },&#10;    "systemPrompt": "You are a helpful assistant.",&#10;    "maxTokens": 100&#10;  }&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

方法：“ 采样/ 创建Message ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "sampling/createMessage"</p></details>

params: CreateMessageRequestParams

### `CreateMessageRequestParams`

*typescript*

<pre v-pre><code>interface CreateMessageRequestParams {&#10;  messages: SamplingMessage[];&#10;  modelPreferences?: ModelPreferences;&#10;  systemPrompt?: string;&#10;  includeContext?: "none" | "thisServer" | "allServers";&#10;  temperature?: number;&#10;  maxTokens: number;&#10;  stopSequences?: string[];&#10;  metadata?: JSONObject;&#10;  tools?: Tool[];&#10;  toolChoice?: ToolChoice;&#10;  _meta?: MetaObject;&#10;}</code></pre>

a `sampling/createMessage` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;sampling/createMessage&#96; request.</p></details>

示例：基本请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Basic request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "messages": [&#10;    {&#10;      "role": "user",&#10;      "content": {&#10;        "type": "text",&#10;        "text": "What is the capital of France?"&#10;      }&#10;    }&#10;  ],&#10;  "modelPreferences": {&#10;    "hints": [&#10;      {&#10;        "name": "claude-3-sonnet"&#10;      }&#10;    ],&#10;    "intelligencePriority": 0.8,&#10;    "speedPriority": 0.5&#10;  },&#10;  "systemPrompt": "You are a helpful assistant.",&#10;  "maxTokens": 100&#10;} </code></pre>

示例：与工具一起请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Request with tools</p></details>

*typescript*

<pre v-pre><code>{&#10;  "messages": [&#10;    {&#10;      "role": "user",&#10;      "content": {&#10;        "type": "text",&#10;        "text": "What's the weather like in Paris and London?"&#10;      }&#10;    }&#10;  ],&#10;  "tools": [&#10;    {&#10;      "name": "get_weather",&#10;      "description": "Get current weather for a city",&#10;      "inputSchema": {&#10;        "type": "object",&#10;        "properties": {&#10;          "city": {&#10;            "type": "string",&#10;            "description": "City name"&#10;          }&#10;        },&#10;        "required": ["city"]&#10;      }&#10;    }&#10;  ],&#10;  "toolChoice": {&#10;    "mode": "auto"&#10;  },&#10;  "maxTokens": 1000&#10;} </code></pre>

实例：有工具成果的后续请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Follow-up request with tool results</p></details>

*typescript*

<pre v-pre><code>{&#10;  "messages": [&#10;    {&#10;      "role": "user",&#10;      "content": {&#10;        "type": "text",&#10;        "text": "What's the weather like in Paris and London?"&#10;      }&#10;    },&#10;    {&#10;      "role": "assistant",&#10;      "content": [&#10;        {&#10;          "type": "tool_use",&#10;          "id": "call_abc123",&#10;          "name": "get_weather",&#10;          "input": { "city": "Paris" }&#10;        },&#10;        {&#10;          "type": "tool_use",&#10;          "id": "call_def456",&#10;          "name": "get_weather",&#10;          "input": { "city": "London" }&#10;        }&#10;      ]&#10;    },&#10;    {&#10;      "role": "user",&#10;      "content": [&#10;        {&#10;          "type": "tool_result",&#10;          "toolUseId": "call_abc123",&#10;          "content": [&#10;            {&#10;              "type": "text",&#10;              "text": "Weather in Paris: 18°C, partly cloudy"&#10;            }&#10;          ]&#10;        },&#10;        {&#10;          "type": "tool_result",&#10;          "toolUseId": "call_def456",&#10;          "content": [&#10;            {&#10;              "type": "text",&#10;              "text": "Weather in London: 15°C, rainy"&#10;            }&#10;          ]&#10;        }&#10;      ]&#10;    }&#10;  ],&#10;  "tools": [&#10;    {&#10;      "name": "get_weather",&#10;      "description": "Get current weather for a city",&#10;      "inputSchema": {&#10;        "type": "object",&#10;        "properties": {&#10;          "city": { "type": "string" }&#10;        },&#10;        "required": ["city"]&#10;      }&#10;    }&#10;  ],&#10;  "maxTokens": 1000&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

messages: SamplingMessage\[\]

modelPreferences?: ModelPreferences

服务器的首选选择模式。 客户端 可以 忽略了这些偏好。

<details class="mcp-en"><summary>英文对照</summary><p>The server's preferences for which model to select. The client MAY ignore these preferences.</p></details>

systemPrompt?: string

一种可选系统会提示服务器想要用于采样。 客户端 可以 修改或省略此提示。

<details class="mcp-en"><summary>英文对照</summary><p>An optional system prompt the server wants to use for sampling. The client MAY modify or omit this prompt.</p></details>

包括康特文?:"无" "这个服务员" "所有服务员"

<details class="mcp-en"><summary>英文对照</summary><p>includeContext?: "none" | "thisServer" | "allServers"</p></details>

请求包含一个或多个 MCP 服务器(包括调用器)的上下文，该上下文将附在提示上。 客户 可以 忽略了这一请求。

<details class="mcp-en"><summary>英文对照</summary><p>A request to include context from one or more MCP servers (including the caller), to be attached to the prompt. The client MAY ignore this request.</p></details>

默认是 `"none"` . 值 `"thisServer"` 和 `"allServers"` 被弃用 ( SEP - 2596):服务器 应该 省略此字段或使用 `"none"` , 应该 只有在客户端宣布客户端Capabilitys.sampling.context时才使用已弃用的值。

<details class="mcp-en"><summary>英文对照</summary><p>Default is &#96;"none"&#96;. The values &#96;"thisServer"&#96; and &#96;"allServers"&#96; are deprecated (SEP-2596): servers SHOULD omit this field or use &#96;"none"&#96;, and SHOULD only use the deprecated values if the client declares ClientCapabilities.sampling.context.</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

`"thisServer"` 和 `"allServers"` 自 2025-11-25 起已不建议使用（SEP-2596），最迟会随采样功能一同移除（SEP-2577）。 关闭此字段或使用 `"none"` .

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;"thisServer"&#96; and &#96;"allServers"&#96; values are deprecated as of protocol version 2025-11-25 (SEP-2596) and will be removed no later than the Sampling feature itself (SEP-2577). Omit this field or use &#96;"none"&#96;.</p></details>

temperature?: number

maxTokens: number

请求的样本代号最大数量(以防止离家完成).

<details class="mcp-en"><summary>英文对照</summary><p>The requested maximum number of tokens to sample (to prevent runaway completions).</p></details>

客户 可以 选择比要求的最高点少抽一些的符号。

<details class="mcp-en"><summary>英文对照</summary><p>The client MAY choose to sample fewer tokens than the requested maximum.</p></details>

停止顺序 ?: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>stopSequences?: string[]</p></details>

metadata?: JSONObject

可选元数据通过LLM提供者。 此元数据的格式是针对提供者的。

<details class="mcp-en"><summary>英文对照</summary><p>Optional metadata to pass through to the LLM provider. The format of this metadata is provider-specific.</p></details>

tools?: Tool\[\]

模型在生成时可能使用的工具。 服务器 不得 提供此字段，除非客户端声明客户端Capabilitys.sampling.tools.

<details class="mcp-en"><summary>英文对照</summary><p>Tools that the model may use during generation. Servers MUST NOT provide this field unless the client declares ClientCapabilities.sampling.tools.</p></details>

toolChoice?: ToolChoice

控制模型如何使用工具。 服务器 不得 提供此字段，除非客户端声明客户端Capabilitys.sampling.tools. 默认是 `{ mode: "auto" }` .

<details class="mcp-en"><summary>英文对照</summary><p>Controls how the model uses tools. Servers MUST NOT provide this field unless the client declares ClientCapabilities.sampling.tools. Default is &#96;&#123; mode: "auto" &#125;&#96;.</p></details>

\_meta?: MetaObject

### `CreateMessageResult`

*typescript*

<pre v-pre><code>interface CreateMessageResult {&#10;  model: string;&#10;  stopReason?: string;&#10;  role: Role;&#10;  content: SamplingMessageContentBlock | SamplingMessageContentBlock[];&#10;  _meta?: MetaObject;&#10;}</code></pre>

客户端返回的样本/创建Message请求结果。 客户端在返回被抽查的信息之前应当告知用户，让他们检查响应(在循环中的人)，并决定是否允许服务器看到。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the client for a sampling/createMessage request. The client should inform the user before returning the sampled message, to allow them to inspect the response (human in the loop) and decide whether to allow the server to see it.</p></details>

示例：文本响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: Text response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "role": "assistant",&#10;  "content": {&#10;    "type": "text",&#10;    "text": "The capital of France is Paris."&#10;  },&#10;  "model": "claude-3-sonnet-20240307",&#10;  "stopReason": "endTurn"&#10;} </code></pre>

示例：工具使用响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: Tool use response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "role": "assistant",&#10;  "content": [&#10;    {&#10;      "type": "tool_use",&#10;      "id": "call_abc123",&#10;      "name": "get_weather",&#10;      "input": {&#10;        "city": "Paris"&#10;      }&#10;    },&#10;    {&#10;      "type": "tool_use",&#10;      "id": "call_def456",&#10;      "name": "get_weather",&#10;      "input": {&#10;        "city": "London"&#10;      }&#10;    }&#10;  ],&#10;  "model": "claude-3-sonnet-20240307",&#10;  "stopReason": "toolUse"&#10;} </code></pre>

示例：工具使用后的最后答复

<details class="mcp-en"><summary>英文对照</summary><p>Example: Final response after tool use</p></details>

*typescript*

<pre v-pre><code>{&#10;  "role": "assistant",&#10;  "content": {&#10;    "type": "text",&#10;    "text": "Based on the current weather data:\n\n- **Paris**: 18°C and partly cloudy - quite pleasant!\n- **London**: 15°C and rainy - you'll want an umbrella.\n\nParis has slightly warmer and drier conditions today."&#10;  },&#10;  "model": "claude-3-sonnet-20240307",&#10;  "stopReason": "endTurn"&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

model: string

生成消息的模型名称。

<details class="mcp-en"><summary>英文对照</summary><p>The name of the model that generated the message.</p></details>

stopReason?: string

采样停止的原因，如果知道的话。

<details class="mcp-en"><summary>英文对照</summary><p>The reason why sampling stopped, if known.</p></details>

标准值：

<details class="mcp-en"><summary>英文对照</summary><p>Standard values:</p></details>

`"endTurn"` :助手轮到的自然结束。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"endTurn"&#96;: Natural end of the assistant's turn</p></details>

`"stopSequence"` :遇到停序

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"stopSequence"&#96;: A stop sequence was encountered</p></details>

`"maxTokens"` : 达到了最大符号限制

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"maxTokens"&#96;: Maximum token limit was reached</p></details>

`"toolUse"` :模型想要使用一个或多个工具

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"toolUse"&#96;: The model wants to use one or more tools</p></details>

此字段是一个开放字符串，允许有特定提供者的停止原因。

<details class="mcp-en"><summary>英文对照</summary><p>This field is an open string to allow for provider-specific stop reasons.</p></details>

role: Role

内容：抽样Message ContentBlock 抽样Message ContentBlock\[\]

<details class="mcp-en"><summary>英文对照</summary><p>content: SamplingMessageContentBlock | SamplingMessageContentBlock[]</p></details>

\_meta?: MetaObject

### `ModelHint`

*typescript*

<pre v-pre><code>interface ModelHint {&#10;  name?: string;&#10;}</code></pre>

用于模型选择的提示。

<details class="mcp-en"><summary>英文对照</summary><p>Hints to use for model selection.</p></details>

这里未声明的密钥目前被 spec 忽略，由客户端解释。

<details class="mcp-en"><summary>英文对照</summary><p>Keys not declared here are currently left unspecified by the spec and are up to the client to interpret.</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

name?: string

模型名称的提示。

<details class="mcp-en"><summary>英文对照</summary><p>A hint for a model name.</p></details>

客户 应该 将此作为模型名称的子串;例如：

<details class="mcp-en"><summary>英文对照</summary><p>The client SHOULD treat this as a substring of a model name; for example:</p></details>

`claude-3-5-sonnet` 应匹配 `claude-3-5-sonnet-20241022`

<details class="mcp-en"><summary>英文对照</summary><p>&#96;claude-3-5-sonnet&#96; should match &#96;claude-3-5-sonnet-20241022&#96;</p></details>

`sonnet` 应匹配 `claude-3-5-sonnet-20241022` , `claude-3-sonnet-20240229` 等。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;sonnet&#96; should match &#96;claude-3-5-sonnet-20241022&#96;, &#96;claude-3-sonnet-20240229&#96;, etc.</p></details>

`claude` 应该与任何Claude模型相匹配

<details class="mcp-en"><summary>英文对照</summary><p>&#96;claude&#96; should match any Claude model</p></details>

客户端 可以 还将字符串映射到不同的提供者的模型名称或不同的模型家族，只要它填补了类似的优势;例如：

<details class="mcp-en"><summary>英文对照</summary><p>The client MAY also map the string to a different provider's model name or a different model family, as long as it fills a similar niche; for example:</p></details>

`gemini-1.5-flash` 可以匹配 `claude-3-haiku-20240307`

<details class="mcp-en"><summary>英文对照</summary><p>&#96;gemini-1.5-flash&#96; could match &#96;claude-3-haiku-20240307&#96;</p></details>

### `ModelPreferences`

*typescript*

<pre v-pre><code>interface ModelPreferences {&#10;  hints?: ModelHint[];&#10;  costPriority?: number;&#10;  speedPriority?: number;&#10;  intelligencePriority?: number;&#10;}</code></pre>

服务器对模型选择的偏好，在采样时向客户端请求。

<details class="mcp-en"><summary>英文对照</summary><p>The server's preferences for model selection, requested of the client during sampling.</p></details>

因为LLM可以沿着多个维度来变化，所以选择"最佳"模式很少是直截了当的。 不同模式在不同领域表现突出，有些模式速度快，但能力差，另一些模式能力强，但费用高，等等。 这个接口使服务器能够表达其在多个维度上的轻重缓急，帮助客户端为它们的使用量做出适当的选择。

<details class="mcp-en"><summary>英文对照</summary><p>Because LLMs can vary along multiple dimensions, choosing the "best" model is rarely straightforward. Different models excel in different areas—some are faster but less capable, others are more capable but more expensive, and so on. This interface allows servers to express their priorities across multiple dimensions to help clients make an appropriate selection for their use case.</p></details>

这些偏好总是建议性的。 客户 可以 忽略了他们。 客户还须决定如何解释这些优惠，以及如何在优惠与其他考虑之间取得平衡。

<details class="mcp-en"><summary>英文对照</summary><p>These preferences are always advisory. The client MAY ignore them. It is also up to the client to decide how to interpret these preferences and how to balance them against other considerations.</p></details>

示例：带有提示和优先级

<details class="mcp-en"><summary>英文对照</summary><p>Example: With hints and priorities</p></details>

*typescript*

<pre v-pre><code>{&#10;  "hints": [&#10;    { "name": "claude-3-sonnet" },&#10;    { "name": "claude" }&#10;  ],&#10;  "costPriority": 0.3,&#10;  "speedPriority": 0.8,&#10;  "intelligencePriority": 0.5&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

hints?: ModelHint\[\]

用于模型选择的可选提示。

<details class="mcp-en"><summary>英文对照</summary><p>Optional hints to use for model selection.</p></details>

如果指定了多个提示，客户端 必须 会按顺序评价(如第一次匹配被取).

<details class="mcp-en"><summary>英文对照</summary><p>If multiple hints are specified, the client MUST evaluate them in order (such that the first match is taken).</p></details>

客户端 应该 将这些提示放在数字优先级之上，但 可以 仍然使用优先级从模棱两可的匹配中选择。

<details class="mcp-en"><summary>英文对照</summary><p>The client SHOULD prioritize these hints over the numeric priorities, but MAY still use the priorities to select from ambiguous matches.</p></details>

costPriority?: number

选择模型时要花多少钱优先排序。 0的值表示成本并不重要，而1的值表示成本是最重要的因素。

<details class="mcp-en"><summary>英文对照</summary><p>How much to prioritize cost when selecting a model. A value of 0 means cost is not important, while a value of 1 means cost is the most important factor.</p></details>

speedPriority?: number

在选择模型时，需要优先多少采样速度(纬度). 0的值表示速度并不重要，而1的值表示速度则是最重要的因素。

<details class="mcp-en"><summary>英文对照</summary><p>How much to prioritize sampling speed (latency) when selecting a model. A value of 0 means speed is not important, while a value of 1 means speed is the most important factor.</p></details>

intelligencePriority?: number

在选择模型时，需要多少优先情报和能力。 0值意味着智能不重要，而1值意味着智能是最重要的因素。

<details class="mcp-en"><summary>英文对照</summary><p>How much to prioritize intelligence and capabilities when selecting a model. A value of 0 means intelligence is not important, while a value of 1 means intelligence is the most important factor.</p></details>

### `SamplingMessage`

*typescript*

<pre v-pre><code>interface SamplingMessage {&#10;  role: Role;&#10;  content: SamplingMessageContentBlock | SamplingMessageContentBlock[];&#10;  _meta?: MetaObject;&#10;}</code></pre>

描述向液态气压推进器发送或从该设备收到的电文。

<details class="mcp-en"><summary>英文对照</summary><p>Describes a message issued to or received from an LLM API.</p></details>

示例：单一内容块

<details class="mcp-en"><summary>英文对照</summary><p>Example: Single content block</p></details>

*typescript*

<pre v-pre><code>{&#10;  "role": "user",&#10;  "content": {&#10;    "type": "text",&#10;    "text": "What is the capital of France?"&#10;  }&#10;} </code></pre>

示例：多个内容块

<details class="mcp-en"><summary>英文对照</summary><p>Example: Multiple content blocks</p></details>

*typescript*

<pre v-pre><code>{&#10;  "role": "user",&#10;  "content": [&#10;    {&#10;      "type": "tool_result",&#10;      "toolUseId": "call_123",&#10;      "content": [{ "type": "text", "text": "Result 1" }]&#10;    },&#10;    {&#10;      "type": "tool_result",&#10;      "toolUseId": "call_456",&#10;      "content": [{ "type": "text", "text": "Result 2" }]&#10;    }&#10;  ]&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

role: Role

内容：抽样Message ContentBlock 抽样Message ContentBlock\[\]

<details class="mcp-en"><summary>英文对照</summary><p>content: SamplingMessageContentBlock | SamplingMessageContentBlock[]</p></details>

\_meta?: MetaObject

### `SamplingMessageContentBlock`

*typescript*

<pre v-pre><code>SamplingMessageContentBlock:&#10;  | TextContent&#10;  | ImageContent&#10;  | AudioContent&#10;  | ToolUseContent&#10;  | ToolResultContent</code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

### `ToolChoice`

*typescript*

<pre v-pre><code>interface ToolChoice {&#10;  mode?: "none" | "required" | "auto";&#10;}</code></pre>

用于采样请求的控制工具选择行为。

<details class="mcp-en"><summary>英文对照</summary><p>Controls tool selection behavior for sampling requests.</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

模式?:“无” +“需要” +“自动”

<details class="mcp-en"><summary>英文对照</summary><p>mode?: "none" | "required" | "auto"</p></details>

控制工具使用模型的能力：

<details class="mcp-en"><summary>英文对照</summary><p>Controls the tool use ability of the model:</p></details>

`"auto"` :模型决定是否使用工具(默认)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"auto"&#96;: Model decides whether to use tools (default)</p></details>

`"required"` :模型 必须 在完成前至少使用一个工具

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"required"&#96;: Model MUST use at least one tool before completing</p></details>

`"none"` :型号 不得 使用任何工具

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"none"&#96;: Model MUST NOT use any tools</p></details>

### `ToolResultContent`

*typescript*

<pre v-pre><code>interface ToolResultContent {&#10;  type: "tool_result";&#10;  toolUseId: string;&#10;  content: ContentBlock[];&#10;  structuredContent?: unknown;&#10;  isError?: boolean;&#10;  _meta?: MetaObject;&#10;}</code></pre>

工具使用的结果，由用户提供回助手。

<details class="mcp-en"><summary>英文对照</summary><p>The result of a tool use, provided by the user back to the assistant.</p></details>

示例： `get_weather` 工具结果

<details class="mcp-en"><summary>英文对照</summary><p>Example: &#96;get_weather&#96; tool result</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "tool_result",&#10;  "toolUseId": "call_abc123",&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "Weather in Paris: 18°C, partly cloudy"&#10;    }&#10;  ]&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

类型：“ 工具\_结果 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "tool_result"</p></details>

toolUseId: string

工具的ID使用此结果对应。

<details class="mcp-en"><summary>英文对照</summary><p>The ID of the tool use this result corresponds to.</p></details>

这 必须 匹配了之前工具使用关联的ID.

<details class="mcp-en"><summary>英文对照</summary><p>This MUST match the ID from a previous ToolUseContent.</p></details>

content: ContentBlock\[\]

工具使用的无结构结果内容。

<details class="mcp-en"><summary>英文对照</summary><p>The unstructured result content of the tool use.</p></details>

这与CallToolResult.content格式相同，可以包括文本，图像，音频，资源链接，以及嵌入式资源。

<details class="mcp-en"><summary>英文对照</summary><p>This has the same format as CallToolResult.content and can include text, images, audio, resource links, and embedded resources.</p></details>

结构

<details class="mcp-en"><summary>英文对照</summary><p>structuredContent?: unknown</p></details>

结构化结果可选值。

<details class="mcp-en"><summary>英文对照</summary><p>An optional structured result value.</p></details>

这可以是任意的JSON值(对象，阵列，字符串，数字，布尔值，或无效). 如果工具定义了一个工具。outputSchema，则此 应该 符合该计划。

<details class="mcp-en"><summary>英文对照</summary><p>This can be any JSON value (object, array, string, number, boolean, or null). If the tool defined an Tool.outputSchema, this SHOULD conform to that schema.</p></details>

isError?: boolean

工具使用是否导致错误。

<details class="mcp-en"><summary>英文对照</summary><p>Whether the tool use resulted in an error.</p></details>

如果为真，则内容通常会描述所发生的错误。 默认：假

<details class="mcp-en"><summary>英文对照</summary><p>If true, the content typically describes the error that occurred. Default: false</p></details>

\_meta?: MetaObject

关于工具结果的可选元数据。 客户端 应该 在将工具结果写入后续的采样请求时保留此字段，以允许缓存优化。

<details class="mcp-en"><summary>英文对照</summary><p>Optional metadata about the tool result. Clients SHOULD preserve this field when including tool results in subsequent sampling requests to enable caching optimizations.</p></details>

### `ToolUseContent`

*typescript*

<pre v-pre><code>interface ToolUseContent {&#10;  type: "tool_use";&#10;  id: string;&#10;  name: string;&#10;  input: { [key: string]: unknown };&#10;  _meta?: MetaObject;&#10;}</code></pre>

助理请求调用工具。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the assistant to call a tool.</p></details>

示例： `get_weather` 工具使用

<details class="mcp-en"><summary>英文对照</summary><p>Example: &#96;get_weather&#96; tool use</p></details>

*typescript*

<pre v-pre><code>{&#10;  "type": "tool_use",&#10;  "id": "call_abc123",&#10;  "name": "get_weather",&#10;  "input": {&#10;    "city": "Paris"&#10;  }&#10;} </code></pre>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

类型：“ 工具\_ 使用”

<details class="mcp-en"><summary>英文对照</summary><p>type: "tool_use"</p></details>

id: string

此工具使用的唯一标识符。

<details class="mcp-en"><summary>英文对照</summary><p>A unique identifier for this tool use.</p></details>

这个ID用来匹配工具结果和它们相应的工具用途。

<details class="mcp-en"><summary>英文对照</summary><p>This ID is used to match tool results to their corresponding tool uses.</p></details>

name: string

调用工具的名称。

<details class="mcp-en"><summary>英文对照</summary><p>The name of the tool to call.</p></details>

输入：&\#123;\[关键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>input: &#123; [key: string]: unknown &#125;</p></details>

传递到工具的参数，符合工具的输入方案。

<details class="mcp-en"><summary>英文对照</summary><p>The arguments to pass to the tool, conforming to the tool's input schema.</p></details>

\_meta?: MetaObject

关于工具使用的可选元数据。 客户端 应该 在后续的采样请求中包含工具使用以允许缓存优化时，保留此字段。

<details class="mcp-en"><summary>英文对照</summary><p>Optional metadata about the tool use. Clients SHOULD preserve this field when including tool uses in subsequent sampling requests to enable caching optimizations.</p></details>

## `server/discover`

### `DiscoverRequest`

*typescript*

<pre v-pre><code>interface DiscoverRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "server/discover";&#10;  params: RequestParams;&#10;}</code></pre>

客户端请求服务器为其支持的协议版本，能力，以及其他元数据做广告。 服务器 必须 执行 `server/discover` . 可以 客户端称它，但不要求它——版本谈判也可以通过每请求进行内在化 `_meta` .

<details class="mcp-en"><summary>英文对照</summary><p>A request from the client asking the server to advertise its supported protocol versions, capabilities, and other metadata. Servers MUST implement &#96;server/discover&#96;. Clients MAY call it but are not required to — version negotiation can also happen inline via per-request &#96;_meta&#96;.</p></details>

示例：发现请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Discover request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "discover-1",&#10;  "method": "server/discover",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“服务器/发现”

<details class="mcp-en"><summary>英文对照</summary><p>method: "server/discover"</p></details>

params: RequestParams

### `DiscoverResultResponse`

*typescript*

<pre v-pre><code>interface DiscoverResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: DiscoverResult;&#10;}</code></pre>

服务器对服务器/发现请求的成功响应。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a server/discover request.</p></details>

示例：发现结果响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: Discover result response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "discover-1",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "supportedVersions": ["2026-07-28"],&#10;    "capabilities": {&#10;      "tools": {},&#10;      "resources": {}&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/serverInfo": {&#10;        "name": "ExampleServer",&#10;        "version": "1.0.0"&#10;      }&#10;    },&#10;    "ttlMs": 3600000,&#10;    "cacheScope": "public"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

result: DiscoverResult

### `DiscoverResult`

*typescript*

<pre v-pre><code>interface DiscoverResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  supportedVersions: string[];&#10;  capabilities: ServerCapabilities;&#10;  instructions?: string;&#10;  ttlMs: number;&#10;  cacheScope: "public" | "private";&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器返回的结果用于服务器/发现请求。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a server/discover request.</p></details>

示例：服务器能力发现

<details class="mcp-en"><summary>英文对照</summary><p>Example: Server capabilities discovery</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "supportedVersions": ["2026-07-28"],&#10;  "capabilities": {&#10;    "tools": {},&#10;    "resources": {}&#10;  },&#10;  "_meta": {&#10;    "io.modelcontextprotocol/serverInfo": {&#10;      "name": "ExampleServer",&#10;      "version": "1.0.0"&#10;    }&#10;  },&#10;  "instructions": "This server provides weather and resource utilities. Prefer `get_weather` for forecast lookups.",&#10;  "ttlMs": 3600000,&#10;  "cacheScope": "public"&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

支持的版本：字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>supportedVersions: string[]</p></details>

MCP 协议版本此服务器支持。 客户端应当从此列表中选择一个版本，用于后续请求。

<details class="mcp-en"><summary>英文对照</summary><p>MCP Protocol Versions this server supports. The client should choose a version from this list for use in subsequent requests.</p></details>

capabilities: ServerCapabilities

服务器的能力。

<details class="mcp-en"><summary>英文对照</summary><p>The capabilities of the server.</p></details>

instructions?: string

自然语言指南描述服务器及其特征。

<details class="mcp-en"><summary>英文对照</summary><p>Natural-language guidance describing the server and its features.</p></details>

客户端可以利用这个方法来提高LLM对可用工具的理解(例如，通过将其纳入一个系统即时). 它应侧重于有助于模型有效利用服务器的信息，不应重复工具描述中已经提供的信息。

<details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve an LLM's understanding of available tools (e.g., by including it in a system prompt). It should focus on information that helps the model use the server effectively and should not duplicate information already in tool descriptions.</p></details>

ttlMs: number

服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。

<details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details>

0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。

<details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details>

如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。

<details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details>

缓存范围："公" QQ"私"

<details class="mcp-en"><summary>英文对照</summary><p>cacheScope: "public" | "private"</p></details>

表示缓存响应的预期范围，类似于HTTP `Cache-Control: public` vs `Cache-Control: private` .

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP &#96;Cache-Control: public&#96; vs &#96;Cache-Control: private&#96;.</p></details>

`"public"` :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"public"&#96;: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details>

`"private"` :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"private"&#96;: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details>

### `ClientCapabilities`

*typescript*

<pre v-pre><code>interface ClientCapabilities {&#10;  experimental?: { [key: string]: JSONObject };&#10;  roots?: {};&#10;  sampling?: { context?: JSONObject; tools?: JSONObject };&#10;  elicitation?: { form?: JSONObject; url?: JSONObject };&#10;  extensions?: { [key: string]: JSONObject };&#10;}</code></pre>

客户端可能支持的能力。 已知的能力在此定义，在此计划中，但这不是一个封闭的集：任何客户端都可以定义自己的，额外的能力。

<details class="mcp-en"><summary>英文对照</summary><p>Capabilities a client may support. Known capabilities are defined here, in this schema, but this is not a closed set: any client can define its own, additional capabilities.</p></details>

实验性?

<details class="mcp-en"><summary>英文对照</summary><p>experimental?: &#123; [key: string]: JSONObject &#125;</p></details>

客户端支持的实验性，非标准能力。

<details class="mcp-en"><summary>英文对照</summary><p>Experimental, non-standard capabilities that the client supports.</p></details>

根 ? ( )

<details class="mcp-en"><summary>英文对照</summary><p>roots?: &#123;&#125;</p></details>

如果客户端支持列出根，请到场。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports listing roots.</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

示例：根-最低限度基线支持

<details class="mcp-en"><summary>英文对照</summary><p>Example: Roots — minimum baseline support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "roots": {}&#10;} </code></pre>

样本：&\#123;上下文 ?: JSON 对象 ; 工具 ?: JSON 对象 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>sampling?: &#123; context?: JSONObject; tools?: JSONObject &#125;</p></details>

如果客户端支持从 LLM 中采样，请到场。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports sampling from an LLM.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 上下文?: JSON Object

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;context?: JSONObject</p></details>

客户端是否通过 `includeContext` 参数支持上下文包含。 如果没有声明，服务器 应该 只使用 `includeContext: "none"` (或省略).

<details class="mcp-en"><summary>英文对照</summary><p>Whether the client supports context inclusion via &#96;includeContext&#96; parameter. If not declared, servers SHOULD only use &#96;includeContext: "none"&#96; (or omit it).</p></details>

`Optional` 工具?: JSON Object

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;tools?: JSONObject</p></details>

客户端是否通过 `tools` 和 `toolChoice` 参数支持工具使用。

<details class="mcp-en"><summary>英文对照</summary><p>Whether the client supports tool use via &#96;tools&#96; and &#96;toolChoice&#96; parameters.</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

实例：抽样——最低限度基准支持

<details class="mcp-en"><summary>英文对照</summary><p>Example: Sampling — minimum baseline support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "sampling": {}&#10;} </code></pre>

示例：抽样——工具使用支持

<details class="mcp-en"><summary>英文对照</summary><p>Example: Sampling — tool use support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "sampling": {&#10;    "tools": {}&#10;  }&#10;} </code></pre>

实例：抽样——上下文包容支持(已作贬损)

<details class="mcp-en"><summary>英文对照</summary><p>Example: Sampling — context inclusion support (deprecated)</p></details>

*typescript*

<pre v-pre><code>{&#10;  "sampling": {&#10;    "context": {}&#10;  }&#10;} </code></pre>

诱导? &\#123;形式?: JSON对象;url?: JSON对象?

<details class="mcp-en"><summary>英文对照</summary><p>elicitation?: &#123; form?: JSONObject; url?: JSONObject &#125;</p></details>

如果客户端支持从服务器中引出，请到场。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports elicitation from the server.</p></details>

示例：Eligaration— 窗体和 URL 模式支持

<details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation — form and URL mode support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "elicitation": {&#10;    "form": {},&#10;    "url": {}&#10;  }&#10;} </code></pre>

示例：以词——仅形式模式(含)

<details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation — form mode only (implicit)</p></details>

*typescript*

<pre v-pre><code>{&#10;  "elicitation": {}&#10;} </code></pre>

扩展名：&\#123;&\#123;&\#123;&\#123;&\#123;&\#125; \[关键：字符串\]: JSON Object&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>extensions?: &#123; [key: string]: JSONObject &#125;</p></details>

可选 MCP 客户端支持的扩展。 键是扩展标识符(例如"io.modelcontextprotocol/oauth-client-credititis")，值是每扩展设置对象。 空对象表示没有设置的支持。

<details class="mcp-en"><summary>英文对照</summary><p>Optional MCP extensions that the client supports. Keys are extension identifiers (e.g., "io.modelcontextprotocol/oauth-client-credentials"), and values are per-extension settings objects. An empty object indicates support with no settings.</p></details>

键 必须 遵循 `_meta` 键命名规则，并带有强制前缀。

<details class="mcp-en"><summary>英文对照</summary><p>Keys MUST follow the &#96;_meta&#96; key naming rules, with a mandatory prefix.</p></details>

示例：扩展—— MCP Apps (UI)扩展，并有MIME类型支持

<details class="mcp-en"><summary>英文对照</summary><p>Example: Extensions — MCP Apps (UI) extension with MIME type support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "extensions": {&#10;    "io.modelcontextprotocol/ui": {&#10;      "mimeTypes": ["text/html;profile=mcp-app"]&#10;    }&#10;  }&#10;} </code></pre>

### `Implementation`

*typescript*

<pre v-pre><code>interface Implementation {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  version: string;&#10;  description?: string;&#10;  websiteUrl?: string;&#10;}</code></pre>

描述 MCP 的执行情况。

<details class="mcp-en"><summary>英文对照</summary><p>Describes the MCP implementation.</p></details>

示例：带有图标的服务器执行

<details class="mcp-en"><summary>英文对照</summary><p>Example: Server implementation with icon</p></details>

*typescript*

<pre v-pre><code>{&#10;  "name": "weather-server",&#10;  "title": "Weather Server",&#10;  "version": "1.0.0",&#10;  "description": "Provides weather forecasts and alerts",&#10;  "websiteUrl": "https://example.com/weather",&#10;  "icons": [&#10;    {&#10;      "src": "https://example.com/weather-icon.png",&#10;      "mimeType": "image/png",&#10;      "sizes": ["48x48"]&#10;    }&#10;  ]&#10;} </code></pre>

icons?: Icon\[\]

可选的一组大小图标，客户端可以在用户界面中显示。

<details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details>

支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details>

`image/png` - PNG 图像(安全，普遍兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/png&#96; - PNG images (safe, universal compatibility)</p></details>

`image/jpeg` (和 `image/jpg` ) - JPEG 图像(安全，通用兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/jpeg&#96; (and &#96;image/jpg&#96;) - JPEG images (safe, universal compatibility)</p></details>

支持渲染图标的客户端 应该 也支持：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details>

`image/svg+xml` - SVG图像(可缩放但需要安全防范)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/svg+xml&#96; - SVG images (scalable but requires security precautions)</p></details>

`image/webp` - WebP 图像(现代，高效格式)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/webp&#96; - WebP images (modern, efficient format)</p></details>

name: string

用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn't present).</p></details>

title?: string

用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details>

如果不提供，则应当使用名称来显示(工具除外，工具 `annotations.title` 应优先于使用 `name` ，如果存在的话).

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where &#96;annotations.title&#96; should be given precedence over using &#96;name&#96;, if present).</p></details>

version: string

执行的版本。

<details class="mcp-en"><summary>英文对照</summary><p>The version of this implementation.</p></details>

description?: string

对这一实施的作用的可选的可人读描述。

<details class="mcp-en"><summary>英文对照</summary><p>An optional human-readable description of what this implementation does.</p></details>

这可以被客户端或服务器用来提供其目的和能力的背景。 例如，服务器可以描述其所提供的资源或工具的种类，而客户端可以描述其预期用途的大小写。

<details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients or servers to provide context about their purpose and capabilities. For example, a server might describe the types of resources or tools it provides, while a client might describe its intended use case.</p></details>

websiteUrl?: string

执行此程序的可选网站URL.

<details class="mcp-en"><summary>英文对照</summary><p>An optional URL of the website for this implementation.</p></details>

### `ServerCapabilities`

*typescript*

<pre v-pre><code>interface ServerCapabilities {&#10;  experimental?: { [key: string]: JSONObject };&#10;  logging?: JSONObject;&#10;  completions?: JSONObject;&#10;  prompts?: { listChanged?: boolean };&#10;  resources?: { subscribe?: boolean; listChanged?: boolean };&#10;  tools?: { listChanged?: boolean };&#10;  extensions?: { [key: string]: JSONObject };&#10;}</code></pre>

服务器可能支持的能力。 已知的能力在此定义，在此计划中，但这不是一个封闭的集合：任何服务器都可以定义自己的，额外的能力。

<details class="mcp-en"><summary>英文对照</summary><p>Capabilities that a server may support. Known capabilities are defined here, in this schema, but this is not a closed set: any server can define its own, additional capabilities.</p></details>

实验性?

<details class="mcp-en"><summary>英文对照</summary><p>experimental?: &#123; [key: string]: JSONObject &#125;</p></details>

服务器支持的实验性，非标准能力。

<details class="mcp-en"><summary>英文对照</summary><p>Experimental, non-standard capabilities that the server supports.</p></details>

logging?: JSONObject

如果服务器支持向客户端发送日志消息，请显示。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the server supports sending log messages to the client.</p></details>

已弃用

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details>

已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details>

示例：记录——最低限度基准支持

<details class="mcp-en"><summary>英文对照</summary><p>Example: Logging — minimum baseline support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "logging": {}&#10;} </code></pre>

completions?: JSONObject

如果服务器支持参数自动补全建议，则显示。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the server supports argument autocompletion suggestions.</p></details>

示例：完成情况——最低限度基线支助

<details class="mcp-en"><summary>英文对照</summary><p>Example: Completions — minimum baseline support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "completions": {}&#10;} </code></pre>

提示：&\#123; 列表已更改 ?: boolean&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>prompts?: &#123; listChanged?: boolean &#125;</p></details>

如果服务器提供了任何快速模板，请到。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the server offers any prompt templates.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 列表更改?:布尔

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;listChanged?: boolean</p></details>

此服务器是否支持对快速列表的更改通知。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports notifications for changes to the prompt list.</p></details>

示例：提示——最低限度基准支持

<details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts — minimum baseline support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "prompts": {}&#10;} </code></pre>

示例：提示——列表更改通知

<details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts — list changed notifications</p></details>

*typescript*

<pre v-pre><code>{&#10;  "prompts": {&#10;    "listChanged": true&#10;  }&#10;} </code></pre>

资源：&\#123;订阅?: 布尔; 列表已更改：布尔&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>resources?: &#123; subscribe?: boolean; listChanged?: boolean &#125;</p></details>

如果服务器提供读取资源，请到。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the server offers any resources to read.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 订阅 ?: 布尔

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;subscribe?: boolean</p></details>

此服务器是否支持订阅资源更新。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports subscribing to resource updates.</p></details>

`Optional` 列表更改?:布尔

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;listChanged?: boolean</p></details>

服务器是否支持更改资源列表或资源模板列表的通知。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports notifications for changes to the resource list or the resource template list.</p></details>

实例：资源-最低限度基线支助

<details class="mcp-en"><summary>英文对照</summary><p>Example: Resources — minimum baseline support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resources": {}&#10;} </code></pre>

示例：资源——订阅个人资源更新(仅)

<details class="mcp-en"><summary>英文对照</summary><p>Example: Resources — subscription to individual resource updates (only)</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resources": {&#10;    "subscribe": true&#10;  }&#10;} </code></pre>

示例：资源——列表更改通知(仅)

<details class="mcp-en"><summary>英文对照</summary><p>Example: Resources — list changed notifications (only)</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resources": {&#10;    "listChanged": true&#10;  }&#10;} </code></pre>

示例：资源——所有通知

<details class="mcp-en"><summary>英文对照</summary><p>Example: Resources — all notifications</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resources": {&#10;    "subscribe": true,&#10;    "listChanged": true&#10;  }&#10;} </code></pre>

工具 ?: &\#123; 列表已更改 ?: boolean&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>tools?: &#123; listChanged?: boolean &#125;</p></details>

如果服务器提供了任何可调用的工具，请到。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the server offers any tools to call.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 列表更改?:布尔

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;listChanged?: boolean</p></details>

此服务器是否支持更改工具列表的通知。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports notifications for changes to the tool list.</p></details>

示例：工具——最低限度基准支持

<details class="mcp-en"><summary>英文对照</summary><p>Example: Tools — minimum baseline support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "tools": {}&#10;} </code></pre>

示例：工具——列表更改的通知

<details class="mcp-en"><summary>英文对照</summary><p>Example: Tools — list changed notifications</p></details>

*typescript*

<pre v-pre><code>{&#10;  "tools": {&#10;    "listChanged": true&#10;  }&#10;} </code></pre>

扩展名：&\#123;&\#123;&\#123;&\#123;&\#123;&\#125; \[关键：字符串\]: JSON Object&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>extensions?: &#123; [key: string]: JSONObject &#125;</p></details>

可选 MCP 服务器支持的扩展。 键是扩展标识符(例如"io.modelcontextprotocol/ tasks")，值是每个扩展设置对象。 空对象表示没有设置的支持。

<details class="mcp-en"><summary>英文对照</summary><p>Optional MCP extensions that the server supports. Keys are extension identifiers (e.g., "io.modelcontextprotocol/tasks"), and values are per-extension settings objects. An empty object indicates support with no settings.</p></details>

键 必须 遵循 `_meta` 键命名规则，并带有强制前缀。

<details class="mcp-en"><summary>英文对照</summary><p>Keys MUST follow the &#96;_meta&#96; key naming rules, with a mandatory prefix.</p></details>

示例：扩展名— 任务扩展支持

<details class="mcp-en"><summary>英文对照</summary><p>Example: Extensions — Tasks extension support</p></details>

*typescript*

<pre v-pre><code>{&#10;  "extensions": {&#10;    "io.modelcontextprotocol/tasks": {}&#10;  }&#10;} </code></pre>

## `subscriptions/listen`

### `SubscriptionsListenRequest`

*typescript*

<pre v-pre><code>interface SubscriptionsListenRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "subscriptions/listen";&#10;  params: SubscriptionsListenRequestParams;&#10;}</code></pre>

客户端发送到一个长寿的频道，用于接收特定请求上下文以外的通知。 替换之前的 HTTP 获取端点，并确保 HTTP 和 STIO 之间的行为一致。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to open a long-lived channel for receiving notifications outside the context of a specific request. Replaces the previous HTTP GET endpoint and ensures consistent behavior between HTTP and STDIO.</p></details>

示例：工具和资源列表更改的监听

<details class="mcp-en"><summary>英文对照</summary><p>Example: Listen for tools and resource list changes</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "listen-1",&#10;  "method": "subscriptions/listen",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    },&#10;    "notifications": {&#10;      "toolsListChanged": true,&#10;      "resourceSubscriptions": ["file:///project/config.json"]&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“订阅/收听”

<details class="mcp-en"><summary>英文对照</summary><p>method: "subscriptions/listen"</p></details>

params: SubscriptionsListenRequestParams

### `SubscriptionsListenRequestParams`

*typescript*

<pre v-pre><code>interface SubscriptionsListenRequestParams {&#10;  _meta: RequestMetaObject;&#10;  notifications: SubscriptionFilter;&#10;}</code></pre>

订阅/收听请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a subscriptions/listen request.</p></details>

\_meta: RequestMetaObject

notifications: SubscriptionFilter

客户端选择在此流中选择的通知。 服务器 不得 发送客户端未明确要求的通知类型。

<details class="mcp-en"><summary>英文对照</summary><p>The notifications the client opts in to on this stream. The server MUST NOT send notification types the client has not explicitly requested.</p></details>

### `SubscriptionsListenResultResponse`

*typescript*

<pre v-pre><code>interface SubscriptionsListenResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: SubscriptionsListenResult;&#10;}</code></pre>

服务器对订阅/收听请求的成功响应，当服务器将订阅慷慨地撕裂时发送。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a subscriptions/listen request, sent when the server tears the subscription down gracefully.</p></details>

示例：订阅关闭优雅的回应

<details class="mcp-en"><summary>英文对照</summary><p>Example: Subscription closed gracefully response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "listen-1",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": "listen-1"&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

result: SubscriptionsListenResult

### `SubscriptionsListenResult`

*typescript*

<pre v-pre><code>interface SubscriptionsListenResult {&#10;  resultType: string;&#10;  _meta: SubscriptionsListenResultMetaObject;&#10;  [key: string]: unknown;&#10;}</code></pre>

响应订阅/收听请求，表示订阅已经优雅结束(例如服务器关闭期间). 由于听流是长寿命的，这个结果只有在服务器撕裂订阅时才会发出;突然的传送关闭没有带任何响应。 果体本无空。

<details class="mcp-en"><summary>英文对照</summary><p>The response to a subscriptions/listen request, signalling that the subscription has ended gracefully (for example, during server shutdown). Because the listen stream is long-lived, this result is sent only when the server tears the subscription down; an abrupt transport close carries no response. The result body is otherwise empty.</p></details>

示例：优雅地关闭订阅

<details class="mcp-en"><summary>英文对照</summary><p>Example: Subscription closed gracefully</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "_meta": {&#10;    "io.modelcontextprotocol/subscriptionId": "listen-1"&#10;  }&#10;} </code></pre>

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

\_meta: SubscriptionsListenResultMetaObject

### `SubscriptionFilter`

*typescript*

<pre v-pre><code>interface SubscriptionFilter {&#10;  toolsListChanged?: boolean;&#10;  promptsListChanged?: boolean;&#10;  resourcesListChanged?: boolean;&#10;  resourceSubscriptions?: string[];&#10;}</code></pre>

一套通知类型是客户根据订阅/收听请求选择使用的。

<details class="mcp-en"><summary>英文对照</summary><p>The set of notification types a client may opt in to on a subscriptions/listen request.</p></details>

每个通知类型都是选择进入;服务器 不得 发送通知类型，客户端在此没有明确要求。

<details class="mcp-en"><summary>英文对照</summary><p>Each notification type is opt-in; the server MUST NOT send notification types the client has not explicitly requested here.</p></details>

toolsListChanged?: boolean

如果选中此项，请接受通知/ 工具/ 列表更改。

<details class="mcp-en"><summary>英文对照</summary><p>If true, receive notifications/tools/list_changed.</p></details>

promptsListChanged?: boolean

如果为真，请收到通知/即时通知/列表\_更改。

<details class="mcp-en"><summary>英文对照</summary><p>If true, receive notifications/prompts/list_changed.</p></details>

resourcesListChanged?: boolean

如果为真，请收到通知/资源/列表\_更改。

<details class="mcp-en"><summary>英文对照</summary><p>If true, receive notifications/resources/list_changed.</p></details>

资源订阅吗 ?: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>resourceSubscriptions?: string[]</p></details>

订阅这些资源的URI的通知/资源/更新。 替换前作 `resources/subscribe` RPC.

<details class="mcp-en"><summary>英文对照</summary><p>Subscribe to notifications/resources/updated for these resource URIs. Replaces the former &#96;resources/subscribe&#96; RPC.</p></details>

### `SubscriptionsListenResultMetaObject`

*typescript*

<pre v-pre><code>interface SubscriptionsListenResultMetaObject {&#10;  "io.modelcontextprotocol/serverInfo"?: Implementation;&#10;  "io.modelcontextprotocol/subscriptionId": RequestId;&#10;  [key: string]: unknown;&#10;}</code></pre>

以订阅器所携带的订阅流标识符扩展“结果Meta对象”。 `MetaObject` 所有关键命名规则适用。

<details class="mcp-en"><summary>英文对照</summary><p>Extends ResultMetaObject with the subscription-stream identifier carried by a SubscriptionsListenResult. All key naming rules from &#96;MetaObject&#96; apply.</p></details>

见

<details class="mcp-en"><summary>英文对照</summary><p>See</p></details>

用于密钥命名规则和保留前缀的MetaObject。

<details class="mcp-en"><summary>英文对照</summary><p>MetaObject for key naming rules and reserved prefixes.</p></details>

"io.modelcontextprotocol/serverInfo"?:执行

<details class="mcp-en"><summary>英文对照</summary><p>"io.modelcontextprotocol/serverInfo"?: Implementation</p></details>

识别生成响应的服务器软件。 服务器 应该 在每个响应上都包含此字段，除非具体配置不这样做。

<details class="mcp-en"><summary>英文对照</summary><p>Identifies the server software producing the response. Servers SHOULD include this field on every response unless specifically configured not to do so.</p></details>

执行计划要求 `name` 和 `version` ;其他字段是可选的。

<details class="mcp-en"><summary>英文对照</summary><p>The Implementation schema requires &#96;name&#96; and &#96;version&#96;; other fields are optional.</p></details>

该值由服务器自行报告，而协议未对此进行校验。 用于显示、记录和调试。 客户 不应 用它来改变他们的行为， 不应 依靠它来做出安全决定。

<details class="mcp-en"><summary>英文对照</summary><p>The value is self-reported by the server and is not verified by the protocol. It is intended for display, logging, and debugging. Clients SHOULD NOT use it to change their behavior, and SHOULD NOT rely on it for security decisions.</p></details>

"io.modelcontextprotocol/订阅Id":请求Id 互联网档案馆的存檔，存档日期2013-03-02.

<details class="mcp-en"><summary>英文对照</summary><p>"io.modelcontextprotocol/subscriptionId": RequestId</p></details>

确定此响应的订阅流，这样客户端就可以将其与源订阅连接到一起—— 反映流通知中的相同密钥。 值是打开流(并等于此响应的 `id` )的 `subscriptions/listen` 请求的 JSON-RPC ID.

<details class="mcp-en"><summary>英文对照</summary><p>Identifies the subscription stream this response closes, so the client can correlate it with the originating subscription — mirroring the same key on the stream's notifications. The value is the JSON-RPC ID of the &#96;subscriptions/listen&#96; request that opened the stream (and equals this response's &#96;id&#96;).</p></details>

## `tools/call`

### `CallToolRequest`

*typescript*

<pre v-pre><code>interface CallToolRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "tools/call";&#10;  params: CallToolRequestParams;&#10;}</code></pre>

客户端用来引用服务器提供的工具。

<details class="mcp-en"><summary>英文对照</summary><p>Used by the client to invoke a tool provided by the server.</p></details>

示例：调用工具请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: Call tool request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "call-tool-example",&#10;  "method": "tools/call",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    },&#10;    "name": "get_weather",&#10;    "arguments": {&#10;      "location": "New York"&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法："工具/调用"

<details class="mcp-en"><summary>英文对照</summary><p>method: "tools/call"</p></details>

params: CallToolRequestParams

### `CallToolRequestParams`

*typescript*

<pre v-pre><code>interface CallToolRequestParams {&#10;  _meta: RequestMetaObject;&#10;  inputResponses?: InputResponses;&#10;  requestState?: string;&#10;  name: string;&#10;  arguments?: { [key: string]: unknown };&#10;}</code></pre>

a `tools/call` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;tools/call&#96; request.</p></details>

示例： `get_weather` 工具调用参数

<details class="mcp-en"><summary>英文对照</summary><p>Example: &#96;get_weather&#96; tool call params</p></details>

*typescript*

<pre v-pre><code>{&#10;  "_meta": {&#10;    "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;    "io.modelcontextprotocol/clientInfo": {&#10;      "name": "ExampleClient",&#10;      "version": "1.0.0"&#10;    },&#10;    "io.modelcontextprotocol/clientCapabilities": {}&#10;  },&#10;  "name": "get_weather",&#10;  "arguments": {&#10;    "location": "New York"&#10;  }&#10;} </code></pre>

示例：工具调用带有进度符的参数

<details class="mcp-en"><summary>英文对照</summary><p>Example: Tool call params with progress token</p></details>

*typescript*

<pre v-pre><code>{&#10;  "_meta": {&#10;    "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;    "io.modelcontextprotocol/clientInfo": {&#10;      "name": "ExampleClient",&#10;      "version": "1.0.0"&#10;    },&#10;    "io.modelcontextprotocol/clientCapabilities": {},&#10;    "progressToken": "oivaizmir"&#10;  },&#10;  "name": "build_simulation",&#10;  "arguments": {&#10;    "city": "Micropolis"&#10;  }&#10;} </code></pre>

\_meta: RequestMetaObject

inputResponses?: InputResponses

requestState?: string

name: string

工具的名称。

<details class="mcp-en"><summary>英文对照</summary><p>The name of the tool.</p></details>

参数 ?: &\#123; \[关键词：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>arguments?: &#123; [key: string]: unknown &#125;</p></details>

用于工具调用的辩论。

<details class="mcp-en"><summary>英文对照</summary><p>Arguments to use for the tool call.</p></details>

### `CallToolResultResponse`

*typescript*

<pre v-pre><code>interface CallToolResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: InputRequiredResult | CallToolResult;&#10;}</code></pre>

服务器对工具/调用请求的成功响应。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a tools/call request.</p></details>

示例：调用工具结果响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: Call tool result response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "call-tool-example",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "Current weather in New York:\nTemperature: 72°F\nConditions: Partly cloudy"&#10;      }&#10;    ],&#10;    "isError": false&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

结果：输入需要的“ 调用工具”。

<details class="mcp-en"><summary>英文对照</summary><p>result: InputRequiredResult | CallToolResult</p></details>

### `CallToolResult`

*typescript*

<pre v-pre><code>interface CallToolResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  content: ContentBlock[];&#10;  structuredContent?: unknown;&#10;  isError?: boolean;&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器返回的用于工具/调用请求的结果。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a tools/call request.</p></details>

示例：文本结构不齐全的结果

<details class="mcp-en"><summary>英文对照</summary><p>Example: Result with unstructured text</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "Current weather in New York:\nTemperature: 72°F\nConditions: Partly cloudy"&#10;    }&#10;  ],&#10;  "isError": false&#10;} </code></pre>

示例：结构化内容的结果

<details class="mcp-en"><summary>英文对照</summary><p>Example: Result with structured content</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "{\"temperature\": 22.5, \"conditions\": \"Partly cloudy\", \"humidity\": 65}"&#10;    }&#10;  ],&#10;  "structuredContent": {&#10;    "temperature": 22.5,&#10;    "conditions": "Partly cloudy",&#10;    "humidity": 65&#10;  }&#10;} </code></pre>

示例：无效的工具输入错误

<details class="mcp-en"><summary>英文对照</summary><p>Example: Invalid tool input error</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "Invalid departure date: must be in the future. Current date is 08/08/2025."&#10;    }&#10;  ],&#10;  "isError": true&#10;} </code></pre>

示例：缺少所需的工具参数

<details class="mcp-en"><summary>英文对照</summary><p>Example: Missing required tool argument</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "Invalid arguments for tool calculate: Missing required property 'expression'"&#10;    }&#10;  ],&#10;  "isError": true&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

content: ContentBlock\[\]

代表工具调用无结构结果的内容对象列表。

<details class="mcp-en"><summary>英文对照</summary><p>A list of content objects that represent the unstructured result of the tool call.</p></details>

结构

<details class="mcp-en"><summary>英文对照</summary><p>structuredContent?: unknown</p></details>

一个可选的JSON值，代表工具调用的结构化结果。

<details class="mcp-en"><summary>英文对照</summary><p>An optional JSON value that represents the structured result of the tool call.</p></details>

这可以是任意的JSON值(对象，阵列，字符串，数字，布尔值，或无效). 如果工具定义了输出Schema，则该值符合它，除非 `isError` 是 `true` .

<details class="mcp-en"><summary>英文对照</summary><p>This can be any JSON value (object, array, string, number, boolean, or null). If the tool defines an outputSchema, the value conforms to it unless &#96;isError&#96; is &#96;true&#96;.</p></details>

isError?: boolean

工具调用是否以错误结束。

<details class="mcp-en"><summary>英文对照</summary><p>Whether the tool call ended in an error.</p></details>

如果设置不到位，则假定这是虚假的(调用成功)。

<details class="mcp-en"><summary>英文对照</summary><p>If not set, this is assumed to be false (the call was successful).</p></details>

任何源自工具 应该 的错误，都要在结果对象内部报告，其中 `isError` 设定为真实，而不是作为 MCP 协议级错误响应。 否则，LLM将无法看到发生错误和自我纠正。

<details class="mcp-en"><summary>英文对照</summary><p>Any errors that originate from the tool SHOULD be reported inside the result object, with &#96;isError&#96; set to true, not as an MCP protocol-level error response. Otherwise, the LLM would not be able to see that an error occurred and self-correct.</p></details>

然而，在查找工具时出现任何错误，一个显示服务器不支持工具调用的错误，或任何其他特殊条件，应当作为 MCP 错误回应报告。

<details class="mcp-en"><summary>英文对照</summary><p>However, any errors in finding the tool, an error indicating that the server does not support tool calls, or any other exceptional conditions, should be reported as an MCP error response.</p></details>

## `tools/list`

### `ListToolsRequest`

*typescript*

<pre v-pre><code>interface ListToolsRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  params: PaginatedRequestParams;&#10;  method: "tools/list";&#10;}</code></pre>

客户端发送到服务器所拥有工具列表中。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of tools the server has.</p></details>

示例：列表工具请求

<details class="mcp-en"><summary>英文对照</summary><p>Example: List tools request</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "list-tools-example",&#10;  "method": "tools/list",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

params: PaginatedRequestParams

方法：“ 工具/ 列表”

<details class="mcp-en"><summary>英文对照</summary><p>method: "tools/list"</p></details>

### `ListToolsResultResponse`

*typescript*

<pre v-pre><code>interface ListToolsResultResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: ListToolsResult;&#10;}</code></pre>

服务器对工具/列表请求的成功响应。

<details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a tools/list request.</p></details>

示例：列表工具结果响应

<details class="mcp-en"><summary>英文对照</summary><p>Example: List tools result response</p></details>

*typescript*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "list-tools-example",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "tools": [&#10;      {&#10;        "name": "get_weather",&#10;        "title": "Weather Information Provider",&#10;        "description": "Get current weather information for a location",&#10;        "inputSchema": {&#10;          "type": "object",&#10;          "properties": {&#10;            "location": {&#10;              "type": "string",&#10;              "description": "City name or zip code"&#10;            }&#10;          },&#10;          "required": ["location"]&#10;        },&#10;        "icons": [&#10;          {&#10;            "src": "https://example.com/weather-icon.png",&#10;            "mimeType": "image/png",&#10;            "sizes": ["48x48"]&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "nextCursor": "next-page-cursor",&#10;    "ttlMs": 3600000,&#10;    "cacheScope": "public"&#10;  }&#10;} </code></pre>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

result: ListToolsResult

### `ListToolsResult`

*typescript*

<pre v-pre><code>interface ListToolsResult {&#10;  _meta?: ResultMetaObject;&#10;  resultType: string;&#10;  nextCursor?: string;&#10;  ttlMs: number;&#10;  cacheScope: "public" | "private";&#10;  tools: Tool[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器返回的工具/列表请求结果。

<details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a tools/list request.</p></details>

示例：带有光标和 TTL 的工具列表

<details class="mcp-en"><summary>英文对照</summary><p>Example: Tools list with cursor and TTL</p></details>

*typescript*

<pre v-pre><code>{&#10;  "resultType": "complete",&#10;  "tools": [&#10;    {&#10;      "name": "get_weather",&#10;      "title": "Weather Information Provider",&#10;      "description": "Get current weather information for a location",&#10;      "inputSchema": {&#10;        "type": "object",&#10;        "properties": {&#10;          "location": {&#10;            "type": "string",&#10;            "description": "City name or zip code"&#10;          }&#10;        },&#10;        "required": ["location"]&#10;      },&#10;      "icons": [&#10;        {&#10;          "src": "https://example.com/weather-icon.png",&#10;          "mimeType": "image/png",&#10;          "sizes": ["48x48"]&#10;        }&#10;      ]&#10;    }&#10;  ],&#10;  "nextCursor": "next-page-cursor",&#10;  "ttlMs": 300000,&#10;  "cacheScope": "public"&#10;} </code></pre>

\_meta?: ResultMetaObject

resultType: string

表示结果的类型，使客户端能够确定如何解析结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details>

执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 `resultType` )时，客户端 必须 将缺字段作为 `"complete"` 处理。

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include &#96;resultType&#96;), the client MUST treat the absent field as &#96;"complete"&#96;.</p></details>

nextCursor?: string

代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details>

ttlMs: number

服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。

<details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details>

0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。

<details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details>

如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。

<details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details>

缓存范围："公" QQ"私"

<details class="mcp-en"><summary>英文对照</summary><p>cacheScope: "public" | "private"</p></details>

表示缓存响应的预期范围，类似于HTTP `Cache-Control: public` vs `Cache-Control: private` .

<details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP &#96;Cache-Control: public&#96; vs &#96;Cache-Control: private&#96;.</p></details>

`"public"` :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"public"&#96;: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details>

`"private"` :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).

<details class="mcp-en"><summary>英文对照</summary><p>&#96;"private"&#96;: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details>

tools: Tool\[\]

### `Tool`

*typescript*

<pre v-pre><code>interface Tool {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  description?: string;&#10;  inputSchema: { $schema?: string; type: "object"; [key: string]: unknown };&#10;  outputSchema?: { $schema?: string; [key: string]: unknown };&#10;  annotations?: ToolAnnotations;&#10;  _meta?: MetaObject;&#10;}</code></pre>

客户端可以调用的工具的定义。

<details class="mcp-en"><summary>英文对照</summary><p>Definition for a tool the client can call.</p></details>

示例：默认2020-12 输入方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: With default 2020-12 input schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "name": "calculate_sum",&#10;  "description": "Add two numbers",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "a": { "type": "number" },&#10;      "b": { "type": "number" }&#10;    },&#10;    "required": ["a", "b"]&#10;  }&#10;} </code></pre>

示例：带有明确的07号输入图

<details class="mcp-en"><summary>英文对照</summary><p>Example: With explicit draft-07 input schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "name": "calculate_sum",&#10;  "description": "Add two numbers",&#10;  "inputSchema": {&#10;    "$schema": "http://json-schema.org/draft-07/schema#",&#10;    "type": "object",&#10;    "properties": {&#10;      "a": { "type": "number" },&#10;      "b": { "type": "number" }&#10;    },&#10;    "required": ["a", "b"]&#10;  }&#10;} </code></pre>

示例：无参数

<details class="mcp-en"><summary>英文对照</summary><p>Example: With no parameters</p></details>

*typescript*

<pre v-pre><code>{&#10;  "name": "get_current_time",&#10;  "description": "Returns the current server time",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "additionalProperties": false&#10;  }&#10;} </code></pre>

示例：配制输入方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: With a composition input schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "name": "find_resource",&#10;  "title": "Resource Finder",&#10;  "description": "Find a resource by ID or name",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "id": {&#10;        "type": "string",&#10;        "description": "Resource ID"&#10;      },&#10;      "name": {&#10;        "type": "string",&#10;        "description": "Resource name"&#10;      }&#10;    },&#10;    "oneOf": [{ "required": ["id"] }, { "required": ["name"] }]&#10;  }&#10;} </code></pre>

示例：结构化内容的输出计划

<details class="mcp-en"><summary>英文对照</summary><p>Example: With output schema for structured content</p></details>

*typescript*

<pre v-pre><code>{&#10;  "name": "get_weather_data",&#10;  "title": "Weather Data Retriever",&#10;  "description": "Get current weather data for a location",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "location": {&#10;        "type": "string",&#10;        "description": "City name or zip code"&#10;      }&#10;    },&#10;    "required": ["location"]&#10;  },&#10;  "outputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "temperature": {&#10;        "type": "number",&#10;        "description": "Temperature in celsius"&#10;      },&#10;      "conditions": {&#10;        "type": "string",&#10;        "description": "Weather conditions description"&#10;      },&#10;      "humidity": {&#10;        "type": "number",&#10;        "description": "Humidity percentage"&#10;      }&#10;    },&#10;    "required": ["temperature", "conditions", "humidity"]&#10;  }&#10;} </code></pre>

示例：带有数组输出方案

<details class="mcp-en"><summary>英文对照</summary><p>Example: With an array output schema</p></details>

*typescript*

<pre v-pre><code>{&#10;  "name": "list_users",&#10;  "title": "User List",&#10;  "description": "Returns a list of all users",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {}&#10;  },&#10;  "outputSchema": {&#10;    "type": "array",&#10;    "items": {&#10;      "type": "object",&#10;      "properties": {&#10;        "id": {&#10;          "type": "string",&#10;          "description": "User ID"&#10;        },&#10;        "name": {&#10;          "type": "string",&#10;          "description": "User name"&#10;        },&#10;        "email": {&#10;          "type": "string",&#10;          "description": "User email"&#10;        }&#10;      },&#10;      "required": ["id", "name", "email"]&#10;    }&#10;  }&#10;} </code></pre>

icons?: Icon\[\]

可选的一组大小图标，客户端可以在用户界面中显示。

<details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details>

支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details>

`image/png` - PNG 图像(安全，普遍兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/png&#96; - PNG images (safe, universal compatibility)</p></details>

`image/jpeg` (和 `image/jpg` ) - JPEG 图像(安全，通用兼容)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/jpeg&#96; (and &#96;image/jpg&#96;) - JPEG images (safe, universal compatibility)</p></details>

支持渲染图标的客户端 应该 也支持：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details>

`image/svg+xml` - SVG图像(可缩放但需要安全防范)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/svg+xml&#96; - SVG images (scalable but requires security precautions)</p></details>

`image/webp` - WebP 图像(现代，高效格式)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;image/webp&#96; - WebP images (modern, efficient format)</p></details>

name: string

用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn't present).</p></details>

title?: string

用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details>

如果不提供，则应当使用名称来显示(工具除外，工具 `annotations.title` 应优先于使用 `name` ，如果存在的话).

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where &#96;annotations.title&#96; should be given precedence over using &#96;name&#96;, if present).</p></details>

description?: string

人可读工具描述。

<details class="mcp-en"><summary>英文对照</summary><p>A human-readable description of the tool.</p></details>

客户端可以利用这个方法来提高LLM对可用工具的理解。 可以认为是"物"对模型。

<details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve the LLM's understanding of available tools. It can be thought of like a "hint" to the model.</p></details>

输入Schema: &\#123; $schema?: 字符串; 类型：“对象”; \[关键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>inputSchema: &#123; $schema?: string; type: "object"; [key: string]: unknown &#125;</p></details>

A JSON Schema 对象定义工具的预期参数。

<details class="mcp-en"><summary>英文对照</summary><p>A JSON Schema object defining the expected parameters for the tool.</p></details>

工具参数总是JSON对象，所以 `type: "object"` 在根上需要。 除此以外，`type` 可以与 JSON Schema 2020-12 的任意关键字并列，包括组合关键字（`oneOf`、`anyOf`、`allOf`、`not`）、条件关键字（`if`、`then`、`else`）、引用关键字（`$ref`、`$defs`、`$anchor`）和其他标准验证或注解关键字。

<details class="mcp-en"><summary>英文对照</summary><p>Tool arguments are always JSON objects, so &#96;type: "object"&#96; is required at the root. Beyond that, any JSON Schema 2020-12 keyword may appear alongside &#96;type&#96; — including composition keywords (&#96;oneOf&#96;, &#96;anyOf&#96;, &#96;allOf&#96;, &#96;not&#96;), conditional keywords (&#96;if&#96;/&#96;then&#96;/&#96;else&#96;), reference keywords (&#96;$ref&#96;, &#96;$defs&#96;, &#96;$anchor&#96;), and any other standard validation or annotation keywords.</p></details>

在使用组成关键词时，在chema root上声明 `properties` ，并保持分支存在断言，如 `required` . 在一个类型错误上失败的子schema与一个不适用的无法区分，因此在 `oneOf` 分支内放置的类型限制对于任何分支不匹配者都不适用。

<details class="mcp-en"><summary>英文对照</summary><p>When using composition keywords, declare &#96;properties&#96; at the schema root and keep the branches to presence assertions such as &#96;required&#96;. A subschema that fails on a type error is indistinguishable from one that does not apply, so type constraints placed inside &#96;oneOf&#96; branches are not enforced for whichever branch does not match.</p></details>

属性计程器可能携带一个 `x-mcp-header` 注解，以将参数值反射到 Streamable HTTP 传输上的HTTP头。 见 Streamable HTTP 传输规范的有效性和提取规则。

<details class="mcp-en"><summary>英文对照</summary><p>Property schemas may carry an &#96;x-mcp-header&#96; annotation to mirror the argument value into an HTTP header on the Streamable HTTP transport. See the Streamable HTTP transport specification for the validity and extraction rules.</p></details>

默认为 JSON Schema 2020-12，因为没有提供明确 `$schema` .

<details class="mcp-en"><summary>英文对照</summary><p>Defaults to JSON Schema 2020-12 when no explicit &#96;$schema&#96; is provided.</p></details>

输出计划 ?: &\#123;$schema ?:string; \[关键：string\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>outputSchema?: &#123; $schema?: string; [key: string]: unknown &#125;</p></details>

一个可选 JSON Schema 对象定义工具输出的结构返回到一个CallTooLResult的结构化Content字段。 这可以是任何有效的 JSON Schema 2020-12.

<details class="mcp-en"><summary>英文对照</summary><p>An optional JSON Schema object defining the structure of the tool's output returned in the structuredContent field of a CallToolResult. This can be any valid JSON Schema 2020-12.</p></details>

默认为 JSON Schema 2020-12，因为没有提供明确 `$schema` .

<details class="mcp-en"><summary>英文对照</summary><p>Defaults to JSON Schema 2020-12 when no explicit &#96;$schema&#96; is provided.</p></details>

annotations?: ToolAnnotations

可选附加工具信息。

<details class="mcp-en"><summary>英文对照</summary><p>Optional additional tool information.</p></details>

显示名称优先顺序为： `title` , `annotations.title` ，然后是 `name` .

<details class="mcp-en"><summary>英文对照</summary><p>Display name precedence order is: &#96;title&#96;, &#96;annotations.title&#96;, then &#96;name&#96;.</p></details>

\_meta?: MetaObject

### `ToolAnnotations`

*typescript*

<pre v-pre><code>interface ToolAnnotations {&#10;  title?: string;&#10;  readOnlyHint?: boolean;&#10;  destructiveHint?: boolean;&#10;  idempotentHint?: boolean;&#10;  openWorldHint?: boolean;&#10;}</code></pre>

描述工具给客户端的附加属性。

<details class="mcp-en"><summary>英文对照</summary><p>Additional properties describing a Tool to clients.</p></details>

注： `ToolAnnotations` 中的所有属性均为提示。 无法保证它们能提供对工具行为的忠实描述(包括描述性如 `title` ).

<details class="mcp-en"><summary>英文对照</summary><p>NOTE: all properties in &#96;ToolAnnotations&#96; are hints. They are not guaranteed to provide a faithful description of tool behavior (including descriptive properties like &#96;title&#96;).</p></details>

客户端绝不应当根据从不信任服务器收到的 `ToolAnnotations` 来做工具使用决定。

<details class="mcp-en"><summary>英文对照</summary><p>Clients should never make tool use decisions based on &#96;ToolAnnotations&#96; received from untrusted servers.</p></details>

示例：仅读工具

<details class="mcp-en"><summary>英文对照</summary><p>Example: Read-only tool</p></details>

*typescript*

<pre v-pre><code>{&#10;  "title": "Web Search",&#10;  "readOnlyHint": true,&#10;  "openWorldHint": true&#10;} </code></pre>

示例：破坏、 独家工具

<details class="mcp-en"><summary>英文对照</summary><p>Example: Destructive, idempotent tool</p></details>

*typescript*

<pre v-pre><code>{&#10;  "title": "Delete File",&#10;  "readOnlyHint": false,&#10;  "destructiveHint": true,&#10;  "idempotentHint": true,&#10;  "openWorldHint": false&#10;} </code></pre>

title?: string

工具的可读标题。

<details class="mcp-en"><summary>英文对照</summary><p>A human-readable title for the tool.</p></details>

readOnlyHint?: boolean

如果为真，则工具不会修改其环境。

<details class="mcp-en"><summary>英文对照</summary><p>If true, the tool does not modify its environment.</p></details>

默认：假

<details class="mcp-en"><summary>英文对照</summary><p>Default: false</p></details>

destructiveHint?: boolean

如果真实，该工具可能会对其环境进行破坏性更新。 如果错误，该工具只执行添加剂更新。

<details class="mcp-en"><summary>英文对照</summary><p>If true, the tool may perform destructive updates to its environment. If false, the tool performs only additive updates.</p></details>

(此财产只在 `readOnlyHint == false` 时才有意义)

<details class="mcp-en"><summary>英文对照</summary><p>(This property is meaningful only when &#96;readOnlyHint == false&#96;)</p></details>

默认：真实

<details class="mcp-en"><summary>英文对照</summary><p>Default: true</p></details>

idempotentHint?: boolean

如果真如此，反复使用同样论据调用工具不会对其环境产生额外影响。

<details class="mcp-en"><summary>英文对照</summary><p>If true, calling the tool repeatedly with the same arguments will have no additional effect on its environment.</p></details>

(此财产只在 `readOnlyHint == false` 时才有意义)

<details class="mcp-en"><summary>英文对照</summary><p>(This property is meaningful only when &#96;readOnlyHint == false&#96;)</p></details>

默认：假

<details class="mcp-en"><summary>英文对照</summary><p>Default: false</p></details>

openWorldHint?: boolean

如果真有，这个工具可能与外部实体的"开放世界"相互作用。 如果错误，则工具的交互领域关闭。 例如，一个网络搜索工具的世界是开放的，而一个内存工具的世界则不是。

<details class="mcp-en"><summary>英文对照</summary><p>If true, this tool may interact with an "open world" of external entities. If false, the tool's domain of interaction is closed. For example, the world of a web search tool is open, whereas that of a memory tool is not.</p></details>

默认：真实

<details class="mcp-en"><summary>英文对照</summary><p>Default: true</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
