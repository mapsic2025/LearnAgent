---
title: "连通性检查（Ping）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 连通性检查（Ping）

[译文目录](/mcp/official)　/　2025-03-26 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-03-26/basic/utilities/ping.mdx)

> Ping
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 包括一个可选的打键机制，允许任何一方验证对方是否仍然响应，连接是否还活着。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol includes an optional ping mechanism that allows either party to verify that their counterpart is still responsive and the connection is alive.</p></details>

## 概览

平调功能通过简单的请求/响应模式实现。 客户端或服务器可以通过发送 `ping` 请求启动一个ping.

<details class="mcp-en"><summary>英文对照</summary><p>The ping functionality is implemented through a simple request/response pattern. Either the client or server can initiate a ping by sending a &#96;ping&#96; request.</p></details>

## 消息格式

平按请求是标准 JSON-RPC 请求，没有参数：

<details class="mcp-en"><summary>英文对照</summary><p>A ping request is a standard JSON-RPC request with no parameters:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "123",&#10;  "method": "ping"&#10;}</code></pre>

## 行为要求

1. 接收器 必须 迅速响应，空回复：

<details class="mcp-en"><summary>英文对照</summary><p>1. The receiver MUST respond promptly with an empty response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": "123",&#10;  "result": {}&#10;}</code></pre>

2. 如果在合理超时期限内未收到答复，发送方 可以 :

<details class="mcp-en"><summary>英文对照</summary><p>2. If no response is received within a reasonable timeout period, the sender MAY:</p></details>

- 考虑一下连接的停滞

<details class="mcp-en"><summary>英文对照</summary><p>- Consider the connection stale</p></details>

- 终止连接

<details class="mcp-en"><summary>英文对照</summary><p>- Terminate the connection</p></details>

- 尝试重新连接程序

<details class="mcp-en"><summary>英文对照</summary><p>- Attempt reconnection procedures</p></details>

## 用法图案

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Sender&#10;    participant Receiver&#10;&#10;    Sender-&gt;&gt;Receiver: ping request&#10;    Receiver-&gt;&gt;Sender: empty response</code></pre>

## 实现注意事项

- 执行 应该 定期发布检测连接健康的提示

<details class="mcp-en"><summary>英文对照</summary><p>- Implementations SHOULD periodically issue pings to detect connection health</p></details>

- 应该 的频率可以配置

<details class="mcp-en"><summary>英文对照</summary><p>- The frequency of pings SHOULD be configurable</p></details>

- 暂停 应该 适合网络环境

<details class="mcp-en"><summary>英文对照</summary><p>- Timeouts SHOULD be appropriate for the network environment</p></details>

- 避免过度打 应该 以减少网络管理费

<details class="mcp-en"><summary>英文对照</summary><p>- Excessive pinging SHOULD be avoided to reduce network overhead</p></details>

## 错误处理

- 暂停 应该 作为连接故障处理

<details class="mcp-en"><summary>英文对照</summary><p>- Timeouts SHOULD be treated as connection failures</p></details>

- 多次失败的 pings 可以 触发连接重置

<details class="mcp-en"><summary>英文对照</summary><p>- Multiple failed pings MAY trigger connection reset</p></details>

- 实施 应该 诊断的日志编码故障

<details class="mcp-en"><summary>英文对照</summary><p>- Implementations SHOULD log ping failures for diagnostics</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
