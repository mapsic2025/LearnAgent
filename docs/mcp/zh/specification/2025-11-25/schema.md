---
title: "数据结构参考（Schema）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 数据结构参考（Schema）

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/schema.mdx)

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

表示成功但无数据的答复。

<details class="mcp-en"><summary>英文对照</summary><p>A response that indicates success but carries no data.</p></details>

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

### `Icon`

*typescript*

<pre v-pre><code>interface Icon {&#10;  src: string;&#10;  mimeType?: string;&#10;  sizes?: string[];&#10;  theme?: "light" | "dark";&#10;}</code></pre>

可选大小的图标，可以在用户界面中显示。

<details class="mcp-en"><summary>英文对照</summary><p>An optionally-sized icon that can be displayed in a user interface.</p></details>

src: string

指向图标资源的标准 URI。 可能是HTTP/HTTPS URL或 `data:` 具有Base64编码图像数据的URI.

<details class="mcp-en"><summary>英文对照</summary><p>A standard URI pointing to an icon resource. May be an HTTP/HTTPS URL or a &#96;data:&#96; URI with Base64-encoded image data.</p></details>

消费者 应该 采取步骤确保服务图标的URL与客户端/服务器或一个可信任域来自同一个域。

<details class="mcp-en"><summary>英文对照</summary><p>Consumers SHOULD takes steps to ensure URLs serving icons are from the same domain as the client/server or a trusted domain.</p></details>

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

此图标设计的主题的可选指定词。 `light` 表示图标被设计为使用带有浅色背景， `dark` 表示图标被设计为使用带有暗色背景。

<details class="mcp-en"><summary>英文对照</summary><p>Optional specifier for the theme this icon is designed for. &#96;light&#96; indicates the icon is designed to be used with a light background, and &#96;dark&#96; indicates the icon is designed to be used with a dark background.</p></details>

如果不提供，客户端应当假设图标可以与任何主题一起使用。

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the client should assume the icon can be used with any theme.</p></details>

### `LoggingLevel`

*typescript*

<pre v-pre><code>LoggingLevel:&#10;  | "debug"&#10;  | "info"&#10;  | "notice"&#10;  | "warning"&#10;  | "error"&#10;  | "critical"&#10;  | "alert"&#10;  | "emergency"</code></pre>

日志信息的严重性。

<details class="mcp-en"><summary>英文对照</summary><p>The severity of a log message.</p></details>

这些 syslog 消息断裂图，如 RFC-5424 中指定的： https://datatracker.ietf.org/doc/html/rfc5424\#section-6.2.1

<details class="mcp-en"><summary>英文对照</summary><p>These map to syslog message severities, as specified in RFC-5424: https://datatracker.ietf.org/doc/html/rfc5424#section-6.2.1</p></details>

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

### `Result`

*typescript*

<pre v-pre><code>interface Result {&#10;  _meta?: { [key: string]: unknown };&#10;  [key: string]: unknown;&#10;}</code></pre>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

### `Role`

*typescript*

<pre v-pre><code>Role: "user" | "assistant"</code></pre>

谈话中消息和数据的发送者或收件人。

<details class="mcp-en"><summary>英文对照</summary><p>The sender or recipient of messages and data in a conversation.</p></details>

## 内容

### `AudioContent`

*typescript*

<pre v-pre><code>interface AudioContent {&#10;  type: "audio";&#10;  data: string;&#10;  mimeType: string;&#10;  annotations?: Annotations;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

音频提供或从LLM。

<details class="mcp-en"><summary>英文对照</summary><p>Audio provided to or from an LLM.</p></details>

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

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

### `BlobResourceContents`

*typescript*

<pre v-pre><code>interface BlobResourceContents {&#10;  uri: string;&#10;  mimeType?: string;&#10;  _meta?: { [key: string]: unknown };&#10;  blob: string;&#10;}</code></pre>

uri: string

此资源的URI.

<details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details>

mimeType?: string

如果知道，此资源的 MIME 类型。

<details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

blob: string

一个代表项目二进制数据的基数64-编码字符串。

<details class="mcp-en"><summary>英文对照</summary><p>A base64-encoded string representing the binary data of the item.</p></details>

### `ContentBlock`

*typescript*

<pre v-pre><code>ContentBlock:&#10;  | TextContent&#10;  | ImageContent&#10;  | AudioContent&#10;  | ResourceLink&#10;  | EmbeddedResource</code></pre>

### `EmbeddedResource`

*typescript*

<pre v-pre><code>interface EmbeddedResource {&#10;  type: "resource";&#10;  resource: TextResourceContents | BlobResourceContents;&#10;  annotations?: Annotations;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

资源的内容，嵌入到一个即时或工具调用结果中。

<details class="mcp-en"><summary>英文对照</summary><p>The contents of a resource, embedded into a prompt or tool call result.</p></details>

如何最好地为LLM和/或用户提供嵌入式资源，这取决于客户端。

<details class="mcp-en"><summary>英文对照</summary><p>It is up to the client how best to render embedded resources for the benefit of the LLM and/or the user.</p></details>

类型：“ 资源”

<details class="mcp-en"><summary>英文对照</summary><p>type: "resource"</p></details>

资源：文本资源 QQ Blob资源资源

<details class="mcp-en"><summary>英文对照</summary><p>resource: TextResourceContents | BlobResourceContents</p></details>

annotations?: Annotations

客户端的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

### `ImageContent`

*typescript*

<pre v-pre><code>interface ImageContent {&#10;  type: "image";&#10;  data: string;&#10;  mimeType: string;&#10;  annotations?: Annotations;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

向LLM提供图像或从中提供图像。

<details class="mcp-en"><summary>英文对照</summary><p>An image provided to or from an LLM.</p></details>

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

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

### `ResourceLink`

*typescript*

<pre v-pre><code>interface ResourceLink {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  uri: string;&#10;  description?: string;&#10;  mimeType?: string;&#10;  annotations?: Annotations;&#10;  size?: number;&#10;  _meta?: { [key: string]: unknown };&#10;  type: "resource_link";&#10;}</code></pre>

服务器能够读取的资源，包含在即时或工具调用结果中。

<details class="mcp-en"><summary>英文对照</summary><p>A resource that the server is capable of reading, included in a prompt or tool call result.</p></details>

注：工具返回的资源链接不能保证在 `resources/list` 请求的结果中出现。

<details class="mcp-en"><summary>英文对照</summary><p>Note: resource links returned by tools are not guaranteed to appear in the results of &#96;resources/list&#96; requests.</p></details>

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

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

类型：“ 资源\_ 链接 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "resource_link"</p></details>

### `TextContent`

*typescript*

<pre v-pre><code>interface TextContent {&#10;  type: "text";&#10;  text: string;&#10;  annotations?: Annotations;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

文本提供给或来自LLM。

<details class="mcp-en"><summary>英文对照</summary><p>Text provided to or from an LLM.</p></details>

类型：“text”

<details class="mcp-en"><summary>英文对照</summary><p>type: "text"</p></details>

text: string

腾讯的文本内容。

<details class="mcp-en"><summary>英文对照</summary><p>The text content of the message.</p></details>

annotations?: Annotations

客户端的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

### `TextResourceContents`

*typescript*

<pre v-pre><code>interface TextResourceContents {&#10;  uri: string;&#10;  mimeType?: string;&#10;  _meta?: { [key: string]: unknown };&#10;  text: string;&#10;}</code></pre>

uri: string

此资源的URI.

<details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details>

mimeType?: string

如果知道，此资源的 MIME 类型。

<details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

text: string

标本之文。 只有当项目实际上能够作为文本(不是二进制数据)来表示时，才能设置此功能。

<details class="mcp-en"><summary>英文对照</summary><p>The text of the item. This must only be set if the item can actually be represented as text (not binary data).</p></details>

## `completion/complete`

### `CompleteRequest`

*typescript*

<pre v-pre><code>interface CompleteRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "completion/complete";&#10;  params: CompleteRequestParams;&#10;}</code></pre>

客户端向服务器请求，请求完成选项。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the client to the server, to ask for completion options.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 完成/完成”

<details class="mcp-en"><summary>英文对照</summary><p>method: "completion/complete"</p></details>

params: CompleteRequestParams

### `CompleteRequestParams`

*typescript*

<pre v-pre><code>interface CompleteRequestParams {&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  ref: PromptReference | ResourceTemplateReference;&#10;  argument: { name: string; value: string };&#10;  context?: { arguments?: { [key: string]: string } };&#10;}</code></pre>

a `completion/complete` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;completion/complete&#96; request.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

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

### `CompleteResult`

*typescript*

<pre v-pre><code>interface CompleteResult {&#10;  _meta?: { [key: string]: unknown };&#10;  completion: { values: string[]; total?: number; hasMore?: boolean };&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器对完成/ 完成请求的回应

<details class="mcp-en"><summary>英文对照</summary><p>The server's response to a completion/complete request</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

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

<pre v-pre><code>interface ElicitRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "elicitation/create";&#10;  params: ElicitRequestParams;&#10;}</code></pre>

服务器请求通过客户端向用户获取更多信息。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the server to elicit additional information from the user via the client.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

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

<pre v-pre><code>interface ElicitResult {&#10;  _meta?: { [key: string]: unknown };&#10;  action: "accept" | "decline" | "cancel";&#10;  content?: { [key: string]: string | number | boolean | string[] };&#10;  [key: string]: unknown;&#10;}</code></pre>

客户对诱导请求的回应。

<details class="mcp-en"><summary>英文对照</summary><p>The client's response to an elicitation request.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

动作："接受" QQ"decline" QQ"取消"

<details class="mcp-en"><summary>英文对照</summary><p>action: "accept" | "decline" | "cancel"</p></details>

用户对诱导的反应行动。

<details class="mcp-en"><summary>英文对照</summary><p>The user action in response to the elicitation.</p></details>

"接受":用户提交表格/确认动作

<details class="mcp-en"><summary>英文对照</summary><p>"accept": User submitted the form/confirmed the action</p></details>

"decline":用户明确拒绝动作

<details class="mcp-en"><summary>英文对照</summary><p>"decline": User explicitly decline the action</p></details>

"取消":用户在没有明确选择的情况下被解职

<details class="mcp-en"><summary>英文对照</summary><p>"cancel": User dismissed without making an explicit choice</p></details>

内容：&\#123; \[键：字符串\]: 字符串编号 &\#123;&\#125; 布尔 &\#123;&\#125; 字符串 &\#123;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>content?: &#123; [key: string]: string | number | boolean | string[] &#125;</p></details>

提交的形式数据，只有在动作被"接受"，模式是"形式"时才会出现。 包含符合要求的图案的值。 被接收到的带外模式响应。

<details class="mcp-en"><summary>英文对照</summary><p>The submitted form data, only present when action is "accept" and mode was "form". Contains values matching the requested schema. Omitted for out-of-band mode responses.</p></details>

### `BooleanSchema`

*typescript*

<pre v-pre><code>interface BooleanSchema {&#10;  type: "boolean";&#10;  title?: string;&#10;  description?: string;&#10;  default?: boolean;&#10;}</code></pre>

类型：“ 布尔 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "boolean"</p></details>

title?: string

description?: string

default?: boolean

### `ElicitRequestFormParams`

*typescript*

<pre v-pre><code>interface ElicitRequestFormParams {&#10;  task?: TaskMetadata;&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  mode?: "form";&#10;  message: string;&#10;  requestedSchema: {&#10;    $schema?: string;&#10;    type: "object";&#10;    properties: { [key: string]: PrimitiveSchemaDefinition };&#10;    required?: string[];&#10;  };&#10;}</code></pre>

请求通过客户端的表格从用户获取非敏感信息的参数。

<details class="mcp-en"><summary>英文对照</summary><p>The parameters for a request to elicit non-sensitive information from the user via a form in the client.</p></details>

task?: TaskMetadata

如果指定，调用者请求为此项请求执行任务。 NAME OF TRANSLATORS 请求将立即返回 CreatTaskResult，并且实际结果可以通过任务/结果在稍后检索。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting task-augmented execution for this request. The request will return a CreateTaskResult immediately, and the actual result can be retrieved later via tasks/result.</p></details>

任务增强要经过能力谈判——接收者 必须 宣布支持任务增强能力中的特定请求类型。

<details class="mcp-en"><summary>英文对照</summary><p>Task augmentation is subject to capability negotiation - receivers MUST declare support for task augmentation of specific request types in their capabilities.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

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

### `ElicitRequestURLParams`

*typescript*

<pre v-pre><code>interface ElicitRequestURLParams {&#10;  task?: TaskMetadata;&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  mode: "url";&#10;  message: string;&#10;  elicitationId: string;&#10;  url: string;&#10;}</code></pre>

通过客户端的URL向用户获取信息的请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>The parameters for a request to elicit information from the user via a URL in the client.</p></details>

task?: TaskMetadata

如果指定，调用者请求为此项请求执行任务。 NAME OF TRANSLATORS 请求将立即返回 CreatTaskResult，并且实际结果可以通过任务/结果在稍后检索。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting task-augmented execution for this request. The request will return a CreateTaskResult immediately, and the actual result can be retrieved later via tasks/result.</p></details>

任务增强要经过能力谈判——接收者 必须 宣布支持任务增强能力中的特定请求类型。

<details class="mcp-en"><summary>英文对照</summary><p>Task augmentation is subject to capability negotiation - receivers MUST declare support for task augmentation of specific request types in their capabilities.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

模式：“ url ”

<details class="mcp-en"><summary>英文对照</summary><p>mode: "url"</p></details>

诱导模式。

<details class="mcp-en"><summary>英文对照</summary><p>The elicitation mode.</p></details>

message: string

向用户提供说明为何需要互动的信息。

<details class="mcp-en"><summary>英文对照</summary><p>The message to present to the user explaining why the interaction is needed.</p></details>

elicitationId: string

引引的ID，必须在服务器的背景中独有。 客户端 必须 将这个ID视为不透明值。

<details class="mcp-en"><summary>英文对照</summary><p>The ID of the elicitation, which must be unique within the context of the server. The client MUST treat this ID as an opaque value.</p></details>

url: string

用户应该导航的 URL。

<details class="mcp-en"><summary>英文对照</summary><p>The URL that the user should navigate to.</p></details>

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

限制的图案定义只允许原始类型没有嵌套对象或阵列。

<details class="mcp-en"><summary>英文对照</summary><p>Restricted schema definitions that only allow primitive types without nested objects or arrays.</p></details>

### `SingleSelectEnumSchema`

*typescript*

<pre v-pre><code>SingleSelectEnumSchema:&#10;  | UntitledSingleSelectEnumSchema&#10;  | TitledSingleSelectEnumSchema</code></pre>

### `StringSchema`

*typescript*

<pre v-pre><code>interface StringSchema {&#10;  type: "string";&#10;  title?: string;&#10;  description?: string;&#10;  minLength?: number;&#10;  maxLength?: number;&#10;  format?: "uri" | "email" | "date" | "date-time";&#10;  default?: string;&#10;}</code></pre>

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

## `initialize`

### `InitializeRequest`

*typescript*

<pre v-pre><code>interface InitializeRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "initialize";&#10;  params: InitializeRequestParams;&#10;}</code></pre>

此请求从客户端发送到服务器，当它第一次连接时，请它开始初始化。

<details class="mcp-en"><summary>英文对照</summary><p>This request is sent from the client to the server when it first connects, asking it to begin initialization.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“初始化”

<details class="mcp-en"><summary>英文对照</summary><p>method: "initialize"</p></details>

params: InitializeRequestParams

### `InitializeRequestParams`

*typescript*

<pre v-pre><code>interface InitializeRequestParams {&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  protocolVersion: string;&#10;  capabilities: ClientCapabilities;&#10;  clientInfo: Implementation;&#10;}</code></pre>

`initialize` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for an &#96;initialize&#96; request.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

protocolVersion: string

模型上下文协议 客户端支持的最新版本。 客户端 可以 决定也支持旧版本。

<details class="mcp-en"><summary>英文对照</summary><p>The latest version of the Model Context Protocol that the client supports. The client MAY decide to support older versions as well.</p></details>

capabilities: ClientCapabilities

clientInfo: Implementation

### `InitializeResult`

*typescript*

<pre v-pre><code>interface InitializeResult {&#10;  _meta?: { [key: string]: unknown };&#10;  protocolVersion: string;&#10;  capabilities: ServerCapabilities;&#10;  serverInfo: Implementation;&#10;  instructions?: string;&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器收到客户端的初始化请求后，会发送此响应。

<details class="mcp-en"><summary>英文对照</summary><p>After receiving an initialize request from the client, the server sends this response.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

protocolVersion: string

服务器想要使用的版本 模型上下文协议 . 这可能与客户端要求的版本不符。 如果客户端不能支持这个版本，则它 必须 断开。

<details class="mcp-en"><summary>英文对照</summary><p>The version of the Model Context Protocol that the server wants to use. This may not match the version that the client requested. If the client cannot support this version, it MUST disconnect.</p></details>

capabilities: ServerCapabilities

serverInfo: Implementation

instructions?: string

描述如何使用服务器及其特性的说明。

<details class="mcp-en"><summary>英文对照</summary><p>Instructions describing how to use the server and its features.</p></details>

客户端可以利用这个方法来提高LLM对可用工具，资源等的了解。 可以认为是"物"对模型。 例如，这个信息 可以 被添加到系统即时。

<details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve the LLM's understanding of available tools, resources, etc. It can be thought of like a "hint" to the model. For example, this information MAY be added to the system prompt.</p></details>

### `ClientCapabilities`

*typescript*

<pre v-pre><code>interface ClientCapabilities {&#10;  experimental?: { [key: string]: object };&#10;  roots?: { listChanged?: boolean };&#10;  sampling?: { context?: object; tools?: object };&#10;  elicitation?: { form?: object; url?: object };&#10;  tasks?: {&#10;    list?: object;&#10;    cancel?: object;&#10;    requests?: {&#10;      sampling?: { createMessage?: object };&#10;      elicitation?: { create?: object };&#10;    };&#10;  };&#10;}</code></pre>

客户端可能支持的能力。 已知的能力在此定义，在此计划中，但这不是一个封闭的集：任何客户端都可以定义自己的，额外的能力。

<details class="mcp-en"><summary>英文对照</summary><p>Capabilities a client may support. Known capabilities are defined here, in this schema, but this is not a closed set: any client can define its own, additional capabilities.</p></details>

实验性?: &\#123;&\#123; \[键：字符串\]: 对象&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>experimental?: &#123; [key: string]: object &#125;</p></details>

客户端支持的实验性，非标准能力。

<details class="mcp-en"><summary>英文对照</summary><p>Experimental, non-standard capabilities that the client supports.</p></details>

根：&\#123; 已更改列表?: boolean&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>roots?: &#123; listChanged?: boolean &#125;</p></details>

如果客户端支持列出根，请到场。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports listing roots.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 列表更改?:布尔

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;listChanged?: boolean</p></details>

客户端是否支持更改根列表的通知。

<details class="mcp-en"><summary>英文对照</summary><p>Whether the client supports notifications for changes to the roots list.</p></details>

采样 ?:&\#123;上下文?: 对象; 工具?: 对象&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>sampling?: &#123; context?: object; tools?: object &#125;</p></details>

如果客户端支持从 LLM 中采样，请到场。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports sampling from an LLM.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 上下文?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;context?: object</p></details>

客户端是否通过包含Context参数支持上下文包含。 如果没有声明，服务器 应该 只使用 `includeContext: "none"` (或省略).

<details class="mcp-en"><summary>英文对照</summary><p>Whether the client supports context inclusion via includeContext parameter. If not declared, servers SHOULD only use &#96;includeContext: "none"&#96; (or omit it).</p></details>

`Optional` 工具?:对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;tools?: object</p></details>

客户端是否通过工具和工具Choice参数支持工具使用。

<details class="mcp-en"><summary>英文对照</summary><p>Whether the client supports tool use via tools and toolChoice parameters.</p></details>

诱导 ?:&\#123;形式?: 对象; url? 对象&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>elicitation?: &#123; form?: object; url?: object &#125;</p></details>

如果客户端支持从服务器中引出，请到场。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports elicitation from the server.</p></details>

任务：&\#123;列表? 对象; 取消? 对象; 请求? &\#123; 采样? &\#123; 创建信? 对象&\#125;; 引出? &\#123; 创建? 对象&\#125;;&\#125;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>tasks?: &#123; list?: object; cancel?: object; requests?: &#123; sampling?: &#123; createMessage?: object &#125;; elicitation?: &#123; create?: object &#125;; &#125;; &#125;</p></details>

如果客户端支持任务响应请求，则在场。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports task-augmented requests.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 列表?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;list?: object</p></details>

此客户端是否支持任务/ 列表。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this client supports tasks/list.</p></details>

`Optional` 取消吗 ?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;cancel?: object</p></details>

此客户端是否支持任务/ 取消。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this client supports tasks/cancel.</p></details>

`Optional` 请求?: &\#123;采样?:&\#123;创建信使?:对象&\#125;; 引引?:&\#123;创建? 对象&\#125;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;requests?: &#123; sampling?: &#123; createMessage?: object &#125;; elicitation?: &#123; create?: object &#125; &#125;</p></details>

指定哪些请求类型可以随任务而扩充。

<details class="mcp-en"><summary>英文对照</summary><p>Specifies which request types can be augmented with tasks.</p></details>

`Optional` 采样?: &\#123;创建Message?: 对象&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;sampling?: &#123; createMessage?: object &#125;</p></details>

为与采样有关的请求提供任务支助。

<details class="mcp-en"><summary>英文对照</summary><p>Task support for sampling-related requests.</p></details>

`Optional` 创建Message?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;createMessage?: object</p></details>

客户端是否支持任务强化的采样/创建Message请求。

<details class="mcp-en"><summary>英文对照</summary><p>Whether the client supports task-augmented sampling/createMessage requests.</p></details>

`Optional` 诱导?: &\#123;创建?: 对象&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;elicitation?: &#123; create?: object &#125;</p></details>

为与征集有关的请求提供任务支助。

<details class="mcp-en"><summary>英文对照</summary><p>Task support for elicitation-related requests.</p></details>

`Optional` 创建?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;create?: object</p></details>

客户端是否支持任务解除的引出/创建请求。

<details class="mcp-en"><summary>英文对照</summary><p>Whether the client supports task-augmented elicitation/create requests.</p></details>

### `Implementation`

*typescript*

<pre v-pre><code>interface Implementation {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  version: string;&#10;  description?: string;&#10;  websiteUrl?: string;&#10;}</code></pre>

描述 MCP 的执行情况。

<details class="mcp-en"><summary>英文对照</summary><p>Describes the MCP implementation.</p></details>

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

<pre v-pre><code>interface ServerCapabilities {&#10;  experimental?: { [key: string]: object };&#10;  logging?: object;&#10;  completions?: object;&#10;  prompts?: { listChanged?: boolean };&#10;  resources?: { subscribe?: boolean; listChanged?: boolean };&#10;  tools?: { listChanged?: boolean };&#10;  tasks?: {&#10;    list?: object;&#10;    cancel?: object;&#10;    requests?: { tools?: { call?: object } };&#10;  };&#10;}</code></pre>

服务器可能支持的能力。 已知的能力在此定义，在此计划中，但这不是一个封闭的集合：任何服务器都可以定义自己的，额外的能力。

<details class="mcp-en"><summary>英文对照</summary><p>Capabilities that a server may support. Known capabilities are defined here, in this schema, but this is not a closed set: any server can define its own, additional capabilities.</p></details>

实验性?: &\#123;&\#123; \[键：字符串\]: 对象&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>experimental?: &#123; [key: string]: object &#125;</p></details>

服务器支持的实验性，非标准能力。

<details class="mcp-en"><summary>英文对照</summary><p>Experimental, non-standard capabilities that the server supports.</p></details>

正在日志吗 ?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>logging?: object</p></details>

如果服务器支持向客户端发送日志消息，请显示。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the server supports sending log messages to the client.</p></details>

补全 ?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>completions?: object</p></details>

如果服务器支持参数自动补全建议，则显示。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the server supports argument autocompletion suggestions.</p></details>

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

此服务器是否支持更改资源列表的通知。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports notifications for changes to the resource list.</p></details>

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

任务：&\#123;列表? 对象; 取消? 对象; 请求?:&\#123;工具? &\#123;调用? 对象&\#125;&\#125;&\#125;;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>tasks?: &#123; list?: object; cancel?: object; requests?: &#123; tools?: &#123; call?: object &#125; &#125;; &#125;</p></details>

如果服务器支持任务响应请求，则显示。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the server supports task-augmented requests.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 列表?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;list?: object</p></details>

此服务器是否支持任务/ 列表。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports tasks/list.</p></details>

`Optional` 取消吗 ?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;cancel?: object</p></details>

此服务器是否支持任务/ 取消。

<details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports tasks/cancel.</p></details>

`Optional` 请求?:&\#123;工具?&\#125;:&\#123;调用?&\#125;对象&\#125;&\#125;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;requests?: &#123; tools?: &#123; call?: object &#125; &#125;</p></details>

指定哪些请求类型可以随任务而扩充。

<details class="mcp-en"><summary>英文对照</summary><p>Specifies which request types can be augmented with tasks.</p></details>

`Optional` 工具?:&\#123;调用?: 对象&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;tools?: &#123; call?: object &#125;</p></details>

为与工具有关的请求提供任务支持。

<details class="mcp-en"><summary>英文对照</summary><p>Task support for tool-related requests.</p></details>

`Optional` 调用?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;call?: object</p></details>

服务器是否支持任务强化的工具/调用请求。

<details class="mcp-en"><summary>英文对照</summary><p>Whether the server supports task-augmented tools/call requests.</p></details>

## `logging/setLevel`

### `SetLevelRequest`

*typescript*

<pre v-pre><code>interface SetLevelRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "logging/setLevel";&#10;  params: SetLevelRequestParams;&#10;}</code></pre>

客户端向服务器提出的请求，以启用或调整日志。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the client to the server, to enable or adjust logging.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ logb/ setlevel”

<details class="mcp-en"><summary>英文对照</summary><p>method: "logging/setLevel"</p></details>

params: SetLevelRequestParams

### `SetLevelRequestParams`

*typescript*

<pre v-pre><code>interface SetLevelRequestParams {&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  level: LoggingLevel;&#10;}</code></pre>

a `logging/setLevel` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;logging/setLevel&#96; request.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

level: LoggingLevel

客户端想要从服务器接收的日志级别。 服务器应该将这个级别和更高级别(即更严厉的)的所有日志作为通知/消息发送给客户端。

<details class="mcp-en"><summary>英文对照</summary><p>The level of logging that the client wants to receive from the server. The server should send all logs at this level and higher (i.e., more severe) to the client as notifications/message.</p></details>

## `notifications/cancelled`

### `CancelledNotification`

*typescript*

<pre v-pre><code>interface CancelledNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/cancelled";&#10;  params: CancelledNotificationParams;&#10;}</code></pre>

任何一方均可发出这一通知，以表明它正在取消先前发出的请求。

<details class="mcp-en"><summary>英文对照</summary><p>This notification can be sent by either side to indicate that it is cancelling a previously-issued request.</p></details>

请求此时应该仍在处理中，但由于通信延迟，这条通知也可能在请求已经结束后才到达。

<details class="mcp-en"><summary>英文对照</summary><p>The request SHOULD still be in-flight, but due to communication latency, it is always possible that this notification MAY arrive after the request has already finished.</p></details>

这份通知表明结果将被使用，因此任何相关处理 应该 都会停止。

<details class="mcp-en"><summary>英文对照</summary><p>This notification indicates that the result will be unused, so any associated processing SHOULD cease.</p></details>

一个客户 不得 试图取消其 `initialize` 请求。

<details class="mcp-en"><summary>英文对照</summary><p>A client MUST NOT attempt to cancel its &#96;initialize&#96; request.</p></details>

对于任务取消，请使用 `tasks/cancel` 请求，而不是此通知。

<details class="mcp-en"><summary>英文对照</summary><p>For task cancellation, use the &#96;tasks/cancel&#96; request instead of this notification.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/注销”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/cancelled"</p></details>

params: CancelledNotificationParams

### `CancelledNotificationParams`

*typescript*

<pre v-pre><code>interface CancelledNotificationParams {&#10;  _meta?: { [key: string]: unknown };&#10;  requestId?: RequestId;&#10;  reason?: string;&#10;}</code></pre>

a `notifications/cancelled` 通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;notifications/cancelled&#96; notification.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

requestId?: RequestId

取消请求的ID。

<details class="mcp-en"><summary>英文对照</summary><p>The ID of the request to cancel.</p></details>

这 必须 与之前向同一方向发出的请求的ID对应。 必须 用于取消非任务请求。 此 不得 用于取消任务( 使用 `tasks/cancel` 请求代替)。

<details class="mcp-en"><summary>英文对照</summary><p>This MUST correspond to the ID of a request previously issued in the same direction. This MUST be provided for cancelling non-task requests. This MUST NOT be used for cancelling tasks (use the &#96;tasks/cancel&#96; request instead).</p></details>

reason?: string

描述取消原因的可选字符串。 可以 记录或提交用户。

<details class="mcp-en"><summary>英文对照</summary><p>An optional string describing the reason for the cancellation. This MAY be logged or presented to the user.</p></details>

## `notifications/initialized`

### `InitializedNotification`

*typescript*

<pre v-pre><code>interface InitializedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/initialized";&#10;  params?: NotificationParams;&#10;}</code></pre>

此通知在初始化完成后从客户端发送到服务器。

<details class="mcp-en"><summary>英文对照</summary><p>This notification is sent from the client to the server after initialization has finished.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/初始化”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/initialized"</p></details>

params?: NotificationParams

## `notifications/tasks/status`

### `TaskStatusNotification`

*typescript*

<pre v-pre><code>interface TaskStatusNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/tasks/status";&#10;  params: TaskStatusNotificationParams;&#10;}</code></pre>

接收器向请求者发出可选的通知，告知任务状态已经改变。 接收人无须发出这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the receiver to the requestor, informing them that a task's status has changed. Receivers are not required to send these notifications.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/任务/状况”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/tasks/status"</p></details>

params: TaskStatusNotificationParams

### `TaskStatusNotificationParams`

*typescript*

<pre v-pre><code>TaskStatusNotificationParams: NotificationParams &amp; Task</code></pre>

a `notifications/tasks/status` 通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;notifications/tasks/status&#96; notification.</p></details>

## `notifications/message`

### `LoggingMessageNotification`

*typescript*

<pre v-pre><code>interface LoggingMessageNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/message";&#10;  params: LoggingMessageNotificationParams;&#10;}</code></pre>

JSONRPCNotization 日志消息从服务器传递给客户端。 如果客户端没有发送日志/设置Level请求，服务器 可以 决定自动发送哪些消息。

<details class="mcp-en"><summary>英文对照</summary><p>JSONRPCNotification of a log message passed from server to client. If no logging/setLevel request has been sent from the client, the server MAY decide which messages to send automatically.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/信息”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/message"</p></details>

params: LoggingMessageNotificationParams

### `LoggingMessageNotificationParams`

*typescript*

<pre v-pre><code>interface LoggingMessageNotificationParams {&#10;  _meta?: { [key: string]: unknown };&#10;  level: LoggingLevel;&#10;  logger?: string;&#10;  data: unknown;&#10;}</code></pre>

a `notifications/message` 通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;notifications/message&#96; notification.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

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

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/进展”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/progress"</p></details>

params: ProgressNotificationParams

### `ProgressNotificationParams`

*typescript*

<pre v-pre><code>interface ProgressNotificationParams {&#10;  _meta?: { [key: string]: unknown };&#10;  progressToken: ProgressToken;&#10;  progress: number;&#10;  total?: number;&#10;  message?: string;&#10;}</code></pre>

a `notifications/progress` 通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;notifications/progress&#96; notification.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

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

服务器向客户端发送的可选通知，告知其提供的提示列表已经更改。 服务器可以不事先从客户端订阅而发布此信息。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of prompts it offers has changed. This may be issued by servers without any previous subscription from the client.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/即时/列表\_已更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/prompts/list_changed"</p></details>

params?: NotificationParams

## `notifications/resources/list_changed`

### `ResourceListChangedNotification`

*typescript*

<pre v-pre><code>interface ResourceListChangedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/resources/list_changed";&#10;  params?: NotificationParams;&#10;}</code></pre>

服务器向客户端发送的可选通知，告知其可以读取的资源列表已经更改。 服务器可以不事先从客户端订阅而发布此信息。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of resources it can read from has changed. This may be issued by servers without any previous subscription from the client.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/资源/列表\_已更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/resources/list_changed"</p></details>

params?: NotificationParams

## `notifications/resources/updated`

### `ResourceUpdatedNotification`

*typescript*

<pre v-pre><code>interface ResourceUpdatedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/resources/updated";&#10;  params: ResourceUpdatedNotificationParams;&#10;}</code></pre>

服务器向客户端发送通知，告知某资源已经改变，可能需要再次阅读。 只有在客户端以前发送过资源/订阅请求时才应发送此函。

<details class="mcp-en"><summary>英文对照</summary><p>A notification from the server to the client, informing it that a resource has changed and may need to be read again. This should only be sent if the client previously sent a resources/subscribe request.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/资源/更新”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/resources/updated"</p></details>

params: ResourceUpdatedNotificationParams

### `ResourceUpdatedNotificationParams`

*typescript*

<pre v-pre><code>interface ResourceUpdatedNotificationParams {&#10;  _meta?: { [key: string]: unknown };&#10;  uri: string;&#10;}</code></pre>

a `notifications/resources/updated` 通知的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;notifications/resources/updated&#96; notification.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

uri: string

更新的资源的 URI。 这也许是客户实际订阅的次资源。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource that has been updated. This might be a sub-resource of the one that the client actually subscribed to.</p></details>

## `notifications/roots/list_changed`

### `RootsListChangedNotification`

*typescript*

<pre v-pre><code>interface RootsListChangedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/roots/list_changed";&#10;  params?: NotificationParams;&#10;}</code></pre>

客户端向服务器发出通知，告知其根列表已经更改。 客户端在添加、删除或修改任何根时，均应发出这一通知。 然后服务器应该使用 ListRoots 请求请求请求更新根列表。

<details class="mcp-en"><summary>英文对照</summary><p>A notification from the client to the server, informing it that the list of roots has changed. This notification should be sent whenever the client adds, removes, or modifies any root. The server should then request an updated list of roots using the ListRootsRequest.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/基础/列表\_已更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/roots/list_changed"</p></details>

params?: NotificationParams

## `notifications/tools/list_changed`

### `ToolListChangedNotification`

*typescript*

<pre v-pre><code>interface ToolListChangedNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/tools/list_changed";&#10;  params?: NotificationParams;&#10;}</code></pre>

服务器向客户端发送可选通知，告知其提供的工具清单已经改变。 服务器可以不事先从客户端订阅而发布此信息。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of tools it offers has changed. This may be issued by servers without any previous subscription from the client.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/工具/列表\_更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/tools/list_changed"</p></details>

params?: NotificationParams

## `notifications/elicitation/complete`

### `ElicitationCompleteNotification`

*typescript*

<pre v-pre><code>interface ElicitationCompleteNotification {&#10;  jsonrpc: "2.0";&#10;  method: "notifications/elicitation/complete";&#10;  params: { elicitationId: string };&#10;}</code></pre>

服务器向客户端发送可选通知，告知其完成带外引出请求。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it of a completion of a out-of-band elicitation request.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

方法：“通知/删除/完成”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/elicitation/complete"</p></details>

参数：&\#123; 引出式Id: 字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; elicitationId: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

elicitationId: string

完成的诱导的识别

<details class="mcp-en"><summary>英文对照</summary><p>The ID of the elicitation that completed.</p></details>

## `ping`

### `PingRequest`

*typescript*

<pre v-pre><code>interface PingRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "ping";&#10;  params?: RequestParams;&#10;}</code></pre>

由服务器或客户端发布的一个ping，以检查对方是否还活着。 接收器必须迅速响应，否则可能断开。

<details class="mcp-en"><summary>英文对照</summary><p>A ping, issued by either the server or the client, to check that the other party is still alive. The receiver must promptly respond, or else may be disconnected.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法："平"

<details class="mcp-en"><summary>英文对照</summary><p>method: "ping"</p></details>

params?: RequestParams

## `tasks`

### `CreateTaskResult`

*typescript*

<pre v-pre><code>interface CreateTaskResult {&#10;  _meta?: { [key: string]: unknown };&#10;  task: Task;&#10;  [key: string]: unknown;&#10;}</code></pre>

对任务要求的回应。

<details class="mcp-en"><summary>英文对照</summary><p>A response to a task-augmented request.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

task: Task

### `RelatedTaskMetadata`

*typescript*

<pre v-pre><code>interface RelatedTaskMetadata {&#10;  taskId: string;&#10;}</code></pre>

将消息与任务连接的元数据。 将此包含在键下 `_meta` 字段 `io.modelcontextprotocol/related-task` .

<details class="mcp-en"><summary>英文对照</summary><p>Metadata for associating messages with a task. Include this in the &#96;_meta&#96; field under the key &#96;io.modelcontextprotocol/related-task&#96;.</p></details>

taskId: string

任务标识符此消息相关。

<details class="mcp-en"><summary>英文对照</summary><p>The task identifier this message is associated with.</p></details>

### `Task`

*typescript*

<pre v-pre><code>interface Task {&#10;  taskId: string;&#10;  status: TaskStatus;&#10;  statusMessage?: string;&#10;  createdAt: string;&#10;  lastUpdatedAt: string;&#10;  ttl: number | null;&#10;  pollInterval?: number;&#10;}</code></pre>

与任务相关的数据。

<details class="mcp-en"><summary>英文对照</summary><p>Data associated with a task.</p></details>

taskId: string

任务标识符。

<details class="mcp-en"><summary>英文对照</summary><p>The task identifier.</p></details>

status: TaskStatus

当前任务状态。

<details class="mcp-en"><summary>英文对照</summary><p>Current task state.</p></details>

statusMessage?: string

可选的可读消息描述当前任务状态。 这可以为任何地位提供背景，包括：

<details class="mcp-en"><summary>英文对照</summary><p>Optional human-readable message describing the current task state. This can provide context for any status, including:</p></details>

取消状态的原因

<details class="mcp-en"><summary>英文对照</summary><p>Reasons for "cancelled" status</p></details>

“ 已完成” 状态摘要

<details class="mcp-en"><summary>英文对照</summary><p>Summaries for "completed" status</p></details>

诊断信息，用于“失败”状态(例如错误细节，出错是什么)

<details class="mcp-en"><summary>英文对照</summary><p>Diagnostic information for "failed" status (e.g., error details, what went wrong)</p></details>

createdAt: string

任务创建时的ISO 8601倍贴。

<details class="mcp-en"><summary>英文对照</summary><p>ISO 8601 timestamp when the task was created.</p></details>

lastUpdatedAt: string

ISO 8601 最后一次更新任务时的乘数戳。

<details class="mcp-en"><summary>英文对照</summary><p>ISO 8601 timestamp when the task was last updated.</p></details>

ttl: 数字 QQ 无效

<details class="mcp-en"><summary>英文对照</summary><p>ttl: number | null</p></details>

从创建时算起的实际保留期限为毫秒，无限制无效。

<details class="mcp-en"><summary>英文对照</summary><p>Actual retention duration from creation in milliseconds, null for unlimited.</p></details>

pollInterval?: number

建议的投票间隔数以毫秒计。

<details class="mcp-en"><summary>英文对照</summary><p>Suggested polling interval in milliseconds.</p></details>

### `TaskMetadata`

*typescript*

<pre v-pre><code>interface TaskMetadata {&#10;  ttl?: number;&#10;}</code></pre>

用于任务执行请求的元数据。 将此包含在请求参数的 `task` 字段中。

<details class="mcp-en"><summary>英文对照</summary><p>Metadata for augmenting a request with task execution. Include this in the &#96;task&#96; field of the request parameters.</p></details>

ttl?: number

请求持续时间以毫秒计，以保留创建时的任务。

<details class="mcp-en"><summary>英文对照</summary><p>Requested duration in milliseconds to retain task from creation.</p></details>

### `TaskStatus`

*typescript*

<pre v-pre><code>TaskStatus: "working" | "input_required" | "completed" | "failed" | "cancelled"</code></pre>

任务状态。

<details class="mcp-en"><summary>英文对照</summary><p>The status of a task.</p></details>

## `tasks/get`

### `GetTaskRequest`

*typescript*

<pre v-pre><code>interface GetTaskRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "tasks/get";&#10;  params: { taskId: string };&#10;}</code></pre>

请求获取任务状态。

<details class="mcp-en"><summary>英文对照</summary><p>A request to retrieve the state of a task.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“任务/获取”

<details class="mcp-en"><summary>英文对照</summary><p>method: "tasks/get"</p></details>

参数：&\#123;任务ID: 字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; taskId: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

taskId: string

要查询的任务标识符。

<details class="mcp-en"><summary>英文对照</summary><p>The task identifier to query.</p></details>

### `GetTaskResult`

*typescript*

<pre v-pre><code>GetTaskResult: Result &amp; Task</code></pre>

对任务/请求的响应。

<details class="mcp-en"><summary>英文对照</summary><p>The response to a tasks/get request.</p></details>

## `tasks/result`

### `GetTaskPayloadRequest`

*typescript*

<pre v-pre><code>interface GetTaskPayloadRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "tasks/result";&#10;  params: { taskId: string };&#10;}</code></pre>

要求检索已完成任务的结果。

<details class="mcp-en"><summary>英文对照</summary><p>A request to retrieve the result of a completed task.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“任务/结果”

<details class="mcp-en"><summary>英文对照</summary><p>method: "tasks/result"</p></details>

参数：&\#123;任务ID: 字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; taskId: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

taskId: string

任务标识符以获取结果。

<details class="mcp-en"><summary>英文对照</summary><p>The task identifier to retrieve results for.</p></details>

### `GetTaskPayloadResult`

*typescript*

<pre v-pre><code>interface GetTaskPayloadResult {&#10;  _meta?: { [key: string]: unknown };&#10;  [key: string]: unknown;&#10;}</code></pre>

对任务/结果要求的回应。 结构与原始请求的结果类型相符。 例如，一个工具/调用任务将返回CallTooResult结构。

<details class="mcp-en"><summary>英文对照</summary><p>The response to a tasks/result request. The structure matches the result type of the original request. For example, a tools/call task would return the CallToolResult structure.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

## `tasks/list`

### `ListTasksRequest`

*typescript*

<pre v-pre><code>interface ListTasksRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  params?: PaginatedRequestParams;&#10;  method: "tasks/list";&#10;}</code></pre>

请求获取任务列表。

<details class="mcp-en"><summary>英文对照</summary><p>A request to retrieve a list of tasks.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

params?: PaginatedRequestParams

方法：“任务/列表”

<details class="mcp-en"><summary>英文对照</summary><p>method: "tasks/list"</p></details>

### `ListTasksResult`

*typescript*

<pre v-pre><code>interface ListTasksResult {&#10;  _meta?: { [key: string]: unknown };&#10;  nextCursor?: string;&#10;  tasks: Task[];&#10;  [key: string]: unknown;&#10;}</code></pre>

对任务/清单请求的回应。

<details class="mcp-en"><summary>英文对照</summary><p>The response to a tasks/list request.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

nextCursor?: string

代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details>

tasks: Task\[\]

## `tasks/cancel`

### `CancelTaskRequest`

*typescript*

<pre v-pre><code>interface CancelTaskRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "tasks/cancel";&#10;  params: { taskId: string };&#10;}</code></pre>

请求取消任务。

<details class="mcp-en"><summary>英文对照</summary><p>A request to cancel a task.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“任务/任务”

<details class="mcp-en"><summary>英文对照</summary><p>method: "tasks/cancel"</p></details>

参数：&\#123;任务ID: 字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; taskId: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

taskId: string

要取消的任务标识符。

<details class="mcp-en"><summary>英文对照</summary><p>The task identifier to cancel.</p></details>

### `CancelTaskResult`

*typescript*

<pre v-pre><code>CancelTaskResult: Result &amp; Task</code></pre>

对任务/取消请求的回应。

<details class="mcp-en"><summary>英文对照</summary><p>The response to a tasks/cancel request.</p></details>

## `prompts/get`

### `GetPromptRequest`

*typescript*

<pre v-pre><code>interface GetPromptRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "prompts/get";&#10;  params: GetPromptRequestParams;&#10;}</code></pre>

客户端用来获取服务器提供的提示。

<details class="mcp-en"><summary>英文对照</summary><p>Used by the client to get a prompt provided by the server.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 瞬间/ 秒”

<details class="mcp-en"><summary>英文对照</summary><p>method: "prompts/get"</p></details>

params: GetPromptRequestParams

### `GetPromptRequestParams`

*typescript*

<pre v-pre><code>interface GetPromptRequestParams {&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  name: string;&#10;  arguments?: { [key: string]: string };&#10;}</code></pre>

a `prompts/get` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;prompts/get&#96; request.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

name: string

即时或即时模板的名称。

<details class="mcp-en"><summary>英文对照</summary><p>The name of the prompt or prompt template.</p></details>

参数 ?: &\#123; \[关键词：字符串\]:string &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>arguments?: &#123; [key: string]: string &#125;</p></details>

用来诱导催眠的争论。

<details class="mcp-en"><summary>英文对照</summary><p>Arguments to use for templating the prompt.</p></details>

### `GetPromptResult`

*typescript*

<pre v-pre><code>interface GetPromptResult {&#10;  _meta?: { [key: string]: unknown };&#10;  description?: string;&#10;  messages: PromptMessage[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器对客户端的提示/获取请求的回应。

<details class="mcp-en"><summary>英文对照</summary><p>The server's response to a prompts/get request from the client.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

description?: string

提示的可选描述。

<details class="mcp-en"><summary>英文对照</summary><p>An optional description for the prompt.</p></details>

messages: PromptMessage\[\]

### `PromptMessage`

*typescript*

<pre v-pre><code>interface PromptMessage {&#10;  role: Role;&#10;  content: ContentBlock;&#10;}</code></pre>

描述作为提示的一部分返回的消息。

<details class="mcp-en"><summary>英文对照</summary><p>Describes a message returned as part of a prompt.</p></details>

这与 `SamplingMessage` 相似，但也支持嵌入来自 MCP 服务器的资源。

<details class="mcp-en"><summary>英文对照</summary><p>This is similar to &#96;SamplingMessage&#96;, but also supports the embedding of resources from the MCP server.</p></details>

role: Role

content: ContentBlock

## `prompts/list`

### `ListPromptsRequest`

*typescript*

<pre v-pre><code>interface ListPromptsRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  params?: PaginatedRequestParams;&#10;  method: "prompts/list";&#10;}</code></pre>

客户端发送请求服务器拥有的提示和提示模板列表。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of prompts and prompt templates the server has.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

params?: PaginatedRequestParams

方法：“ 瞬间/ 列表 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "prompts/list"</p></details>

### `ListPromptsResult`

*typescript*

<pre v-pre><code>interface ListPromptsResult {&#10;  _meta?: { [key: string]: unknown };&#10;  nextCursor?: string;&#10;  prompts: Prompt[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器对客户端的提示/列表请求的回应。

<details class="mcp-en"><summary>英文对照</summary><p>The server's response to a prompts/list request from the client.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

nextCursor?: string

代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details>

prompts: Prompt\[\]

### `Prompt`

*typescript*

<pre v-pre><code>interface Prompt {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  description?: string;&#10;  arguments?: PromptArgument[];&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

服务器提供的即时或即时模板。

<details class="mcp-en"><summary>英文对照</summary><p>A prompt or prompt template that the server offers.</p></details>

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

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

### `PromptArgument`

*typescript*

<pre v-pre><code>interface PromptArgument {&#10;  name: string;&#10;  title?: string;&#10;  description?: string;&#10;  required?: boolean;&#10;}</code></pre>

描述一个可以被一个提示接受的论据。

<details class="mcp-en"><summary>英文对照</summary><p>Describes an argument that a prompt can accept.</p></details>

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

<pre v-pre><code>interface ListResourcesRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  params?: PaginatedRequestParams;&#10;  method: "resources/list";&#10;}</code></pre>

客户端发送请求服务器拥有的资源列表。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of resources the server has.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

params?: PaginatedRequestParams

方法：“资源/清单”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/list"</p></details>

### `ListResourcesResult`

*typescript*

<pre v-pre><code>interface ListResourcesResult {&#10;  _meta?: { [key: string]: unknown };&#10;  nextCursor?: string;&#10;  resources: Resource[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器对客户端的资源/列表请求的回应。

<details class="mcp-en"><summary>英文对照</summary><p>The server's response to a resources/list request from the client.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

nextCursor?: string

代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details>

resources: Resource\[\]

### `Resource`

*typescript*

<pre v-pre><code>interface Resource {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  uri: string;&#10;  description?: string;&#10;  mimeType?: string;&#10;  annotations?: Annotations;&#10;  size?: number;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

服务器能够读取的已知资源。

<details class="mcp-en"><summary>英文对照</summary><p>A known resource that the server is capable of reading.</p></details>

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

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

## `resources/read`

### `ReadResourceRequest`

*typescript*

<pre v-pre><code>interface ReadResourceRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "resources/read";&#10;  params: ReadResourceRequestParams;&#10;}</code></pre>

从客户端发送到服务器，读取特定资源URI.

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to the server, to read a specific resource URI.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 资源/ 读取 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/read"</p></details>

params: ReadResourceRequestParams

### `ReadResourceRequestParams`

*typescript*

<pre v-pre><code>interface ReadResourceRequestParams {&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  uri: string;&#10;}</code></pre>

a `resources/read` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;resources/read&#96; request.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

uri: string

资源URI. URI可以使用任何协议;它取决于服务器如何解释。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource. The URI can use any protocol; it is up to the server how to interpret it.</p></details>

### `ReadResourceResult`

*typescript*

<pre v-pre><code>interface ReadResourceResult {&#10;  _meta?: { [key: string]: unknown };&#10;  contents: (TextResourceContents | BlobResourceContents)[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器对客户端提出的资源/阅读请求的回应。

<details class="mcp-en"><summary>英文对照</summary><p>The server's response to a resources/read request from the client.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

内容：(电文资源 QQ BlobResourcents) \[\]

<details class="mcp-en"><summary>英文对照</summary><p>contents: (TextResourceContents | BlobResourceContents)[]</p></details>

## `resources/subscribe`

### `SubscribeRequest`

*typescript*

<pre v-pre><code>interface SubscribeRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "resources/subscribe";&#10;  params: SubscribeRequestParams;&#10;}</code></pre>

客户端发送到服务器中，当特定资源改变时，请求资源/ 更新通知。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request resources/updated notifications from the server whenever a particular resource changes.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 资源/订阅”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/subscribe"</p></details>

params: SubscribeRequestParams

### `SubscribeRequestParams`

*typescript*

<pre v-pre><code>interface SubscribeRequestParams {&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  uri: string;&#10;}</code></pre>

a `resources/subscribe` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;resources/subscribe&#96; request.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

uri: string

资源URI. URI可以使用任何协议;它取决于服务器如何解释。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource. The URI can use any protocol; it is up to the server how to interpret it.</p></details>

## `resources/templates/list`

### `ListResourceTemplatesRequest`

*typescript*

<pre v-pre><code>interface ListResourceTemplatesRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  params?: PaginatedRequestParams;&#10;  method: "resources/templates/list";&#10;}</code></pre>

客户端发送请求服务器拥有的资源模板列表。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of resource templates the server has.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

params?: PaginatedRequestParams

方法：“资源/电价/列表”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/templates/list"</p></details>

### `ListResourceTemplatesResult`

*typescript*

<pre v-pre><code>interface ListResourceTemplatesResult {&#10;  _meta?: { [key: string]: unknown };&#10;  nextCursor?: string;&#10;  resourceTemplates: ResourceTemplate[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器对客户端提出的资源/templades/列表请求的响应。

<details class="mcp-en"><summary>英文对照</summary><p>The server's response to a resources/templates/list request from the client.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

nextCursor?: string

代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details>

resourceTemplates: ResourceTemplate\[\]

### `ResourceTemplate`

*typescript*

<pre v-pre><code>interface ResourceTemplate {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  uriTemplate: string;&#10;  description?: string;&#10;  mimeType?: string;&#10;  annotations?: Annotations;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

服务器上可用的资源模板描述。

<details class="mcp-en"><summary>英文对照</summary><p>A template description for resources available on the server.</p></details>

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

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

## `resources/unsubscribe`

### `UnsubscribeRequest`

*typescript*

<pre v-pre><code>interface UnsubscribeRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "resources/unsubscribe";&#10;  params: UnsubscribeRequestParams;&#10;}</code></pre>

客户端发送请求服务器取消资源/更新通知。 这应遵照先前的资源/订阅请求。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request cancellation of resources/updated notifications from the server. This should follow a previous resources/subscribe request.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 资源/ 用户”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/unsubscribe"</p></details>

params: UnsubscribeRequestParams

### `UnsubscribeRequestParams`

*typescript*

<pre v-pre><code>interface UnsubscribeRequestParams {&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  uri: string;&#10;}</code></pre>

a `resources/unsubscribe` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;resources/unsubscribe&#96; request.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

uri: string

资源URI. URI可以使用任何协议;它取决于服务器如何解释。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource. The URI can use any protocol; it is up to the server how to interpret it.</p></details>

## `roots/list`

### `ListRootsRequest`

*typescript*

<pre v-pre><code>interface ListRootsRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "roots/list";&#10;  params?: RequestParams;&#10;}</code></pre>

从服务器发送请求客户端提供根 URI 列表。 根允许服务器请求特定的目录或文件操作。 根的一个常见例子是提供一套服务器应运行的寄存器或目录。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the server to request a list of root URIs from the client. Roots allow servers to ask for specific directories or files to operate on. A common example for roots is providing a set of repositories or directories a server should operate on.</p></details>

通常当服务器需要了解文件系统结构或访问客户端有权限读取的特定位置时，会使用这个请求。

<details class="mcp-en"><summary>英文对照</summary><p>This request is typically used when the server needs to understand the file system structure or access specific locations that the client has permission to read from.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 根/ 列表 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "roots/list"</p></details>

params?: RequestParams

### `ListRootsResult`

*typescript*

<pre v-pre><code>interface ListRootsResult {&#10;  _meta?: { [key: string]: unknown };&#10;  roots: Root[];&#10;  [key: string]: unknown;&#10;}</code></pre>

客户端对服务器的根/列表请求的回应。 这个结果包含一个Root对象的数组，每个代表一个根目录或服务器可以操作的文件。

<details class="mcp-en"><summary>英文对照</summary><p>The client's response to a roots/list request from the server. This result contains an array of Root objects, each representing a root directory or file that the server can operate on.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

roots: Root\[\]

### `Root`

*typescript*

<pre v-pre><code>interface Root {&#10;  uri: string;&#10;  name?: string;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

代表服务器可以操作的根目录或文件。

<details class="mcp-en"><summary>英文对照</summary><p>Represents a root directory or file that the server can operate on.</p></details>

uri: string

URI识别根。 这一点必须从文件( =) 开始。 在未来版本的协议中，这种限制可能会放宽，以允许其他URI计划。

<details class="mcp-en"><summary>英文对照</summary><p>The URI identifying the root. This must start with file:// for now. This restriction may be relaxed in future versions of the protocol to allow other URI schemes.</p></details>

name?: string

根的可选名称。 这可用于为根提供人可读的标识符，这可能有助于显示目的或用于在应用程序其他部分引用根。

<details class="mcp-en"><summary>英文对照</summary><p>An optional name for the root. This can be used to provide a human-readable identifier for the root, which may be useful for display purposes or for referencing the root in other parts of the application.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

## `sampling/createMessage`

### `CreateMessageRequest`

*typescript*

<pre v-pre><code>interface CreateMessageRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "sampling/createMessage";&#10;  params: CreateMessageRequestParams;&#10;}</code></pre>

服务器请求通过客户端对 LLM 进行样本。 客户对选择哪种模式有充分的酌处权。 客户在开始采样前还应当告知用户，以便他们检查请求(人环)，并决定是否批准请求。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the server to sample an LLM via the client. The client has full discretion over which model to select. The client should also inform the user before beginning sampling, to allow them to inspect the request (human in the loop) and decide whether to approve it.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法：“ 采样/ 创建Message ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "sampling/createMessage"</p></details>

params: CreateMessageRequestParams

### `CreateMessageRequestParams`

*typescript*

<pre v-pre><code>interface CreateMessageRequestParams {&#10;  task?: TaskMetadata;&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  messages: SamplingMessage[];&#10;  modelPreferences?: ModelPreferences;&#10;  systemPrompt?: string;&#10;  includeContext?: "none" | "thisServer" | "allServers";&#10;  temperature?: number;&#10;  maxTokens: number;&#10;  stopSequences?: string[];&#10;  metadata?: object;&#10;  tools?: Tool[];&#10;  toolChoice?: ToolChoice;&#10;}</code></pre>

a `sampling/createMessage` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;sampling/createMessage&#96; request.</p></details>

task?: TaskMetadata

如果指定，调用者请求为此项请求执行任务。 NAME OF TRANSLATORS 请求将立即返回 CreatTaskResult，并且实际结果可以通过任务/结果在稍后检索。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting task-augmented execution for this request. The request will return a CreateTaskResult immediately, and the actual result can be retrieved later via tasks/result.</p></details>

任务增强要经过能力谈判——接收者 必须 宣布支持任务增强能力中的特定请求类型。

<details class="mcp-en"><summary>英文对照</summary><p>Task augmentation is subject to capability negotiation - receivers MUST declare support for task augmentation of specific request types in their capabilities.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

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

默认是"无". 价值"本役"和"全役"均被软化。 服务器 应该 只有在客户端宣布客户端Capabilitys.sampling.context时才使用这些值。 这些值可能在未来的光谱释放中被删除。

<details class="mcp-en"><summary>英文对照</summary><p>Default is "none". Values "thisServer" and "allServers" are soft-deprecated. Servers SHOULD only use these values if the client declares ClientCapabilities.sampling.context. These values may be removed in future spec releases.</p></details>

temperature?: number

maxTokens: number

请求的样本代号最大数量(以防止离家完成).

<details class="mcp-en"><summary>英文对照</summary><p>The requested maximum number of tokens to sample (to prevent runaway completions).</p></details>

客户 可以 选择比要求的最高点少抽一些的符号。

<details class="mcp-en"><summary>英文对照</summary><p>The client MAY choose to sample fewer tokens than the requested maximum.</p></details>

停止顺序 ?: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>stopSequences?: string[]</p></details>

元数据 ?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>metadata?: object</p></details>

可选元数据通过LLM提供者。 此元数据的格式是针对提供者的。

<details class="mcp-en"><summary>英文对照</summary><p>Optional metadata to pass through to the LLM provider. The format of this metadata is provider-specific.</p></details>

tools?: Tool\[\]

模型在生成时可能使用的工具。 客户端 必须 如果提供此字段，则返回错误，但客户端 Capability. sampling.tools不声明。

<details class="mcp-en"><summary>英文对照</summary><p>Tools that the model may use during generation. The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared.</p></details>

toolChoice?: ToolChoice

控制模型如何使用工具。 客户端 必须 如果提供此字段，则返回错误，但客户端 Capability. sampling.tools不声明。 默认是 `{ mode: "auto" }` .

<details class="mcp-en"><summary>英文对照</summary><p>Controls how the model uses tools. The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared. Default is &#96;&#123; mode: "auto" &#125;&#96;.</p></details>

### `CreateMessageResult`

*typescript*

<pre v-pre><code>interface CreateMessageResult {&#10;  _meta?: { [key: string]: unknown };&#10;  model: string;&#10;  stopReason?: string;&#10;  role: Role;&#10;  content: SamplingMessageContentBlock | SamplingMessageContentBlock[];&#10;  [key: string]: unknown;&#10;}</code></pre>

客户端对服务器提出的采样/创建Message请求的回应。 客户端在返回被抽查的信息之前应当告知用户，让他们检查响应(在循环中的人)，并决定是否允许服务器看到。

<details class="mcp-en"><summary>英文对照</summary><p>The client's response to a sampling/createMessage request from the server. The client should inform the user before returning the sampled message, to allow them to inspect the response (human in the loop) and decide whether to allow the server to see it.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

model: string

生成消息的模型名称。

<details class="mcp-en"><summary>英文对照</summary><p>The name of the model that generated the message.</p></details>

stopReason?: string

采样停止的原因，如果知道的话。

<details class="mcp-en"><summary>英文对照</summary><p>The reason why sampling stopped, if known.</p></details>

标准值：

<details class="mcp-en"><summary>英文对照</summary><p>Standard values:</p></details>

"末日":助手轮到的自然结束

<details class="mcp-en"><summary>英文对照</summary><p>"endTurn": Natural end of the assistant's turn</p></details>

"停止序列":遇到停止序列

<details class="mcp-en"><summary>英文对照</summary><p>"stopSequence": A stop sequence was encountered</p></details>

"最大托肯斯":达到了最大符号限制

<details class="mcp-en"><summary>英文对照</summary><p>"maxTokens": Maximum token limit was reached</p></details>

"工具使用":模型想要使用一个或多个工具

<details class="mcp-en"><summary>英文对照</summary><p>"toolUse": The model wants to use one or more tools</p></details>

此字段是一个开放字符串，允许有特定提供者的停止原因。

<details class="mcp-en"><summary>英文对照</summary><p>This field is an open string to allow for provider-specific stop reasons.</p></details>

role: Role

内容：抽样Message ContentBlock 抽样Message ContentBlock\[\]

<details class="mcp-en"><summary>英文对照</summary><p>content: SamplingMessageContentBlock | SamplingMessageContentBlock[]</p></details>

### `ModelHint`

*typescript*

<pre v-pre><code>interface ModelHint {&#10;  name?: string;&#10;}</code></pre>

用于模型选择的提示。

<details class="mcp-en"><summary>英文对照</summary><p>Hints to use for model selection.</p></details>

这里未声明的密钥目前被 spec 忽略，由客户端解释。

<details class="mcp-en"><summary>英文对照</summary><p>Keys not declared here are currently left unspecified by the spec and are up to the client to interpret.</p></details>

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

<pre v-pre><code>interface SamplingMessage {&#10;  role: Role;&#10;  content: SamplingMessageContentBlock | SamplingMessageContentBlock[];&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

描述向液态气压推进器发送或从该设备收到的电文。

<details class="mcp-en"><summary>英文对照</summary><p>Describes a message issued to or received from an LLM API.</p></details>

role: Role

内容：抽样Message ContentBlock 抽样Message ContentBlock\[\]

<details class="mcp-en"><summary>英文对照</summary><p>content: SamplingMessageContentBlock | SamplingMessageContentBlock[]</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

### `SamplingMessageContentBlock`

*typescript*

<pre v-pre><code>SamplingMessageContentBlock:&#10;  | TextContent&#10;  | ImageContent&#10;  | AudioContent&#10;  | ToolUseContent&#10;  | ToolResultContent</code></pre>

### `ToolChoice`

*typescript*

<pre v-pre><code>interface ToolChoice {&#10;  mode?: "none" | "required" | "auto";&#10;}</code></pre>

用于采样请求的控制工具选择行为。

<details class="mcp-en"><summary>英文对照</summary><p>Controls tool selection behavior for sampling requests.</p></details>

模式?:“无” +“需要” +“自动”

<details class="mcp-en"><summary>英文对照</summary><p>mode?: "none" | "required" | "auto"</p></details>

控制工具使用模型的能力：

<details class="mcp-en"><summary>英文对照</summary><p>Controls the tool use ability of the model:</p></details>

"自动":模型决定是否使用工具(默认)

<details class="mcp-en"><summary>英文对照</summary><p>"auto": Model decides whether to use tools (default)</p></details>

"需要":型号 必须 在完成前至少使用一个工具

<details class="mcp-en"><summary>英文对照</summary><p>"required": Model MUST use at least one tool before completing</p></details>

"无":型号 不得 使用任何工具

<details class="mcp-en"><summary>英文对照</summary><p>"none": Model MUST NOT use any tools</p></details>

### `ToolResultContent`

*typescript*

<pre v-pre><code>interface ToolResultContent {&#10;  type: "tool_result";&#10;  toolUseId: string;&#10;  content: ContentBlock[];&#10;  structuredContent?: { [key: string]: unknown };&#10;  isError?: boolean;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

工具使用的结果，由用户提供回助手。

<details class="mcp-en"><summary>英文对照</summary><p>The result of a tool use, provided by the user back to the assistant.</p></details>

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

结构连接 ?: &\#123; \[关键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>structuredContent?: &#123; [key: string]: unknown &#125;</p></details>

可选的结构结果对象。

<details class="mcp-en"><summary>英文对照</summary><p>An optional structured result object.</p></details>

如果工具定义了输出Schema，则此 应该 符合该设置。

<details class="mcp-en"><summary>英文对照</summary><p>If the tool defined an outputSchema, this SHOULD conform to that schema.</p></details>

isError?: boolean

工具使用是否导致错误。

<details class="mcp-en"><summary>英文对照</summary><p>Whether the tool use resulted in an error.</p></details>

如果为真，则内容通常会描述所发生的错误。 默认：假

<details class="mcp-en"><summary>英文对照</summary><p>If true, the content typically describes the error that occurred. Default: false</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

关于工具结果的可选元数据。 客户端 应该 在将工具结果写入后续的采样请求时保留此字段，以允许缓存优化。

<details class="mcp-en"><summary>英文对照</summary><p>Optional metadata about the tool result. Clients SHOULD preserve this field when including tool results in subsequent sampling requests to enable caching optimizations.</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

### `ToolUseContent`

*typescript*

<pre v-pre><code>interface ToolUseContent {&#10;  type: "tool_use";&#10;  id: string;&#10;  name: string;&#10;  input: { [key: string]: unknown };&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

助理请求调用工具。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the assistant to call a tool.</p></details>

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

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

关于工具使用的可选元数据。 客户端 应该 在后续的采样请求中包含工具使用以允许缓存优化时，保留此字段。

<details class="mcp-en"><summary>英文对照</summary><p>Optional metadata about the tool use. Clients SHOULD preserve this field when including tool uses in subsequent sampling requests to enable caching optimizations.</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

## `tools/call`

### `CallToolRequest`

*typescript*

<pre v-pre><code>interface CallToolRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  method: "tools/call";&#10;  params: CallToolRequestParams;&#10;}</code></pre>

客户端用来引用服务器提供的工具。

<details class="mcp-en"><summary>英文对照</summary><p>Used by the client to invoke a tool provided by the server.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

方法："工具/调用"

<details class="mcp-en"><summary>英文对照</summary><p>method: "tools/call"</p></details>

params: CallToolRequestParams

### `CallToolRequestParams`

*typescript*

<pre v-pre><code>interface CallToolRequestParams {&#10;  task?: TaskMetadata;&#10;  _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;  name: string;&#10;  arguments?: { [key: string]: unknown };&#10;}</code></pre>

a `tools/call` 请求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>Parameters for a &#96;tools/call&#96; request.</p></details>

task?: TaskMetadata

如果指定，调用者请求为此项请求执行任务。 NAME OF TRANSLATORS 请求将立即返回 CreatTaskResult，并且实际结果可以通过任务/结果在稍后检索。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting task-augmented execution for this request. The request will return a CreateTaskResult immediately, and the actual result can be retrieved later via tasks/result.</p></details>

任务增强要经过能力谈判——接收者 必须 宣布支持任务增强能力中的特定请求类型。

<details class="mcp-en"><summary>英文对照</summary><p>Task augmentation is subject to capability negotiation - receivers MUST declare support for task augmentation of specific request types in their capabilities.</p></details>

&\#123;meta &\#123; progress Token&\#125;: progress Token; \[关键词：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

name: string

工具的名称。

<details class="mcp-en"><summary>英文对照</summary><p>The name of the tool.</p></details>

参数 ?: &\#123; \[关键词：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>arguments?: &#123; [key: string]: unknown &#125;</p></details>

用于工具调用的辩论。

<details class="mcp-en"><summary>英文对照</summary><p>Arguments to use for the tool call.</p></details>

### `CallToolResult`

*typescript*

<pre v-pre><code>interface CallToolResult {&#10;  _meta?: { [key: string]: unknown };&#10;  content: ContentBlock[];&#10;  structuredContent?: { [key: string]: unknown };&#10;  isError?: boolean;&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器对工具调用的响应。

<details class="mcp-en"><summary>英文对照</summary><p>The server's response to a tool call.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

content: ContentBlock\[\]

代表工具调用无结构结果的内容对象列表。

<details class="mcp-en"><summary>英文对照</summary><p>A list of content objects that represent the unstructured result of the tool call.</p></details>

结构连接 ?: &\#123; \[关键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>structuredContent?: &#123; [key: string]: unknown &#125;</p></details>

一个可选的JSON对象，代表工具调用的结构化结果。

<details class="mcp-en"><summary>英文对照</summary><p>An optional JSON object that represents the structured result of the tool call.</p></details>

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

<pre v-pre><code>interface ListToolsRequest {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  params?: PaginatedRequestParams;&#10;  method: "tools/list";&#10;}</code></pre>

客户端发送到服务器所拥有工具列表中。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of tools the server has.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

params?: PaginatedRequestParams

方法：“ 工具/ 列表”

<details class="mcp-en"><summary>英文对照</summary><p>method: "tools/list"</p></details>

### `ListToolsResult`

*typescript*

<pre v-pre><code>interface ListToolsResult {&#10;  _meta?: { [key: string]: unknown };&#10;  nextCursor?: string;&#10;  tools: Tool[];&#10;  [key: string]: unknown;&#10;}</code></pre>

服务器对客户端提出的工具/列表请求的响应。

<details class="mcp-en"><summary>英文对照</summary><p>The server's response to a tools/list request from the client.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

nextCursor?: string

代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details>

tools: Tool\[\]

### `Tool`

*typescript*

<pre v-pre><code>interface Tool {&#10;  icons?: Icon[];&#10;  name: string;&#10;  title?: string;&#10;  description?: string;&#10;  inputSchema: {&#10;    $schema?: string;&#10;    type: "object";&#10;    properties?: { [key: string]: object };&#10;    required?: string[];&#10;  };&#10;  execution?: ToolExecution;&#10;  outputSchema?: {&#10;    $schema?: string;&#10;    type: "object";&#10;    properties?: { [key: string]: object };&#10;    required?: string[];&#10;  };&#10;  annotations?: ToolAnnotations;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

客户端可以调用的工具的定义。

<details class="mcp-en"><summary>英文对照</summary><p>Definition for a tool the client can call.</p></details>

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

输入Schema: &\#123; $schema?: 字符串; 类型：“对象”; 属性?: &\#123; \[关键：字符串\]: 对象&\#125;; 需要吗：字符串\[ \]; &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>inputSchema: &#123; $schema?: string; type: "object"; properties?: &#123; [key: string]: object &#125;; required?: string[]; &#125;</p></details>

A JSON Schema 对象定义工具的预期参数。

<details class="mcp-en"><summary>英文对照</summary><p>A JSON Schema object defining the expected parameters for the tool.</p></details>

execution?: ToolExecution

此工具与执行相关的属性。

<details class="mcp-en"><summary>英文对照</summary><p>Execution-related properties for this tool.</p></details>

输出Schema ?: &\#123; $schema ?: 字符串; 类型：“对象”; 属性：&\#123; \[关键：字符串\]: 对象&\#125;; 需要吗：字符串\[ \] ?

<details class="mcp-en"><summary>英文对照</summary><p>outputSchema?: &#123; $schema?: string; type: "object"; properties?: &#123; [key: string]: object &#125;; required?: string[]; &#125;</p></details>

一个可选 JSON Schema 对象定义工具输出的结构返回到一个CallTooLResult的结构化Content字段。

<details class="mcp-en"><summary>英文对照</summary><p>An optional JSON Schema object defining the structure of the tool's output returned in the structuredContent field of a CallToolResult.</p></details>

默认为 JSON Schema 2020-12，因为未提供明确的$schema. 目前限于类型：根位的"对象".

<details class="mcp-en"><summary>英文对照</summary><p>Defaults to JSON Schema 2020-12 when no explicit $schema is provided. Currently restricted to type: "object" at the root level.</p></details>

annotations?: ToolAnnotations

可选附加工具信息。

<details class="mcp-en"><summary>英文对照</summary><p>Optional additional tool information.</p></details>

显示名称优先顺序为：标题，注释。标题，然后是名称。

<details class="mcp-en"><summary>英文对照</summary><p>Display name precedence order is: title, annotations.title, then name.</p></details>

\_meta ?: &\#123; \[键：字符串\]: 未知。

<details class="mcp-en"><summary>英文对照</summary><p>_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

### `ToolAnnotations`

*typescript*

<pre v-pre><code>interface ToolAnnotations {&#10;  title?: string;&#10;  readOnlyHint?: boolean;&#10;  destructiveHint?: boolean;&#10;  idempotentHint?: boolean;&#10;  openWorldHint?: boolean;&#10;}</code></pre>

描述工具给客户端的附加属性。

<details class="mcp-en"><summary>英文对照</summary><p>Additional properties describing a Tool to clients.</p></details>

注：工具注释中的所有属性都是提示。 无法保证它们能提供对工具行为的忠实描述(包括描述性如 `title` ).

<details class="mcp-en"><summary>英文对照</summary><p>NOTE: all properties in ToolAnnotations are hints. They are not guaranteed to provide a faithful description of tool behavior (including descriptive properties like &#96;title&#96;).</p></details>

客户端绝不应当使用基于从不信任服务器收到的工具注释的决定。

<details class="mcp-en"><summary>英文对照</summary><p>Clients should never make tool use decisions based on ToolAnnotations received from untrusted servers.</p></details>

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

### `ToolExecution`

*typescript*

<pre v-pre><code>interface ToolExecution {&#10;  taskSupport?: "forbidden" | "optional" | "required";&#10;}</code></pre>

工具的执行属性。

<details class="mcp-en"><summary>英文对照</summary><p>Execution-related properties for a tool.</p></details>

任务支持：“ 禁止” QQ“可选的” QQ“ 需要的 ”

<details class="mcp-en"><summary>英文对照</summary><p>taskSupport?: "forbidden" | "optional" | "required"</p></details>

显示此工具是否支持任务执行。 这使客户能够通过投票任务系统处理长期运作。

<details class="mcp-en"><summary>英文对照</summary><p>Indicates whether this tool supports task-augmented execution. This allows clients to handle long-running operations through polling the task system.</p></details>

"禁止":工具不支持任务解除执行(缺席时默认)

<details class="mcp-en"><summary>英文对照</summary><p>"forbidden": Tool does not support task-augmented execution (default when absent)</p></details>

“可选”: 工具可能支持任务执行

<details class="mcp-en"><summary>英文对照</summary><p>"optional": Tool may support task-augmented execution</p></details>

"需要":工具需要任务强化执行

<details class="mcp-en"><summary>英文对照</summary><p>"required": Tool requires task-augmented execution</p></details>

默认："禁止"

<details class="mcp-en"><summary>英文对照</summary><p>Default: "forbidden"</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
