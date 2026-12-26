---
title: "日志"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 日志

[译文目录](/mcp/official)　/　2025-03-26 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-03-26/server/utilities/logging.mdx)

> Logging
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP ) 提供了服务器向客户端发送结构化日志消息的标准化方式。 客户端可以通过设定最小日志级别来控制日志动词，服务器发送包含严重级别，可选日志名称，以及任意的JSON序列数据的通知。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to send structured log messages to clients. Clients can control logging verbosity by setting minimum log levels, with servers sending notifications containing severity levels, optional logger names, and arbitrary JSON-serializable data.</p></details>

## 用户交互模式

执行可以自由地通过任何适合其需要的接口模式来曝光记录——协议本身并没有规定任何具体的用户互动模式。

<details class="mcp-en"><summary>英文对照</summary><p>Implementations are free to expose logging through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

## 能力

发送日志消息通知的服务器 必须 声明 `logging` 能力：

<details class="mcp-en"><summary>英文对照</summary><p>Servers that emit log message notifications MUST declare the &#96;logging&#96; capability:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "logging": {}&#10;  }&#10;}</code></pre>

## 日志级别

协议遵循 RFC 5424 中指定的标准syslog重度水平：

[RFC 5424](https://datatracker.ietf.org/doc/html/rfc5424#section-6.2.1)

<details class="mcp-en"><summary>英文对照</summary><p>The protocol follows the standard syslog severity levels specified in RFC 5424:</p></details>

| 职等<br><small>Level</small> | 说明<br><small>Description</small> | 示例使用大小写<br><small>Example Use Case</small> |
| --- | --- | --- |
| 调试<br><small>debug</small> | 详细调试信息<br><small>Detailed debugging information</small> | 函数出入口<br><small>Function entry/exit points</small> |
| 提示<br><small>info</small> | 一般信息信息<br><small>General informational messages</small> | 更新运行进度<br><small>Operation progress updates</small> |
| 通知<br><small>notice</small> | 正常但重大的事件<br><small>Normal but significant events</small> | 配置变化<br><small>Configuration changes</small> |
| 警告<br><small>warning</small> | 警告条件<br><small>Warning conditions</small> | 弃用特性使用<br><small>Deprecated feature usage</small> |
| 错误<br><small>error</small> | 错误条件<br><small>Error conditions</small> | 操作失败<br><small>Operation failures</small> |
| 关键<br><small>critical</small> | 危急情况<br><small>Critical conditions</small> | 系统组件失败<br><small>System component failures</small> |
| 提醒( L)<br><small>alert</small> | 必须立即采取行动<br><small>Action must be taken immediately</small> | 发现的数据腐败<br><small>Data corruption detected</small> |
| 紧急<br><small>emergency</small> | 系统无法使用<br><small>System is unusable</small> | 系统全失败<br><small>Complete system failure</small> |

## 协议消息

### 设置日志级别

要配置最小日志级别，客户端 可以 发送一个 `logging/setLevel` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>To configure the minimum log level, clients MAY send a &#96;logging/setLevel&#96; request:</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "logging/setLevel",&#10;  "params": {&#10;    "level": "info"&#10;  }&#10;}</code></pre>

### 日志消息通知

服务器使用 `notifications/message` 通知发送日志消息：

<details class="mcp-en"><summary>英文对照</summary><p>Servers send log messages using &#96;notifications/message&#96; notifications:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/message",&#10;  "params": {&#10;    "level": "error",&#10;    "logger": "database",&#10;    "data": {&#10;      "error": "Connection failed",&#10;      "details": {&#10;        "host": "localhost",&#10;        "port": 5432&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Client,Server: Configure Logging&#10;    Client-&gt;&gt;Server: logging/setLevel (info)&#10;    Server--&gt;&gt;Client: Empty Result&#10;&#10;    Note over Client,Server: Server Activity&#10;    Server--)Client: notifications/message (info)&#10;    Server--)Client: notifications/message (warning)&#10;    Server--)Client: notifications/message (error)&#10;&#10;    Note over Client,Server: Level Change&#10;    Client-&gt;&gt;Server: logging/setLevel (error)&#10;    Server--&gt;&gt;Client: Empty Result&#10;    Note over Server: Only sends error level&lt;br/&gt;and above</code></pre>

## 错误处理

服务器 应该 返回常见故障的标准 JSON-RPC 错误：

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD return standard JSON-RPC errors for common failure cases:</p></details>

- 无效的日志级别： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid log level: &#96;-32602&#96; (Invalid params)</p></details>

- 配置错误： `-32603` (内部错误)

<details class="mcp-en"><summary>英文对照</summary><p>- Configuration errors: &#96;-32603&#96; (Internal error)</p></details>

## 实现注意事项

1. 服务器 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers SHOULD:</p></details>

- 速率限制日志消息

<details class="mcp-en"><summary>英文对照</summary><p>- Rate limit log messages</p></details>

- 将相关背景纳入数据领域

<details class="mcp-en"><summary>英文对照</summary><p>- Include relevant context in data field</p></details>

- 使用一致的日志名称

<details class="mcp-en"><summary>英文对照</summary><p>- Use consistent logger names</p></details>

- 清除敏感信息

<details class="mcp-en"><summary>英文对照</summary><p>- Remove sensitive information</p></details>

2. 客户端 可以 :

<details class="mcp-en"><summary>英文对照</summary><p>2. Clients MAY:</p></details>

- 正在UI中显示日志信息

<details class="mcp-en"><summary>英文对照</summary><p>- Present log messages in the UI</p></details>

- 执行日志过滤/搜索

<details class="mcp-en"><summary>英文对照</summary><p>- Implement log filtering/search</p></details>

- 显示视觉严重性

<details class="mcp-en"><summary>英文对照</summary><p>- Display severity visually</p></details>

- 持久日志信息

<details class="mcp-en"><summary>英文对照</summary><p>- Persist log messages</p></details>

## 安全

1. 日志消息 不得 包含：

<details class="mcp-en"><summary>英文对照</summary><p>1. Log messages MUST NOT contain:</p></details>

- 全权证书或机密

<details class="mcp-en"><summary>英文对照</summary><p>- Credentials or secrets</p></details>

- 个人身份资料

<details class="mcp-en"><summary>英文对照</summary><p>- Personal identifying information</p></details>

- 有助于攻击的内部系统细节

<details class="mcp-en"><summary>英文对照</summary><p>- Internal system details that could aid attacks</p></details>

2. 执行 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>2. Implementations SHOULD:</p></details>

- 限制费率的信息

<details class="mcp-en"><summary>英文对照</summary><p>- Rate limit messages</p></details>

- 验证所有数据字段

<details class="mcp-en"><summary>英文对照</summary><p>- Validate all data fields</p></details>

- 控制日志访问

<details class="mcp-en"><summary>英文对照</summary><p>- Control log access</p></details>

- 敏感内容监测器

<details class="mcp-en"><summary>英文对照</summary><p>- Monitor for sensitive content</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
