---
title: "日志"
outline: 2
prev: false
next: false
editLink: false
---

# 日志

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/server/utilities/logging.mdx)

> Logging
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**警告**

弃用：日志记录功能作为协议版本 `2026-07-28` ( SEP -2577)的弃用。 根据特征生命周期政策，在修订后，在修订后至少12个月内，它才有资格被除名。 新实现不应再采用该功能。已有实现应该在 stdio 下改用 `stderr` 记录日志，或使用 OpenTelemetry 实现结构化可观测性。 参见已弃用的特征注册。

[SEP-2577](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577) · [功能生命周期与弃用](/mcp/zh/community/feature-lifecycle) · [OpenTelemetry](https://opentelemetry.io/) · [已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated: The Logging feature is deprecated as of protocol version &#96;2026-07-28&#96; (SEP-2577). Under the feature lifecycle policy, it remains in the specification for at least twelve months after this revision's release before it becomes eligible for removal. New implementations SHOULD NOT adopt it; existing implementations SHOULD migrate to logging to &#96;stderr&#96; for stdio transports, or to OpenTelemetry for structured observability. See the deprecated features registry.</p></details>

模型上下文协议 ( MCP ) 提供了服务器向客户端发送结构化日志消息的标准化方式。 客户端通过 `_meta` 控制日志动词/请求，服务器发送包含严重级，可选日志名称，以及任意的JSON-序列大小数据的通知。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to send structured log messages to clients. Clients control logging verbosity per-request via &#96;_meta&#96;, with servers sending notifications containing severity levels, optional logger names, and arbitrary JSON-serializable data.</p></details>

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

## 请求日志消息

### 按请求日志级别

要接收特定请求的日志信息，请在请求的 `_meta` 中包含 `io.modelcontextprotocol/logLevel` . 服务器 不得 发送 `notifications/message` 请求不包括此字段。

<details class="mcp-en"><summary>英文对照</summary><p>To receive log messages for a specific request, include &#96;io.modelcontextprotocol/logLevel&#96; in the request's &#96;_meta&#96;. The server MUST NOT emit &#96;notifications/message&#96; for a request that does not include this field.</p></details>

当字段出现时，服务器 可以 在最后回复之前，在请求的响应流中发送 `notifications/message` 级或以上的通知。 `notifications/message` 是请求范围：服务器 不得 在 `subscriptions/listen` 个流或除对设置日志级别的请求作出回复的流以外的任何流上发送。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>When the field is present, the server MAY send &#96;notifications/message&#96; notifications at or above the requested level on the response stream of that request, before the final response. &#96;notifications/message&#96; is request-scoped: the server MUST NOT deliver it on a &#96;subscriptions/listen&#96; stream or on any stream other than the one carrying the response to the request that set the log level.</p></details>

## 协议消息

### 日志消息通知

服务器使用 `notifications/message` 通知发送日志消息：

<details class="mcp-en"><summary>英文对照</summary><p>Servers send log messages using &#96;notifications/message&#96; notifications:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/message",&#10;  "params": {&#10;    "level": "error",&#10;    "logger": "database",&#10;    "data": {&#10;      "error": "Connection failed",&#10;      "details": {&#10;        "host": "localhost",&#10;        "port": 5432&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

## 错误处理

如果请求的 `_meta` 中 `io.modelcontextprotocol/logLevel` 的值不是可识别的日志级别，服务器应该用标准 JSON-RPC 错误拒绝该请求。

[log level](https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/logging#log-levels)

<details class="mcp-en"><summary>英文对照</summary><p>If the &#96;io.modelcontextprotocol/logLevel&#96; value carried in a request's &#96;_meta&#96; is not a recognized log level, the server SHOULD reject that request with a standard JSON-RPC error:</p></details>

- 无效的日志级别： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid log level: &#96;-32602&#96; (Invalid params)</p></details>

- 内部错误： `-32603` (内部错误)

<details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: &#96;-32603&#96; (Internal error)</p></details>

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
