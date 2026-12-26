---
title: "分页"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 分页

[译文目录](/mcp/official)　/　Draft · 草案，内容可能变化　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/draft/server/utilities/pagination.mdx)

> Pagination
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )支持可能返回大结果集的 pagining 列表操作。 插座使服务器能够产生较小的块结果，而不是一次全部。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) supports paginating list operations that may return large result sets. Pagination allows servers to yield results in smaller chunks rather than all at once.</p></details>

上网与外部服务连接时，加固尤其重要，但也有利于当地融合，避免出现与大数据集有关的业绩问题。

<details class="mcp-en"><summary>英文对照</summary><p>Pagination is especially important when connecting to external services over the internet, but also useful for local integrations to avoid performance issues with large data sets.</p></details>

**说明**

为便于阅读，本页的请求示例省略了 `_meta` 请求元数据（`io.modelcontextprotocol/protocolVersion`、`io.modelcontextprotocol/clientInfo` 和 `io.modelcontextprotocol/clientCapabilities`）。实际发送的每个请求都必须包含 `_meta` 中的必填字段，详见 `_meta`。

[基础协议概览](/mcp/zh/specification/draft/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request examples on this page omit the &#96;_meta&#96; request metadata (&#96;io.modelcontextprotocol/protocolVersion&#96;, &#96;io.modelcontextprotocol/clientInfo&#96;, and &#96;io.modelcontextprotocol/clientCapabilities&#96;). Every request MUST include the required &#96;_meta&#96; fields; see &#96;_meta&#96;.</p></details>

## 贴子模型

MCP 中的Pgination使用不透明的光标方法，而不是编号页。

<details class="mcp-en"><summary>英文对照</summary><p>Pagination in MCP uses an opaque cursor-based approach, instead of numbered pages.</p></details>

- 光标是一个不透明的字符串符号，代表了结果集中的位置

<details class="mcp-en"><summary>英文对照</summary><p>- The cursor is an opaque string token, representing a position in the result set</p></details>

- 页面大小由服务器决定，客户端 不得 假设固定的页面大小

<details class="mcp-en"><summary>英文对照</summary><p>- Page size is determined by the server, and clients MUST NOT assume a fixed page size</p></details>

## 响应格式

服务器发送包括以下内容的响应时开始 Pagenation:

<details class="mcp-en"><summary>英文对照</summary><p>Pagination starts when the server sends a response that includes:</p></details>

- 成果的当前一页

<details class="mcp-en"><summary>英文对照</summary><p>- The current page of results</p></details>

- 备选 `nextCursor` 如果存在更多结果，则字段

<details class="mcp-en"><summary>英文对照</summary><p>- An optional &#96;nextCursor&#96; field if more results exist</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "123",&#10;  "result": {&#10;    "resultType": "complete",&#10;    "resources": [...],&#10;    "nextCursor": "eyJwYWdlIjogM30=",&#10;    "ttlMs": 300000,&#10;    "cacheScope": "public"&#10;  }&#10;}</code></pre>

## 请求格式

收到光标后，客户端可以通过发出包括光标在内的请求来\_继续\_开始：

<details class="mcp-en"><summary>英文对照</summary><p>After receiving a cursor, the client can _continue_ paginating by issuing a request including that cursor:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "124",&#10;  "method": "resources/list",&#10;  "params": {&#10;    "cursor": "eyJwYWdlIjogM30="&#10;  }&#10;}</code></pre>

## 倾角流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: List Request (no cursor)&#10;    loop Pagination Loop&#10;      Server--&gt;&gt;Client: Page of results + nextCursor&#10;      Client-&gt;&gt;Server: List Request (with cursor)&#10;    end</code></pre>

## 支持植入的操作

以下 MCP 操作支持pagination:

<details class="mcp-en"><summary>英文对照</summary><p>The following MCP operations support pagination:</p></details>

`resources/list` - 列出可用的资源

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;resources/list&#96; - List available resources</p></details>

- `resources/templates/list` - 列表资源模板

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;resources/templates/list&#96; - List resource templates</p></details>

`prompts/list` - 列出可用的提示

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;prompts/list&#96; - List available prompts</p></details>

`tools/list` - 列出可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;tools/list&#96; - List available tools</p></details>

## 实现指南

1. 服务器 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers SHOULD:</p></details>

- 提供稳定的光标

<details class="mcp-en"><summary>英文对照</summary><p>- Provide stable cursors</p></details>

- 优雅地处理无效光标

<details class="mcp-en"><summary>英文对照</summary><p>- Handle invalid cursors gracefully</p></details>

2. 客户端 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD:</p></details>

- 将缺失的 `nextCursor` 当作结果的结尾

<details class="mcp-en"><summary>英文对照</summary><p>- Treat a missing &#96;nextCursor&#96; as the end of results</p></details>

- 支持标定的和非标定的流量

<details class="mcp-en"><summary>英文对照</summary><p>- Support both paginated and non-paginated flows</p></details>

3. 客户端 必须 将光标视为不透明符号：

<details class="mcp-en"><summary>英文对照</summary><p>3. Clients MUST treat cursors as opaque tokens:</p></details>

-不要假设光标格式

<details class="mcp-en"><summary>英文对照</summary><p>- Don't make assumptions about cursor format</p></details>

-不要试图分析或修改光标

<details class="mcp-en"><summary>英文对照</summary><p>- Don't attempt to parse or modify cursors</p></details>

-除了是否提供了非虚值之外，不要根据光标值作出任何确定(例如空字符串是有效的光标，因此 不得 将作为结果的结束处理)

<details class="mcp-en"><summary>英文对照</summary><p>- Don't make any determination based on cursor value other than whether a non-null value was provided (e.g. an empty string is a valid cursor and thus MUST NOT be treated as the end of results)</p></details>

## 错误处理

无效光标 应该 导致代码-32602(无效参数)出错。

<details class="mcp-en"><summary>英文对照</summary><p>Invalid cursors SHOULD result in an error with code -32602 (Invalid params).</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
