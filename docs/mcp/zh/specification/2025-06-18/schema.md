---
title: "数据结构参考（Schema）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 数据结构参考（Schema）

[译文目录](/mcp/official)　/　2025-06-18 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-06-18/schema.mdx)

> Schema Reference
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

## JSON-RPC

### `JSONRPCError`

*typescript*

<pre v-pre><code>interface JSONRPCError {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  error: { code: number; message: string; data?: unknown };&#10;}</code></pre>

对显示错误的请求作出了答复。

<details class="mcp-en"><summary>英文对照</summary><p>A response to a request that indicates an error occurred.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

错误：&\#123;代码：编号;消息：字符串;数据? 未知&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>error: &#123; code: number; message: string; data?: unknown &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

code: number

发生错误类型。

<details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details>

message: string

错误的简短描述。 消息 应该 仅限简洁单句。

<details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details>

`Optional` 数据?:未知

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;data?: unknown</p></details>

有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).

<details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details>

### `JSONRPCMessage`

*typescript*

<pre v-pre><code>JSONRPCMessage:&#10;  | JSONRPCRequest&#10;  | JSONRPCNotification&#10;  | JSONRPCResponse&#10;  | JSONRPCError</code></pre>

指任何有效的 JSON-RPC 对象，可以解码出线，或者编码出线发送。

<details class="mcp-en"><summary>英文对照</summary><p>Refers to any valid JSON-RPC object that can be decoded off the wire, or encoded to be sent.</p></details>

### `JSONRPCNotification`

*typescript*

