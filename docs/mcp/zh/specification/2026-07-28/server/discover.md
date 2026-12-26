---
title: "服务发现"
outline: 2
prev: false
next: false
editLink: false
---

# 服务发现

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/server/discover.mdx)

> Discovery
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

客户端可以先调用 `server/discover`，一次查询服务器支持的协议版本、能力和身份信息。服务器必须实现这一方法。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;server/discover&#96; lets a client query a server's supported protocol versions, capabilities, and identity before sending any other requests. Servers MUST implement it.</p></details>

## 请求

请求不需要额外的业务参数，只需包含每个请求都必须携带的 `_meta` 元数据。

<details class="mcp-en"><summary>英文对照</summary><p>The request carries no body parameters beyond the standard &#96;_meta&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "discover-1",&#10;  "method": "server/discover",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;}</code></pre>

## 响应

服务器在响应中列出支持的协议版本、能力和身份。这个操作支持缓存。

[缓存](/mcp/zh/specification/2026-07-28/server/utilities/caching)

<details class="mcp-en"><summary>英文对照</summary><p>The server replies with its supported protocol versions, capabilities, and identity. This operation supports caching.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "discover-1",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "supportedVersions": ["2026-07-28"],&#10;    "capabilities": {&#10;      "tools": {},&#10;      "resources": {}&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/serverInfo": {&#10;        "name": "ExampleServer",&#10;        "version": "1.0.0"&#10;      }&#10;    },&#10;    "instructions": "This server provides weather and resource utilities.",&#10;    "ttlMs": 3600000,&#10;    "cacheScope": "public"&#10;  }&#10;}</code></pre>

## 何时调用

客户端可以直接调用任意 RPC，在服务器不支持所选版本时处理 `UnsupportedProtocolVersionError`。在以下两种场景中，主动调用 `server/discover` 尤其有用。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Calling &#96;server/discover&#96; is optional for clients — a client may invoke any RPC inline and handle &#96;UnsupportedProtocolVersionError&#96; if the server does not support the requested version. However, &#96;server/discover&#96; is useful in two scenarios:</p></details>

- 展示服务器信息。使用服务器之前无须先执行发现操作，但这样可以一次取回身份、能力和版本。客户端可以直接展示它支持的能力，无须分别向 `tools/list`、`prompts/list` 和 `resources/list` 发出探测请求。

<details class="mcp-en"><summary>英文对照</summary><p>- Presenting server information. While a client doesn't need to call &#96;server/discover&#96; to use the server, it's a convenient way to retrieve the server's identity, capabilities, and supported versions in a single request. For example, a client can present the capabilities a server supports from a single &#96;server/discover&#96; response instead of probing with separate &#96;tools/list&#96;, &#96;prompts/list&#96;, and &#96;resources/list&#96; requests.</p></details>

- 探测 stdio 兼容性。stdio 没有逐请求的 HTTP 状态码来指导回退。同时兼容新版和旧版握手的客户端应该先发出 `server/discover`。具体回退规则见 stdio 的向后兼容章节。

[标准输入输出（stdio）](/mcp/zh/specification/2026-07-28/basic/transports/stdio)

<details class="mcp-en"><summary>英文对照</summary><p>- stdio backward-compatibility probe. On stdio, there is no per-request HTTP status code to drive fallback. A client that supports both modern (per-request &#96;_meta&#96;) and legacy (&#96;initialize&#96; handshake) servers SHOULD send &#96;server/discover&#96; first; see stdio: Backward Compatibility for the fallback rules.</p></details>

完整流程见协议版本协商。未知方法对应的 HTTP 状态码见传输规范中的协议版本请求头一节。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning) · [Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>See Protocol Version Negotiation for the full version-selection flow. For HTTP-specific status codes returned for unknown methods, see the Protocol Version Header section in Transports.</p></details>

## 数据类型

### 发现结果

发现结果包括以下信息。

<details class="mcp-en"><summary>英文对照</summary><p>A discovery result includes:</p></details>

- `supportedVersions` 列出服务器支持的版本。客户端应该从中选择一个版本发送后续请求。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;supportedVersions&#96;: Protocol versions the server supports. The client should choose one of these for subsequent requests.</p></details>

- `capabilities` 描述服务器支持的工具、资源和提示模板等能力。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;capabilities&#96;: Capabilities the server supports (tools, resources, prompts, etc.)</p></details>

- `_meta['io.modelcontextprotocol/serverInfo']` 描述服务端软件名称和版本。服务器应该提供此字段。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;_meta['io.modelcontextprotocol/serverInfo']&#96;: Name and version of the server software. Servers SHOULD include this field.</p></details>

- `instructions` 为可选的自然语言指引，帮助大语言模型有效使用该服务。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;instructions&#96;: Optional natural-language guidance for LLMs on how to use this server effectively</p></details>

**说明**

`serverInfo` 由服务器自行报告，协议不会验证其真实性。它用于展示、记录日志和调试。客户端不应据此改变行为，也不应以此作出安全决策。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;serverInfo&#96; is self-reported by the server and is not verified by the protocol. It is intended for display, logging, and debugging. Clients SHOULD NOT use it to change their behavior, and SHOULD NOT rely on it for security decisions.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
