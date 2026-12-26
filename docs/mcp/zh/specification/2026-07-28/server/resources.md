---
title: "资源（Resources）"
outline: 2
prev: false
next: false
editLink: false
---

# 资源（Resources）

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/server/resources.mdx)

> Resources
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )为服务器向客户端曝光资源提供了一个标准化的方法。 资源允许服务器共享数据，提供语言模型的背景，如文件，数据库计划，或应用程序特定信息。 每个资源都由URI独占地识别。

[URI](https://datatracker.ietf.org/doc/html/rfc3986)

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to expose resources to clients. Resources allow servers to share data that provides context to language models, such as files, database schemas, or application-specific information. Each resource is uniquely identified by a URI.</p></details>

**说明**

为便于阅读，本页的请求示例省略了 `_meta` 请求元数据（`io.modelcontextprotocol/protocolVersion`、`io.modelcontextprotocol/clientInfo` 和 `io.modelcontextprotocol/clientCapabilities`）。实际发送的每个请求都必须包含 `_meta` 中的必填字段，详见 `_meta`。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request examples on this page omit the &#96;_meta&#96; request metadata (&#96;io.modelcontextprotocol/protocolVersion&#96;, &#96;io.modelcontextprotocol/clientInfo&#96;, and &#96;io.modelcontextprotocol/clientCapabilities&#96;). Every request MUST include the required &#96;_meta&#96; fields; see &#96;_meta&#96;.</p></details>

## 用户交互模式

MCP 资源被设计为应用程序驱动，由宿主应用根据自身需求决定如何融入上下文。

<details class="mcp-en"><summary>英文对照</summary><p>Resources in MCP are designed to be application-driven, with host applications determining how to incorporate context based on their needs.</p></details>

例如，应用程序可以：

<details class="mcp-en"><summary>英文对照</summary><p>For example, applications could:</p></details>

-通过UI元素在树或列表视图中显示资源，以进行明确的选择

<details class="mcp-en"><summary>英文对照</summary><p>- Expose resources through UI elements for explicit selection, in a tree or list view</p></details>

- 允许用户通过搜索和过滤现有资源

<details class="mcp-en"><summary>英文对照</summary><p>- Allow the user to search through and filter available resources</p></details>

-根据休眠术或AI模型的选择，实施自动上下文包容

<details class="mcp-en"><summary>英文对照</summary><p>- Implement automatic context inclusion, based on heuristics or the AI model's selection</p></details>

资源背景选择器示例

[参考链接](https://modelcontextprotocol.io/specification/2026-07-28/server/resource-picker.png)

<details class="mcp-en"><summary>英文对照</summary><p>Example of resource context picker</p></details>

然而，执行是自由的，可以通过任何适合其需要的接口模式来暴露资源——协议本身并没有规定任何具体的用户互动模式。

<details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose resources through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

## 能力

支持资源的服务器 必须 声明 `resources` 能力：

<details class="mcp-en"><summary>英文对照</summary><p>Servers that support resources MUST declare the &#96;resources&#96; capability:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "resources": {&#10;      "listChanged": true,&#10;      "subscribe": true&#10;    }&#10;  }&#10;}</code></pre>

能力支持两个可选特征：

<details class="mcp-en"><summary>英文对照</summary><p>The capability supports two optional features:</p></details>

- `listChanged` :当可用的资源列表发生变化时，服务器是否会发出通知。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;listChanged&#96;: whether the server will emit notifications when the list of available resources changes.</p></details>

- `subscribe` :服务器是否支持通过 `subscriptions/listen` 请求的资源的针对特定资源的更新通知，使用 `resourceSubscriptions` 过滤器。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;subscribe&#96;: whether the server supports resource-specific update notifications for resources requested through &#96;subscriptions/listen&#96; using the &#96;resourceSubscriptions&#96; filter.</p></details>

服务器可以独立地、一起或不单独发布广告。

<details class="mcp-en"><summary>英文对照</summary><p>Servers may advertise either feature independently, together or neither.</p></details>

既不支持 `listChanged` 又不支持 `subscribe` 的服务器可以省略两个字段：

<details class="mcp-en"><summary>英文对照</summary><p>Servers that support neither &#96;listChanged&#96; nor &#96;subscribe&#96; may omit both fields:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "resources": {}&#10;  }&#10;}</code></pre>

声明 `resources` 能力的服务器 必须 用请求客户当前可用的一组资源响应 `resources/list` 请求。 这个集 可以 是空的， 可以 随着时间变化(参见列表更改通知)，但 不得 因每次连接而异，或作为其他请求在连接上的副作用。 集 可以 因请求中提交的授权而异——例如只归还调用者所授予的范围许可的资源——因为证书是每请求输入，而不是连接状态。

[List Changed Notification](https://modelcontextprotocol.io/specification/2026-07-28/server/resources#list-changed-notification)

<details class="mcp-en"><summary>英文对照</summary><p>Servers that declare the &#96;resources&#96; capability MUST respond to &#96;resources/list&#96; requests with the set of resources currently available to the requesting client. This set MAY be empty and MAY change over time (see List Changed Notification), but MUST NOT vary per-connection or as a side effect of other requests on the connection. The set MAY vary by the authorization presented on the request — for example, returning only the resources the caller's granted scopes permit — since credentials are per-request input, not connection state.</p></details>

## 协议消息

### 列出资源

为了发现可用的资源，客户端发送一个 `resources/list` 请求。 这个操作支持帕吉化和缓冲。

[分页](/mcp/zh/specification/2026-07-28/server/utilities/pagination) · [缓存](/mcp/zh/specification/2026-07-28/server/utilities/caching)

<details class="mcp-en"><summary>英文对照</summary><p>To discover available resources, clients send a &#96;resources/list&#96; request. This operation supports pagination and caching.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "resources/list",&#10;  "params": {&#10;    "cursor": "optional-cursor-value"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "resources": [&#10;      {&#10;        "uri": "file:///project/src/main.rs",&#10;        "name": "main.rs",&#10;        "title": "Rust Software Application Main File",&#10;        "description": "Primary application entry point",&#10;        "mimeType": "text/x-rust",&#10;        "icons": [&#10;          {&#10;            "src": "https://example.com/rust-file-icon.png",&#10;            "mimeType": "image/png",&#10;            "sizes": ["48x48"]&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "nextCursor": "next-page-cursor",&#10;    "ttlMs": 300000,&#10;    "cacheScope": "public"&#10;  }&#10;}</code></pre>

### 读取资源

要检索资源内容，客户端发送一个 `resources/read` 请求。 这个操作支持缓存。

[缓存](/mcp/zh/specification/2026-07-28/server/utilities/caching)

<details class="mcp-en"><summary>英文对照</summary><p>To retrieve resource contents, clients send a &#96;resources/read&#96; request. This operation supports caching.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "resources/read",&#10;  "params": {&#10;    "uri": "file:///project/src/main.rs"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "contents": [&#10;      {&#10;        "uri": "file:///project/src/main.rs",&#10;        "mimeType": "text/x-rust",&#10;        "text": "fn main() {\n    println!(\"Hello world!\");\n}"&#10;      }&#10;    ],&#10;    "ttlMs": 60000,&#10;    "cacheScope": "private"&#10;  }&#10;}</code></pre>

服务器 可以 响应单一的 `resources/read` 请求返回多个资源内容。 例如，当读取目录资源时，服务器可以返回多个文件的内容。

<details class="mcp-en"><summary>英文对照</summary><p>Servers MAY return multiple resource contents in response to a single &#96;resources/read&#96; request. For example, a server could return the contents of several files when a directory resource is read.</p></details>

服务器 可以 还用一个 `InputRequiredResult` 来回应 `resources/read` ，表示在读取资源之前需要额外的输入。 这遵循了多轮旅行请求机制。 重试请求时，客户端包括 `inputResponses` ，如果由服务器提供，则在请求参数中包括 `requestState` .

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>Servers MAY also respond to &#96;resources/read&#96; with an &#96;InputRequiredResult&#96; to indicate that additional input is needed before the resource can be read. This follows the multi round-trip requests mechanism. When retrying the request, clients include &#96;inputResponses&#96; and, if provided by the server, &#96;requestState&#96; in the request parameters.</p></details>

或者，如果 `uri` 的计策是 `https://` ，客户端可以直接从网络获取资源。 更多信息请参见URI共同计划部分。

[Common URI Schemes section](https://modelcontextprotocol.io/specification/2026-07-28/server/resources#https//)

<details class="mcp-en"><summary>英文对照</summary><p>Alternatively, if the scheme of &#96;uri&#96; is &#96;https://&#96;, clients may fetch the resource directly from the web. See the Common URI Schemes section for more information.</p></details>

### 资源模板

资源模板允许服务器使用URI模板曝光参数化资源。 参数可以通过完成API自动完成。 这个操作支持帕吉化和缓冲。

[URI templates](https://datatracker.ietf.org/doc/html/rfc6570) · [自动补全](/mcp/zh/specification/2026-07-28/server/utilities/completion) · [分页](/mcp/zh/specification/2026-07-28/server/utilities/pagination) · [缓存](/mcp/zh/specification/2026-07-28/server/utilities/caching)

<details class="mcp-en"><summary>英文对照</summary><p>Resource templates allow servers to expose parameterized resources using URI templates. Arguments may be auto-completed through the completion API. This operation supports pagination and caching.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "method": "resources/templates/list",&#10;  "params": {&#10;    "cursor": "optional-cursor-value"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "resourceTemplates": [&#10;      {&#10;        "uriTemplate": "file:///{path}",&#10;        "name": "Project Files",&#10;        "title": "📁 Project Files",&#10;        "description": "Access files in the project directory",&#10;        "mimeType": "application/octet-stream",&#10;        "icons": [&#10;          {&#10;            "src": "https://example.com/folder-icon.png",&#10;            "mimeType": "image/png",&#10;            "sizes": ["48x48"]&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "nextCursor": "next-page-cursor",&#10;    "ttlMs": 300000,&#10;    "cacheScope": "public"&#10;  }&#10;}</code></pre>

### 已更改的通知

资源清单有变化时，已声明 `listChanged` 能力的服务器应该通知已打开 `subscriptions/listen` 流且指定 `resourcesListChanged: true` 的客户端。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>When the list of available resources changes, servers that declared the &#96;listChanged&#96; capability SHOULD send a notification to clients that have opened a &#96;subscriptions/listen&#96; stream with &#96;resourcesListChanged: true&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/resources/list_changed",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": "listen-1"&#10;    }&#10;  }&#10;}</code></pre>

### 订阅

客户端订阅更改特定资源通知，方法是与 `notifications.resourceSubscriptions` 列出的资源URI一起发送 `subscriptions/listen` 请求。 当被观看的资源发生变化时，服务器会在产生的流上发送 `notifications/resources/updated` .

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Clients subscribe to change notifications for specific resources by sending a &#96;subscriptions/listen&#96; request with the resource URIs listed in &#96;notifications.resourceSubscriptions&#96;. The server delivers &#96;notifications/resources/updated&#96; on the resulting stream whenever a watched resource changes.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/resources/updated",&#10;  "params": {&#10;    "_meta": { "io.modelcontextprotocol/subscriptionId": 4 },&#10;    "uri": "file:///project/src/main.rs"&#10;  }&#10;}</code></pre>

见全程协议力学的订阅(承认， `subscriptionId` 关联，和取消).

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>See Subscriptions for the full protocol mechanics (acknowledgment, &#96;subscriptionId&#96; correlation, and cancellation).</p></details>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Client,Server: Resource Discovery&#10;    Client-&gt;&gt;Server: resources/list&#10;    Server--&gt;&gt;Client: List of resources&#10;&#10;    Note over Client,Server: Resource Template Discovery&#10;    Client-&gt;&gt;Server: resources/templates/list&#10;    Server--&gt;&gt;Client: List of resource templates&#10;&#10;    Note over Client,Server: Resource Access&#10;    Client-&gt;&gt;Server: resources/read&#10;    Server--&gt;&gt;Client: Resource contents&#10;&#10;    Note over Client,Server: Subscribe to changes&#10;    Client-&gt;&gt;Server: subscriptions/listen (resourceSubscriptions)&#10;    Server--)Client: notifications/subscriptions/acknowledged&#10;&#10;    Note over Client,Server: Resource updated&#10;    Server--)Client: notifications/resources/updated&#10;    Client-&gt;&gt;Server: resources/read&#10;    Server--&gt;&gt;Client: Updated contents</code></pre>

## 数据类型

### 资源

资源定义包括：

<details class="mcp-en"><summary>英文对照</summary><p>A resource definition includes:</p></details>

- `uri` :资源的唯一标识符

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;uri&#96;: Unique identifier for the resource</p></details>

- `name` :资源名称。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;name&#96;: The name of the resource.</p></details>

- `title` :用于显示目的的资源的可选人读名称。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;title&#96;: Optional human-readable name of the resource for display purposes.</p></details>

- `description` :可选描述

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;description&#96;: Optional description</p></details>

- `icons` :在用户界面中显示的可选图标阵列

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;icons&#96;: Optional array of icons for display in user interfaces</p></details>

- `mimeType` :可选的MIME类型

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;mimeType&#96;: Optional MIME type</p></details>

- `annotations` :可选说明

[annotations](https://modelcontextprotocol.io/specification/2026-07-28/server/resources#annotations)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;annotations&#96;: Optional annotations</p></details>

- `size` :可选的字节大小

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;size&#96;: Optional size in bytes</p></details>

### 资源模板

资源模板定义包括：

<details class="mcp-en"><summary>英文对照</summary><p>A resource template definition includes:</p></details>

- `uriTemplate` :用于构建资源URI的URI模板

[URI template](https://datatracker.ietf.org/doc/html/rfc6570)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;uriTemplate&#96;: URI template for constructing resource URIs</p></details>

- `name` :资源模板的名称。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;name&#96;: The name of the resource template.</p></details>

- `title` :用于显示目的的资源模板的可选人读名称。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;title&#96;: Optional human-readable name of the resource template for display purposes.</p></details>

- `description` :可选描述

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;description&#96;: Optional description</p></details>

- `icons` :在用户界面中显示的可选图标阵列

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;icons&#96;: Optional array of icons for display in user interfaces</p></details>

- `mimeType` :可选的MIME类型，只有在匹配模板的所有资源具有相同类型时才包含

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;mimeType&#96;: Optional MIME type, only included if all resources that match the template have the same type</p></details>

- `annotations` :可选说明

[annotations](https://modelcontextprotocol.io/specification/2026-07-28/server/resources#annotations)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;annotations&#96;: Optional annotations</p></details>

### 资源目录

资源可以包含文本或二进制数据：

<details class="mcp-en"><summary>英文对照</summary><p>Resources can contain either text or binary data:</p></details>

#### 文本内容

*json*

<pre v-pre><code>{&#10;  "uri": "file:///example.txt",&#10;  "mimeType": "text/plain",&#10;  "text": "Resource content"&#10;}</code></pre>

#### 二进制内容

*json*

<pre v-pre><code>{&#10;  "uri": "file:///example.png",&#10;  "mimeType": "image/png",&#10;  "blob": "base64-encoded-data"&#10;}</code></pre>

### 说明

资源、资源模板和内容块支持可选说明，这些说明向客户提供如何使用或显示资源的提示：

<details class="mcp-en"><summary>英文对照</summary><p>Resources, resource templates and content blocks support optional annotations that provide hints to clients about how to use or display the resource:</p></details>

- `audience` :表示此资源预期对象的阵列。 有效值为 `"user"` 和 `"assistant"` . 例如， `["user", "assistant"]` 表示内容对两者都有用。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;audience&#96;: An array indicating the intended audience(s) for this resource. Valid values are &#96;"user"&#96; and &#96;"assistant"&#96;. For example, &#96;["user", "assistant"]&#96; indicates content useful for both.</p></details>

- `priority` :从0.0到1.0的编号，表示这一资源的重要性。 1的值表示"最重要的"(有效要求)，而0表示"最不重要"(完全可选).

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;priority&#96;: A number from 0.0 to 1.0 indicating the importance of this resource. A value of 1 means "most important" (effectively required), while 0 means "least important" (entirely optional).</p></details>

- `lastModified` :一个ISO 8601格式化的时间戳，表示资源最后一次修改的时间(例如 `"2025-01-12T15:00:58Z"` ).

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;lastModified&#96;: An ISO 8601 formatted timestamp indicating when the resource was last modified (e.g., &#96;"2025-01-12T15:00:58Z"&#96;).</p></details>

带有说明的示例资源：

<details class="mcp-en"><summary>英文对照</summary><p>Example resource with annotations:</p></details>

*json*

<pre v-pre><code>{&#10;  "uri": "file:///project/README.md",&#10;  "name": "README.md",&#10;  "title": "Project Documentation",&#10;  "mimeType": "text/markdown",&#10;  "annotations": {&#10;    "audience": ["user"],&#10;    "priority": 0.8,&#10;    "lastModified": "2025-01-12T15:00:58Z"&#10;  }&#10;}</code></pre>

客户端可以使用这些注释来：

<details class="mcp-en"><summary>英文对照</summary><p>Clients can use these annotations to:</p></details>

-根据预定受众过滤资源

<details class="mcp-en"><summary>英文对照</summary><p>- Filter resources based on their intended audience</p></details>

- 优先安排哪些资源应纳入背景

<details class="mcp-en"><summary>英文对照</summary><p>- Prioritize which resources to include in context</p></details>

- 以调整显示修改时间或排序

<details class="mcp-en"><summary>英文对照</summary><p>- Display modification times or sort by recency</p></details>

## 通用铀RI计划

协议定义了几个标准的URI方案。 这份清单并非详尽无遗——执行总是可以自由使用额外的、定制的URI计划。

<details class="mcp-en"><summary>英文对照</summary><p>The protocol defines several standard URI schemes. This list is not exhaustive—implementations are always free to use additional, custom URI schemes.</p></details>

### https://

曾代表网上可用的资源。

<details class="mcp-en"><summary>英文对照</summary><p>Used to represent a resource available on the web.</p></details>

服务器 应该 只有在客户端能够直接从网络上获取和加载资源时，才使用此方案—— 即不需要通过 MCP 服务器读取资源。

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD use this scheme only when the client is able to fetch and load the resource directly from the web on its own—that is, it doesn’t need to read the resource via the MCP server.</p></details>

对于其他用途案例，服务器 应该 更喜欢使用另一个URI方案，或者定义一个自定义方案，即使服务器本身会通过互联网下载资源内容。

<details class="mcp-en"><summary>英文对照</summary><p>For other use cases, servers SHOULD prefer to use another URI scheme, or define a custom one, even if the server will itself be downloading resource contents over the internet.</p></details>

### file://

用来识别行为类似文件系统的资源。 然而，资源不需要映射到实际的物理文件系统。

<details class="mcp-en"><summary>英文对照</summary><p>Used to identify resources that behave like a filesystem. However, the resources do not need to map to an actual physical filesystem.</p></details>

MCP 服务器 可以 以XDG MIME 类型识别文件：//资源，如 `inode/directory` ，以表示非常规文件(如目录)，否则没有标准MIME 类型。

[XDG MIME type](https://specifications.freedesktop.org/shared-mime-info-spec/0.14/ar01s02.html#id-1.3.14)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MAY identify file:// resources with an XDG MIME type, like &#96;inode/directory&#96;, to represent non-regular files (such as directories) that don’t otherwise have a standard MIME type.</p></details>

### git://

Git版本控制集成。

<details class="mcp-en"><summary>英文对照</summary><p>Git version control integration.</p></details>

### 自定义 URI 方案

自定义URI计划 必须 符合RFC3986，同时考虑到上述指导。

[RFC3986](https://datatracker.ietf.org/doc/html/rfc3986)

<details class="mcp-en"><summary>英文对照</summary><p>Custom URI schemes MUST be in accordance with RFC3986, taking the above guidance into account.</p></details>

## 错误处理

如果请求的资源不存在，服务器 必须 返回一个 JSON-RPC 错误，并带有代码 `-32602` (Invalid Params). 服务器 应该 返回 `-32603` 用于内部错误。

<details class="mcp-en"><summary>英文对照</summary><p>If the requested resource does not exist, servers MUST return a JSON-RPC error with code &#96;-32602&#96; (Invalid Params). Servers SHOULD return &#96;-32603&#96; for internal errors.</p></details>

对于倒置兼容性，客户端 应该 也接受 `-32002` 作为未发现错误的资源，因为先前的协议版本使用了这个代码。

<details class="mcp-en"><summary>英文对照</summary><p>For backwards compatibility, clients SHOULD also accept &#96;-32002&#96; as a resource not found error, as earlier protocol versions used this code.</p></details>

服务器 不得 返回一个不存在资源的空 `contents` 数组。 空数组是模糊的——它可能意味着资源存在，但没有内容，或者它根本不存在。

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST NOT return an empty &#96;contents&#96; array for a non-existent resource. An empty array is ambiguous—it could mean the resource exists but has no content, or that it doesn't exist at all.</p></details>

示例错误：

<details class="mcp-en"><summary>英文对照</summary><p>Example error:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 5,&#10;  "error": {&#10;    "code": -32602,&#10;    "message": "Resource not found",&#10;    "data": {&#10;      "uri": "file:///nonexistent.txt"&#10;    }&#10;  }&#10;}</code></pre>

## 安全注意事项

1. 服务器 必须 验证所有资源 URI

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST validate all resource URIs</p></details>

2. 对敏感资源实施访问控制 应该

<details class="mcp-en"><summary>英文对照</summary><p>2. Access controls SHOULD be implemented for sensitive resources</p></details>

3. 二进制数据 必须 被正确编码

<details class="mcp-en"><summary>英文对照</summary><p>3. Binary data MUST be properly encoded</p></details>

4. 运行前检查资源权限 应该

<details class="mcp-en"><summary>英文对照</summary><p>4. Resource permissions SHOULD be checked before operations</p></details>

5. 服务器 必须 将文件路径进行消毒，以防止目录在服务 `file://` 资源时发生 traversal attacks

<details class="mcp-en"><summary>英文对照</summary><p>5. Servers MUST sanitize file paths to prevent directory traversal attacks when serving &#96;file://&#96; resources</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