<pre v-pre><code>interface JSONRPCNotification {&#10;  method: string;&#10;  params?: { _meta?: { [key: string]: unknown }; [key: string]: unknown };&#10;  jsonrpc: "2.0";&#10;}</code></pre>

一份不需要答复的通知。

<details class="mcp-en"><summary>英文对照</summary><p>A notification which does not expect a response.</p></details>

method: string

参数：&\#123;\_meta &\#123;&\#123;&\#125; \[键：字符串\]: 未知 &\#125;; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: &#123; [key: string]: unknown &#125;; [key: string]: unknown &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` \_meta ?: &\#123; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

### `JSONRPCRequest`

*typescript*

<pre v-pre><code>interface JSONRPCRequest {&#10;  method: string;&#10;  params?: {&#10;    _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;    [key: string]: unknown;&#10;  };&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;}</code></pre>

要求得到回应

<details class="mcp-en"><summary>英文对照</summary><p>A request that expects a response.</p></details>

method: string

参数：&\#123;\_meta &\#123; progress Token?&\#125;: progressToken; \[键：字符串\]: 未知 &\#125;; \[键：字符串\]: 未知 ;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;; [key: string]: unknown; &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` \_meta ?: &\#123; 进步 Token ?: 进步 Token; \[关键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

jsonrpc:"2.0" (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: "2.0"</p></details>

id: RequestId

### `JSONRPCResponse`

*typescript*

<pre v-pre><code>interface JSONRPCResponse {&#10;  jsonrpc: "2.0";&#10;  id: RequestId;&#10;  result: Result;&#10;}</code></pre>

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

说明该物体或数据的预定客户是谁。

<details class="mcp-en"><summary>英文对照</summary><p>Describes who the intended customer of this object or data is.</p></details>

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

<pre v-pre><code>interface ResourceLink {&#10;  name: string;&#10;  title?: string;&#10;  uri: string;&#10;  description?: string;&#10;  mimeType?: string;&#10;  annotations?: Annotations;&#10;  size?: number;&#10;  _meta?: { [key: string]: unknown };&#10;  type: "resource_link";&#10;}</code></pre>

服务器能够读取的资源，包含在即时或工具调用结果中。

<details class="mcp-en"><summary>英文对照</summary><p>A resource that the server is capable of reading, included in a prompt or tool call result.</p></details>

注：工具返回的资源链接不能保证在 `resources/list` 请求的结果中出现。

<details class="mcp-en"><summary>英文对照</summary><p>Note: resource links returned by tools are not guaranteed to appear in the results of &#96;resources/list&#96; requests.</p></details>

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

<pre v-pre><code>interface CompleteRequest {&#10;  method: "completion/complete";&#10;  params: {&#10;    ref: PromptReference | ResourceTemplateReference;&#10;    argument: { name: string; value: string };&#10;    context?: { arguments?: { [key: string]: string } };&#10;  };&#10;}</code></pre>

客户端向服务器请求，请求完成选项。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the client to the server, to ask for completion options.</p></details>

方法：“ 完成/完成”

<details class="mcp-en"><summary>英文对照</summary><p>method: "completion/complete"</p></details>

参数：&\#123; 参考：迅速参考 &\#123;资源模板参考 ; 参数：&\#123;名称：字符串; 值：字符串&\#125;; 上下文：&\#123;参数：&\#123; \[键：字符串\]: 字符串&\#125;&\#125;;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; ref: PromptReference | ResourceTemplateReference; argument: &#123; name: string; value: string &#125;; context?: &#123; arguments?: &#123; [key: string]: string &#125; &#125;; &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

参考：快速参考 QQ 资源调试参考

<details class="mcp-en"><summary>英文对照</summary><p>ref: PromptReference | ResourceTemplateReference</p></details>

参数：&\#123;名称：字符串; 值：字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>argument: &#123; name: string; value: string &#125;</p></details>

论点的资料

<details class="mcp-en"><summary>英文对照</summary><p>The argument's information</p></details>

name: string

参数的名称

<details class="mcp-en"><summary>英文对照</summary><p>The name of the argument</p></details>

value: string

用于补全匹配的参数值。

<details class="mcp-en"><summary>英文对照</summary><p>The value of the argument to use for completion matching.</p></details>

`Optional` 上下文?:&\#123;参数?&\#125;:&\#123;&\#123;\[关键：字符串\]:字符串&\#125;&\#125;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;context?: &#123; arguments?: &#123; [key: string]: string &#125; &#125;</p></details>

完成工作的额外、可选背景

<details class="mcp-en"><summary>英文对照</summary><p>Additional, optional context for completions</p></details>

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

<pre v-pre><code>interface ElicitRequest {&#10;  method: "elicitation/create";&#10;  params: {&#10;    message: string;&#10;    requestedSchema: {&#10;      type: "object";&#10;      properties: { [key: string]: PrimitiveSchemaDefinition };&#10;      required?: string[];&#10;    };&#10;  };&#10;}</code></pre>

服务器请求通过客户端向用户获取更多信息。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the server to elicit additional information from the user via the client.</p></details>

方法：“ 引用/ 创建 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "elicitation/create"</p></details>

参数：&\#123;消息：字符串; 请求的Schema: &\#123;类型："对象"; 属性：&\#123; \[关键：字符串\]: 原始的Schema定义&\#125;; 需要的字符串 \[;\];&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; message: string; requestedSchema: &#123; type: "object"; properties: &#123; [key: string]: PrimitiveSchemaDefinition &#125;; required?: string[]; &#125;; &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

message: string

向用户提交的消息。

<details class="mcp-en"><summary>英文对照</summary><p>The message to present to the user.</p></details>

请求的Schema: &\#123; 类型："对象"; 属性：&\#123; \[键：字符串\]: 原始SchemaDefinition&\#125;; 需要吗：字符串\[;\]

<details class="mcp-en"><summary>英文对照</summary><p>requestedSchema: &#123; type: "object"; properties: &#123; [key: string]: PrimitiveSchemaDefinition &#125;; required?: string[]; &#125;</p></details>

限制子集 JSON Schema . 只有顶级属性是允许的，不筑巢。

<details class="mcp-en"><summary>英文对照</summary><p>A restricted subset of JSON Schema. Only top-level properties are allowed, without nesting.</p></details>

### `ElicitResult`

*typescript*

<pre v-pre><code>interface ElicitResult {&#10;  _meta?: { [key: string]: unknown };&#10;  action: "accept" | "decline" | "cancel";&#10;  content?: { [key: string]: string | number | boolean };&#10;  [key: string]: unknown;&#10;}</code></pre>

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

<details class="mcp-en"><summary>英文对照</summary><p>"decline": User explicitly declined the action</p></details>

"取消":用户在没有明确选择的情况下被解职

<details class="mcp-en"><summary>英文对照</summary><p>"cancel": User dismissed without making an explicit choice</p></details>

内容：&\#123; \[键：字符串\]: 字符串 &\#123;数字 &\#123;布林&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>content?: &#123; [key: string]: string | number | boolean &#125;</p></details>

提交的表格数据，只有在动作被"接受"时才会出现。 包含符合要求的图案的值。

<details class="mcp-en"><summary>英文对照</summary><p>The submitted form data, only present when action is "accept". Contains values matching the requested schema.</p></details>

### `BooleanSchema`

*typescript*

<pre v-pre><code>interface BooleanSchema {&#10;  type: "boolean";&#10;  title?: string;&#10;  description?: string;&#10;  default?: boolean;&#10;}</code></pre>

类型：“ 布尔 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "boolean"</p></details>

title?: string

description?: string

default?: boolean

### `EnumSchema`

*typescript*

<pre v-pre><code>interface EnumSchema {&#10;  type: "string";&#10;  title?: string;&#10;  description?: string;&#10;  enum: string[];&#10;  enumNames?: string[];&#10;}</code></pre>

类型：“ 字符串 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "string"</p></details>

title?: string

description?: string

enum: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>enum: string[]</p></details>

语句名称?: 字符串 \[\]

<details class="mcp-en"><summary>英文对照</summary><p>enumNames?: string[]</p></details>

### `NumberSchema`

*typescript*

<pre v-pre><code>interface NumberSchema {&#10;  type: "number" | "integer";&#10;  title?: string;&#10;  description?: string;&#10;  minimum?: number;&#10;  maximum?: number;&#10;}</code></pre>

类型：“ 数” +“ 整数”

<details class="mcp-en"><summary>英文对照</summary><p>type: "number" | "integer"</p></details>

title?: string

description?: string

minimum?: number

maximum?: number

### `PrimitiveSchemaDefinition`

*typescript*

<pre v-pre><code>PrimitiveSchemaDefinition:&#10;  | StringSchema&#10;  | NumberSchema&#10;  | BooleanSchema&#10;  | EnumSchema</code></pre>

限制的图案定义只允许原始类型没有嵌套对象或阵列。

<details class="mcp-en"><summary>英文对照</summary><p>Restricted schema definitions that only allow primitive types without nested objects or arrays.</p></details>

### `StringSchema`

*typescript*

<pre v-pre><code>interface StringSchema {&#10;  type: "string";&#10;  title?: string;&#10;  description?: string;&#10;  minLength?: number;&#10;  maxLength?: number;&#10;  format?: "uri" | "email" | "date" | "date-time";&#10;}</code></pre>

类型：“ 字符串 ”

<details class="mcp-en"><summary>英文对照</summary><p>type: "string"</p></details>

title?: string

description?: string

minLength?: number

maxLength?: number

格式?:"uri" QQ "电子邮件" QQ "日期" QQ "日期-时间"

<details class="mcp-en"><summary>英文对照</summary><p>format?: "uri" | "email" | "date" | "date-time"</p></details>

## `initialize`

### `InitializeRequest`

*typescript*

<pre v-pre><code>interface InitializeRequest {&#10;  method: "initialize";&#10;  params: {&#10;    protocolVersion: string;&#10;    capabilities: ClientCapabilities;&#10;    clientInfo: Implementation;&#10;  };&#10;}</code></pre>

此请求从客户端发送到服务器，当它第一次连接时，请它开始初始化。

<details class="mcp-en"><summary>英文对照</summary><p>This request is sent from the client to the server when it first connects, asking it to begin initialization.</p></details>

方法：“初始化”

<details class="mcp-en"><summary>英文对照</summary><p>method: "initialize"</p></details>

参数：&\#123;协议Version:string; 能力：客户能力;客户信息：执行;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; protocolVersion: string; capabilities: ClientCapabilities; clientInfo: Implementation; &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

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

<pre v-pre><code>interface ClientCapabilities {&#10;  experimental?: { [key: string]: object };&#10;  roots?: { listChanged?: boolean };&#10;  sampling?: object;&#10;  elicitation?: object;&#10;}</code></pre>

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

采样?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>sampling?: object</p></details>

如果客户端支持从 LLM 中采样，请到场。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports sampling from an LLM.</p></details>

诱导?: 对象

<details class="mcp-en"><summary>英文对照</summary><p>elicitation?: object</p></details>

如果客户端支持从服务器中引出，请到场。

<details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports elicitation from the server.</p></details>

### `Implementation`

*typescript*

<pre v-pre><code>interface Implementation {&#10;  name: string;&#10;  title?: string;&#10;  version: string;&#10;}</code></pre>

描述一个 MCP 执行的名称和版本，并带有UI代表的可选标题。

<details class="mcp-en"><summary>英文对照</summary><p>Describes the name and version of an MCP implementation, with an optional title for UI representation.</p></details>

name: string

用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn't present).</p></details>

title?: string

用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。

<details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details>

如果不提供，则应当使用名称来显示(工具除外，工具 `annotations.title` 应优先于使用 `name` ，如果存在的话).

<details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where &#96;annotations.title&#96; should be given precedence over using &#96;name&#96;, if present).</p></details>

version: string

### `ServerCapabilities`

*typescript*

<pre v-pre><code>interface ServerCapabilities {&#10;  experimental?: { [key: string]: object };&#10;  logging?: object;&#10;  completions?: object;&#10;  prompts?: { listChanged?: boolean };&#10;  resources?: { subscribe?: boolean; listChanged?: boolean };&#10;  tools?: { listChanged?: boolean };&#10;}</code></pre>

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

## `logging/setLevel`

### `SetLevelRequest`

*typescript*

<pre v-pre><code>interface SetLevelRequest {&#10;  method: "logging/setLevel";&#10;  params: { level: LoggingLevel };&#10;}</code></pre>

客户端向服务器提出的请求，以启用或调整日志。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the client to the server, to enable or adjust logging.</p></details>

方法：“ logb/ setlevel”

<details class="mcp-en"><summary>英文对照</summary><p>method: "logging/setLevel"</p></details>

参数：&\#123;级别：日志级&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; level: LoggingLevel &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

level: LoggingLevel

客户端想要从服务器接收的日志级别。 服务器应该将这个级别和更高级别(即更严厉的)的所有日志作为通知/消息发送给客户端。

<details class="mcp-en"><summary>英文对照</summary><p>The level of logging that the client wants to receive from the server. The server should send all logs at this level and higher (i.e., more severe) to the client as notifications/message.</p></details>

## `notifications/cancelled`

### `CancelledNotification`

*typescript*

<pre v-pre><code>interface CancelledNotification {&#10;  method: "notifications/cancelled";&#10;  params: { requestId: RequestId; reason?: string };&#10;}</code></pre>

任何一方均可发出这一通知，以表明它正在取消先前发出的请求。

<details class="mcp-en"><summary>英文对照</summary><p>This notification can be sent by either side to indicate that it is cancelling a previously-issued request.</p></details>

请求此时应该仍在处理中，但由于通信延迟，这条通知也可能在请求已经结束后才到达。

<details class="mcp-en"><summary>英文对照</summary><p>The request SHOULD still be in-flight, but due to communication latency, it is always possible that this notification MAY arrive after the request has already finished.</p></details>

这份通知表明结果将被使用，因此任何相关处理 应该 都会停止。

<details class="mcp-en"><summary>英文对照</summary><p>This notification indicates that the result will be unused, so any associated processing SHOULD cease.</p></details>

一个客户 不得 试图取消其 `initialize` 请求。

<details class="mcp-en"><summary>英文对照</summary><p>A client MUST NOT attempt to cancel its &#96;initialize&#96; request.</p></details>

方法：“通知/注销”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/cancelled"</p></details>

参数：&\#123; requestId: RequestId; 原因：字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; requestId: RequestId; reason?: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

requestId: RequestId

取消请求的ID。

<details class="mcp-en"><summary>英文对照</summary><p>The ID of the request to cancel.</p></details>

这 必须 与之前向同一方向发出的请求的ID对应。

<details class="mcp-en"><summary>英文对照</summary><p>This MUST correspond to the ID of a request previously issued in the same direction.</p></details>

`Optional` 原因?: 字符串

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;reason?: string</p></details>

描述取消原因的可选字符串。 可以 记录或提交用户。

<details class="mcp-en"><summary>英文对照</summary><p>An optional string describing the reason for the cancellation. This MAY be logged or presented to the user.</p></details>

## `notifications/initialized`

### `InitializedNotification`

*typescript*

<pre v-pre><code>interface InitializedNotification {&#10;  params?: { _meta?: { [key: string]: unknown }; [key: string]: unknown };&#10;  method: "notifications/initialized";&#10;}</code></pre>

此通知在初始化完成后从客户端发送到服务器。

<details class="mcp-en"><summary>英文对照</summary><p>This notification is sent from the client to the server after initialization has finished.</p></details>

参数：&\#123;\_meta &\#123;&\#123;&\#125; \[键：字符串\]: 未知 &\#125;; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: &#123; [key: string]: unknown &#125;; [key: string]: unknown &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` \_meta ?: &\#123; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

方法：“通知/初始化”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/initialized"</p></details>

## `notifications/message`

### `LoggingMessageNotification`

*typescript*

<pre v-pre><code>interface LoggingMessageNotification {&#10;  method: "notifications/message";&#10;  params: { level: LoggingLevel; logger?: string; data: unknown };&#10;}</code></pre>

日志消息从服务器传递给客户端的通知。 如果客户端没有发送日志/设置Level请求，服务器 可以 决定自动发送哪些消息。

<details class="mcp-en"><summary>英文对照</summary><p>Notification of a log message passed from server to client. If no logging/setLevel request has been sent from the client, the server MAY decide which messages to send automatically.</p></details>

方法：“通知/信息”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/message"</p></details>

参数：&\#123;级别：日志级; 日志级?: 字符串; 数据：未知&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; level: LoggingLevel; logger?: string; data: unknown &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

level: LoggingLevel

日志信息的严重性。

<details class="mcp-en"><summary>英文对照</summary><p>The severity of this log message.</p></details>

`Optional` 日志机?:字符串

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;logger?: string</p></details>

发布此消息的日志的可选名称。

<details class="mcp-en"><summary>英文对照</summary><p>An optional name of the logger issuing this message.</p></details>

数据：未知

<details class="mcp-en"><summary>英文对照</summary><p>data: unknown</p></details>

要记录的数据，如字符串消息或对象。 任何JSON序列类型在此允许。

<details class="mcp-en"><summary>英文对照</summary><p>The data to be logged, such as a string message or an object. Any JSON serializable type is allowed here.</p></details>

## `notifications/progress`

### `ProgressNotification`

*typescript*

<pre v-pre><code>interface ProgressNotification {&#10;  method: "notifications/progress";&#10;  params: {&#10;    progressToken: ProgressToken;&#10;    progress: number;&#10;    total?: number;&#10;    message?: string;&#10;  };&#10;}</code></pre>

用于向接收者通报长期请求的最新进展情况的带外通知。

<details class="mcp-en"><summary>英文对照</summary><p>An out-of-band notification used to inform the receiver of a progress update for a long-running request.</p></details>

方法：“通知/进展”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/progress"</p></details>

参数：&\#123; propertyToken: ProgressToken; 进度：数; 总数? 数; 消息? 字符串;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; progressToken: ProgressToken; progress: number; total?: number; message?: string; &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

progressToken: ProgressToken

最初请求中给出的进展标志，用于将本通知与正在处理的请求联系起来。

<details class="mcp-en"><summary>英文对照</summary><p>The progress token which was given in the initial request, used to associate this notification with the request that is proceeding.</p></details>

progress: number

迄今取得的进展。 每当取得进展时，即使总数不明，也应增加。

<details class="mcp-en"><summary>英文对照</summary><p>The progress thus far. This should increase every time progress is made, even if the total is unknown.</p></details>

`Optional` 总计?: 数目

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;total?: number</p></details>

处理项目总数(或需要的全部进展)，如果知道的话。

<details class="mcp-en"><summary>英文对照</summary><p>Total number of items to process (or total progress required), if known.</p></details>

`Optional` 消息?: 字符串

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;message?: string</p></details>

描述当前进展的可选消息。

<details class="mcp-en"><summary>英文对照</summary><p>An optional message describing the current progress.</p></details>

## `notifications/prompts/list_changed`

### `PromptListChangedNotification`

*typescript*

<pre v-pre><code>interface PromptListChangedNotification {&#10;  params?: { _meta?: { [key: string]: unknown }; [key: string]: unknown };&#10;  method: "notifications/prompts/list_changed";&#10;}</code></pre>

服务器向客户端发送的可选通知，告知其提供的提示列表已经更改。 服务器可以不事先从客户端订阅而发布此信息。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of prompts it offers has changed. This may be issued by servers without any previous subscription from the client.</p></details>

参数：&\#123;\_meta &\#123;&\#123;&\#125; \[键：字符串\]: 未知 &\#125;; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: &#123; [key: string]: unknown &#125;; [key: string]: unknown &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` \_meta ?: &\#123; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

方法：“通知/即时/列表\_已更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/prompts/list_changed"</p></details>

## `notifications/resources/list_changed`

### `ResourceListChangedNotification`

*typescript*

<pre v-pre><code>interface ResourceListChangedNotification {&#10;  params?: { _meta?: { [key: string]: unknown }; [key: string]: unknown };&#10;  method: "notifications/resources/list_changed";&#10;}</code></pre>

服务器向客户端发送的可选通知，告知其可以读取的资源列表已经更改。 服务器可以不事先从客户端订阅而发布此信息。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of resources it can read from has changed. This may be issued by servers without any previous subscription from the client.</p></details>

参数：&\#123;\_meta &\#123;&\#123;&\#125; \[键：字符串\]: 未知 &\#125;; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: &#123; [key: string]: unknown &#125;; [key: string]: unknown &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` \_meta ?: &\#123; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

方法：“通知/资源/列表\_已更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/resources/list_changed"</p></details>

## `notifications/resources/updated`

### `ResourceUpdatedNotification`

*typescript*

<pre v-pre><code>interface ResourceUpdatedNotification {&#10;  method: "notifications/resources/updated";&#10;  params: { uri: string };&#10;}</code></pre>

服务器向客户端发送通知，告知某资源已经改变，可能需要再次阅读。 只有在客户端以前发送过资源/订阅请求时才应发送此函。

<details class="mcp-en"><summary>英文对照</summary><p>A notification from the server to the client, informing it that a resource has changed and may need to be read again. This should only be sent if the client previously sent a resources/subscribe request.</p></details>

方法：“通知/资源/更新”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/resources/updated"</p></details>

参数：&\#123; uri:string&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; uri: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

uri: string

更新的资源的 URI。 这也许是客户实际订阅的次资源。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource that has been updated. This might be a sub-resource of the one that the client actually subscribed to.</p></details>

## `notifications/roots/list_changed`

### `RootsListChangedNotification`

*typescript*

<pre v-pre><code>interface RootsListChangedNotification {&#10;  params?: { _meta?: { [key: string]: unknown }; [key: string]: unknown };&#10;  method: "notifications/roots/list_changed";&#10;}</code></pre>

客户端向服务器发出通知，告知其根列表已经更改。 客户端在添加、删除或修改任何根时，均应发出这一通知。 然后服务器应该使用 ListRoots 请求请求请求更新根列表。

<details class="mcp-en"><summary>英文对照</summary><p>A notification from the client to the server, informing it that the list of roots has changed. This notification should be sent whenever the client adds, removes, or modifies any root. The server should then request an updated list of roots using the ListRootsRequest.</p></details>

参数：&\#123;\_meta &\#123;&\#123;&\#125; \[键：字符串\]: 未知 &\#125;; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: &#123; [key: string]: unknown &#125;; [key: string]: unknown &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` \_meta ?: &\#123; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

方法：“通知/基础/列表\_已更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/roots/list_changed"</p></details>

## `notifications/tools/list_changed`

### `ToolListChangedNotification`

*typescript*

<pre v-pre><code>interface ToolListChangedNotification {&#10;  params?: { _meta?: { [key: string]: unknown }; [key: string]: unknown };&#10;  method: "notifications/tools/list_changed";&#10;}</code></pre>

服务器向客户端发送可选通知，告知其提供的工具清单已经改变。 服务器可以不事先从客户端订阅而发布此信息。

<details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of tools it offers has changed. This may be issued by servers without any previous subscription from the client.</p></details>

参数：&\#123;\_meta &\#123;&\#123;&\#125; \[键：字符串\]: 未知 &\#125;; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: &#123; [key: string]: unknown &#125;; [key: string]: unknown &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` \_meta ?: &\#123; \[键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;_meta?: &#123; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

方法：“通知/工具/列表\_更改”

<details class="mcp-en"><summary>英文对照</summary><p>method: "notifications/tools/list_changed"</p></details>

## `ping`

### `PingRequest`

*typescript*

<pre v-pre><code>interface PingRequest {&#10;  params?: {&#10;    _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;    [key: string]: unknown;&#10;  };&#10;  method: "ping";&#10;}</code></pre>

由服务器或客户端发布的一个ping，以检查对方是否还活着。 接收器必须迅速响应，否则可能断开。

<details class="mcp-en"><summary>英文对照</summary><p>A ping, issued by either the server or the client, to check that the other party is still alive. The receiver must promptly respond, or else may be disconnected.</p></details>

参数：&\#123;\_meta &\#123; progress Token?&\#125;: progressToken; \[键：字符串\]: 未知 &\#125;; \[键：字符串\]: 未知 ;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;; [key: string]: unknown; &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` \_meta ?: &\#123; 进步 Token ?: 进步 Token; \[关键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

方法："平"

<details class="mcp-en"><summary>英文对照</summary><p>method: "ping"</p></details>

## `prompts/get`

### `GetPromptRequest`

*typescript*

<pre v-pre><code>interface GetPromptRequest {&#10;  method: "prompts/get";&#10;  params: { name: string; arguments?: { [key: string]: string } };&#10;}</code></pre>

客户端用来获取服务器提供的提示。

<details class="mcp-en"><summary>英文对照</summary><p>Used by the client to get a prompt provided by the server.</p></details>

方法：“ 瞬间/ 秒”

<details class="mcp-en"><summary>英文对照</summary><p>method: "prompts/get"</p></details>

参数：&\#123;名称：字符串; 参数：&\#123; \[键：字符串\]: 字符串&\#125;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; name: string; arguments?: &#123; [key: string]: string &#125; &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

name: string

即时或即时模板的名称。

<details class="mcp-en"><summary>英文对照</summary><p>The name of the prompt or prompt template.</p></details>

`Optional` 参数?: &\#123; \[键：字符串\]:字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;arguments?: &#123; [key: string]: string &#125;</p></details>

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

<pre v-pre><code>interface ListPromptsRequest {&#10;  params?: { cursor?: string };&#10;  method: "prompts/list";&#10;}</code></pre>

客户端发送请求服务器拥有的提示和提示模板列表。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of prompts and prompt templates the server has.</p></details>

参数 ?: &\#123;光标?: 字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; cursor?: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 光标?:字符串

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;cursor?: string</p></details>

代表当前 pagination 位置的不透明符号。 如果提供了，服务器应该返回从此光标后开始的结果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the current pagination position. If provided, the server should return results starting after this cursor.</p></details>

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

<pre v-pre><code>interface Prompt {&#10;  name: string;&#10;  title?: string;&#10;  description?: string;&#10;  arguments?: PromptArgument[];&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

服务器提供的即时或即时模板。

<details class="mcp-en"><summary>英文对照</summary><p>A prompt or prompt template that the server offers.</p></details>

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

<pre v-pre><code>interface ListResourcesRequest {&#10;  params?: { cursor?: string };&#10;  method: "resources/list";&#10;}</code></pre>

客户端发送请求服务器拥有的资源列表。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of resources the server has.</p></details>

参数 ?: &\#123;光标?: 字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; cursor?: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 光标?:字符串

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;cursor?: string</p></details>

代表当前 pagination 位置的不透明符号。 如果提供了，服务器应该返回从此光标后开始的结果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the current pagination position. If provided, the server should return results starting after this cursor.</p></details>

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

<pre v-pre><code>interface Resource {&#10;  name: string;&#10;  title?: string;&#10;  uri: string;&#10;  description?: string;&#10;  mimeType?: string;&#10;  annotations?: Annotations;&#10;  size?: number;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

服务器能够读取的已知资源。

<details class="mcp-en"><summary>英文对照</summary><p>A known resource that the server is capable of reading.</p></details>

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

<pre v-pre><code>interface ReadResourceRequest {&#10;  method: "resources/read";&#10;  params: { uri: string };&#10;}</code></pre>

从客户端发送到服务器，读取特定资源URI.

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to the server, to read a specific resource URI.</p></details>

方法：“ 资源/ 读取 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/read"</p></details>

参数：&\#123; uri:string&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; uri: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

uri: string

资源读取的 URI. URI可以使用任何协议;它取决于服务器如何解释。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource to read. The URI can use any protocol; it is up to the server how to interpret it.</p></details>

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

<pre v-pre><code>interface SubscribeRequest {&#10;  method: "resources/subscribe";&#10;  params: { uri: string };&#10;}</code></pre>

客户端发送到服务器中，当特定资源改变时，请求资源/ 更新通知。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request resources/updated notifications from the server whenever a particular resource changes.</p></details>

方法：“ 资源/订阅”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/subscribe"</p></details>

参数：&\#123; uri:string&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; uri: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

uri: string

要订阅的资源的 URI。 URI可以使用任何协议;它取决于服务器如何解释。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource to subscribe to. The URI can use any protocol; it is up to the server how to interpret it.</p></details>

## `resources/templates/list`

### `ListResourceTemplatesRequest`

*typescript*

<pre v-pre><code>interface ListResourceTemplatesRequest {&#10;  params?: { cursor?: string };&#10;  method: "resources/templates/list";&#10;}</code></pre>

客户端发送请求服务器拥有的资源模板列表。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of resource templates the server has.</p></details>

参数 ?: &\#123;光标?: 字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; cursor?: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 光标?:字符串

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;cursor?: string</p></details>

代表当前 pagination 位置的不透明符号。 如果提供了，服务器应该返回从此光标后开始的结果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the current pagination position. If provided, the server should return results starting after this cursor.</p></details>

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

<pre v-pre><code>interface ResourceTemplate {&#10;  name: string;&#10;  title?: string;&#10;  uriTemplate: string;&#10;  description?: string;&#10;  mimeType?: string;&#10;  annotations?: Annotations;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

服务器上可用的资源模板描述。

<details class="mcp-en"><summary>英文对照</summary><p>A template description for resources available on the server.</p></details>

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

<pre v-pre><code>interface UnsubscribeRequest {&#10;  method: "resources/unsubscribe";&#10;  params: { uri: string };&#10;}</code></pre>

客户端发送请求服务器取消资源/更新通知。 这应遵照先前的资源/订阅请求。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request cancellation of resources/updated notifications from the server. This should follow a previous resources/subscribe request.</p></details>

方法：“ 资源/ 用户”

<details class="mcp-en"><summary>英文对照</summary><p>method: "resources/unsubscribe"</p></details>

参数：&\#123; uri:string&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; uri: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

uri: string

资源中的 URI 无法订阅。

<details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource to unsubscribe from.</p></details>

## `roots/list`

### `ListRootsRequest`

*typescript*

<pre v-pre><code>interface ListRootsRequest {&#10;  params?: {&#10;    _meta?: { progressToken?: ProgressToken; [key: string]: unknown };&#10;    [key: string]: unknown;&#10;  };&#10;  method: "roots/list";&#10;}</code></pre>

从服务器发送请求客户端提供根 URI 列表。 根允许服务器请求特定的目录或文件操作。 根的一个常见例子是提供一套服务器应运行的寄存器或目录。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the server to request a list of root URIs from the client. Roots allow servers to ask for specific directories or files to operate on. A common example for roots is providing a set of repositories or directories a server should operate on.</p></details>

通常当服务器需要了解文件系统结构或访问客户端有权限读取的特定位置时，会使用这个请求。

<details class="mcp-en"><summary>英文对照</summary><p>This request is typically used when the server needs to understand the file system structure or access specific locations that the client has permission to read from.</p></details>

参数：&\#123;\_meta &\#123; progress Token?&\#125;: progressToken; \[键：字符串\]: 未知 &\#125;; \[键：字符串\]: 未知 ;&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; _meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;; [key: string]: unknown; &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` \_meta ?: &\#123; 进步 Token ?: 进步 Token; \[关键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;_meta?: &#123; progressToken?: ProgressToken; [key: string]: unknown &#125;</p></details>

见General fields: `_meta` 关于 `_meta` 用法的注释。

<details class="mcp-en"><summary>英文对照</summary><p>See General fields: &#96;_meta&#96; for notes on &#96;_meta&#96; usage.</p></details>

`Optional` 进步托肯?:进步托肯

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;progressToken?: ProgressToken</p></details>

如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。

<details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details>

方法：“ 根/ 列表 ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "roots/list"</p></details>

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

<pre v-pre><code>interface CreateMessageRequest {&#10;  method: "sampling/createMessage";&#10;  params: {&#10;    messages: SamplingMessage[];&#10;    modelPreferences?: ModelPreferences;&#10;    systemPrompt?: string;&#10;    includeContext?: "none" | "thisServer" | "allServers";&#10;    temperature?: number;&#10;    maxTokens: number;&#10;    stopSequences?: string[];&#10;    metadata?: object;&#10;  };&#10;}</code></pre>

服务器请求通过客户端对 LLM 进行样本。 客户对选择哪种模式有充分的酌处权。 客户在开始采样前还应当告知用户，以便他们检查请求(人环)，并决定是否批准请求。

<details class="mcp-en"><summary>英文对照</summary><p>A request from the server to sample an LLM via the client. The client has full discretion over which model to select. The client should also inform the user before beginning sampling, to allow them to inspect the request (human in the loop) and decide whether to approve it.</p></details>

方法：“ 采样/ 创建Message ”

<details class="mcp-en"><summary>英文对照</summary><p>method: "sampling/createMessage"</p></details>

参数：&\#123;消息：抽样Message\[\]; 模式偏好?: 模式偏好; 系统偏好?: 字符串; 包括康特文?: "无": QQ "ThisServer": QQ "所有服务员"; 温度：数量; 最大切换：数量; 停止顺序：字符串\[ \]; 元数据? 对象; &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; messages: SamplingMessage[]; modelPreferences?: ModelPreferences; systemPrompt?: string; includeContext?: "none" | "thisServer" | "allServers"; temperature?: number; maxTokens: number; stopSequences?: string[]; metadata?: object; &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

messages: SamplingMessage\[\]

`Optional` 模式偏好?:模式偏好

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;modelPreferences?: ModelPreferences</p></details>

服务器的首选选择模式。 客户端 可以 忽略了这些偏好。

<details class="mcp-en"><summary>英文对照</summary><p>The server's preferences for which model to select. The client MAY ignore these preferences.</p></details>

`Optional` 系统Prompt?:字符串

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;systemPrompt?: string</p></details>

一种可选系统会提示服务器想要用于采样。 客户端 可以 修改或省略此提示。

<details class="mcp-en"><summary>英文对照</summary><p>An optional system prompt the server wants to use for sampling. The client MAY modify or omit this prompt.</p></details>

`Optional` 包括康特文?:"无"

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;includeContext?: "none" | "thisServer" | "allServers"</p></details>

请求包含一个或多个 MCP 服务器(包括调用器)的上下文，该上下文将附在提示上。 客户 可以 忽略了这一请求。

<details class="mcp-en"><summary>英文对照</summary><p>A request to include context from one or more MCP servers (including the caller), to be attached to the prompt. The client MAY ignore this request.</p></details>

`Optional` 温度?:

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;temperature?: number</p></details>

maxTokens: number

请求的样本代号最大数量(以防止离家完成).

<details class="mcp-en"><summary>英文对照</summary><p>The requested maximum number of tokens to sample (to prevent runaway completions).</p></details>

客户 可以 选择比要求的最高点少抽一些的符号。

<details class="mcp-en"><summary>英文对照</summary><p>The client MAY choose to sample fewer tokens than the requested maximum.</p></details>

`Optional` 停止顺序?:字符串\[\]

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;stopSequences?: string[]</p></details>

`Optional` 元数据?:对象

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;metadata?: object</p></details>

可选元数据通过LLM提供者。 此元数据的格式是针对提供者的。

<details class="mcp-en"><summary>英文对照</summary><p>Optional metadata to pass through to the LLM provider. The format of this metadata is provider-specific.</p></details>

### `CreateMessageResult`

*typescript*

<pre v-pre><code>interface CreateMessageResult {&#10;  _meta?: { [key: string]: unknown };&#10;  model: string;&#10;  stopReason?: string;&#10;  role: Role;&#10;  content: TextContent | ImageContent | AudioContent;&#10;  [key: string]: unknown;&#10;}</code></pre>

客户端对服务器的采样/创建\_消息请求的回应。 客户端在返回被抽查的信息之前应当告知用户，让他们检查响应(在循环中的人)，并决定是否允许服务器看到。

<details class="mcp-en"><summary>英文对照</summary><p>The client's response to a sampling/create_message request from the server. The client should inform the user before returning the sampled message, to allow them to inspect the response (human in the loop) and decide whether to allow the server to see it.</p></details>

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

role: Role

内容：文本 Content QQ 图像 Content QQ 音频 Content

<details class="mcp-en"><summary>英文对照</summary><p>content: TextContent | ImageContent | AudioContent</p></details>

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

<pre v-pre><code>interface SamplingMessage {&#10;  role: Role;&#10;  content: TextContent | ImageContent | AudioContent;&#10;}</code></pre>

描述向液态气压推进器发送或从该设备收到的电文。

<details class="mcp-en"><summary>英文对照</summary><p>Describes a message issued to or received from an LLM API.</p></details>

role: Role

内容：文本 Content QQ 图像 Content QQ 音频 Content

<details class="mcp-en"><summary>英文对照</summary><p>content: TextContent | ImageContent | AudioContent</p></details>

## `tools/call`

### `CallToolRequest`

*typescript*

<pre v-pre><code>interface CallToolRequest {&#10;  method: "tools/call";&#10;  params: { name: string; arguments?: { [key: string]: unknown } };&#10;}</code></pre>

客户端用来引用服务器提供的工具。

<details class="mcp-en"><summary>英文对照</summary><p>Used by the client to invoke a tool provided by the server.</p></details>

方法："工具/调用"

<details class="mcp-en"><summary>英文对照</summary><p>method: "tools/call"</p></details>

参数：&\#123;名称：字符串; 参数：&\#123; \[关键：字符串\]: 未知 &\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params: &#123; name: string; arguments?: &#123; [key: string]: unknown &#125; &#125;</p></details>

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

<pre v-pre><code>interface ListToolsRequest {&#10;  params?: { cursor?: string };&#10;  method: "tools/list";&#10;}</code></pre>

客户端发送到服务器所拥有工具列表中。

<details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of tools the server has.</p></details>

参数 ?: &\#123;光标?: 字符串&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>params?: &#123; cursor?: string &#125;</p></details>

声明类型

<details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details>

`Optional` 光标?:字符串

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Optional&#96;cursor?: string</p></details>

代表当前 pagination 位置的不透明符号。 如果提供了，服务器应该返回从此光标后开始的结果。

<details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the current pagination position. If provided, the server should return results starting after this cursor.</p></details>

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

<pre v-pre><code>interface Tool {&#10;  name: string;&#10;  title?: string;&#10;  description?: string;&#10;  inputSchema: {&#10;    type: "object";&#10;    properties?: { [key: string]: object };&#10;    required?: string[];&#10;  };&#10;  outputSchema?: {&#10;    type: "object";&#10;    properties?: { [key: string]: object };&#10;    required?: string[];&#10;  };&#10;  annotations?: ToolAnnotations;&#10;  _meta?: { [key: string]: unknown };&#10;}</code></pre>

客户端可以调用的工具的定义。

<details class="mcp-en"><summary>英文对照</summary><p>Definition for a tool the client can call.</p></details>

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

输入Schema: &\#123;类型："对象";属性?:&\#123;\[关键：字符串\]:对象&\#125;;需要吗：字符串\[;\]

<details class="mcp-en"><summary>英文对照</summary><p>inputSchema: &#123; type: "object"; properties?: &#123; [key: string]: object &#125;; required?: string[]; &#125;</p></details>

A JSON Schema 对象定义工具的预期参数。

<details class="mcp-en"><summary>英文对照</summary><p>A JSON Schema object defining the expected parameters for the tool.</p></details>

输出Schema ?: &\#123; 类型：“对象”; 属性：&\#123; \[关键：字符串\]: 对象&\#125;; 需要吗：字符串\[\];&\#125;

<details class="mcp-en"><summary>英文对照</summary><p>outputSchema?: &#123; type: "object"; properties?: &#123; [key: string]: object &#125;; required?: string[]; &#125;</p></details>

一个可选 JSON Schema 对象定义工具输出的结构返回到一个CallTooLResult的结构化Content字段。

<details class="mcp-en"><summary>英文对照</summary><p>An optional JSON Schema object defining the structure of the tool's output returned in the structuredContent field of a CallToolResult.</p></details>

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

如果真如此，反复使用同样的参数调用工具不会对其环境产生额外影响。

<details class="mcp-en"><summary>英文对照</summary><p>If true, calling the tool repeatedly with the same arguments will have no additional effect on the its environment.</p></details>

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
