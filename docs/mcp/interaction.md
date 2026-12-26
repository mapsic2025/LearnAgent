# 多轮输入、订阅与 Tasks

工具有时只需要几毫秒，有时缺一个条件，有时要等一条日志查询。2026-07-28 对这些情况采用了不同的消息流程。

| 具体情况 | 适合的流程 |
|---|---|
| 立刻读到告警 | `tools/call` 返回 complete |
| 需要用户指定观察窗口 | 多轮往返请求 MRTR |
| 用户想知道排障手册何时更新 | `subscriptions/listen` |
| 查询需要长时间运行，双方支持 Tasks | 官方 Tasks 扩展 |
| CloudWatch Logs 已返回 queryId | 也可用普通查询工具按 ID 取结果，不要求实现 Tasks |

## MRTR 如何补充输入

过去服务端能在会话里主动回问客户端。新版把问题放进本次请求的结果里。以下是假想的 `investigate` 工具，客户端已声明对应的表单征询能力。仅展示响应的 result 片段，离线实验中的 `alarm_snapshot` 不需要这个流程。

```json
{
  "resultType": "input_required",
  "inputRequests": {
    "window": {
      "method": "elicitation/create",
      "params": {
        "message": "要检查最近多少分钟？",
        "requestedSchema": {
          "type": "object",
          "properties": {"minutes": {"type": "integer", "minimum": 1, "maximum": 60}},
          "required": ["minutes"]
        }
      }
    }
  },
  "requestState": "opaque-example"
}
```

用户同意检查最近 15 分钟后，用**新的 JSON-RPC id** 重发原方法与参数，保留每次都需要的 `_meta`。将下列字段并入原 `params`，和 `arguments` 同级。

```json
{
  "inputResponses": {
    "window": {"action": "accept", "content": {"minutes": 15}}
  },
  "requestState": "opaque-example"
}
```

`window` 把问题与回答对应起来。若服务发了 `requestState` 就原样回传，没发就不要添加。客户端不解析它，也不能把它串到其他请求里。服务端要验证状态完整性、有效期和调用者身份，再重新检查权限。不能默认用户会回答，更不能在等确认前执行写操作。

**工程建议**：限制往返次数和总时长，用户拒绝时停止依赖该输入的操作。凭据不放到表单中。URL 模式的外部操作通过重试了解结果，旧版的 `notifications/elicitation/complete` 已移除。

## 谁来接收更新

- **请求进展**。例如正在查询一批文件，`notifications/progress` 跟随原调用的响应流。协议日志也沿原流返回，只有请求指定 `io.modelcontextprotocol/logLevel` 时才能发送相应消息。
- **持续订阅**。发送 `subscriptions/listen` 并选择关心的变化。首条消息是 `notifications/subscriptions/acknowledged`。检查服务实际确认的过滤条件，并根据 `_meta` 中的 `io.modelcontextprotocol/subscriptionId` 归属通知。
- **中断后恢复**。重新发起订阅并重新读取当前状态，不靠 Last-Event-ID 补发。工具清单变化应重新列举，不能由此推断某条 CloudWatch 告警已经改变。

可选过滤条件包括 `toolsListChanged`、`promptsListChanged`、`resourcesListChanged` 和按 URI 指定的 `resourceSubscriptions`。想实时接收 AWS 告警，仍需服务端将业务事件映射成可订阅资源，或沿用现有告警通知链路。

## 长任务脱离核心协议

双方应在能力的 `extensions` 中声明 `io.modelcontextprotocol/tasks`。支持时，服务可直接返回任务句柄。客户端用 `tasks/get` 轮询，任务需要补充信息时通过 `tasks/update` 递交回答，取消用 `tasks/cancel`。旧的阻塞式 `tasks/result` 和 `tasks/list` 不属于这套新接口。

任务 ID 标识工作，JSON-RPC id 标识某一次通信，CloudWatch queryId 标识 AWS 侧查询。取消 MCP 任务是否会停止云端查询，要检查工具实现，并单独验证 AWS 侧状态。

**规范原文**　[多轮请求](https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr) · [订阅](https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/subscriptions) · [Tasks 扩展](https://modelcontextprotocol.io/extensions/tasks/overview)
