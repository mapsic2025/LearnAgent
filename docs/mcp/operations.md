# 部署、缓存与排障

## 设计一个团队内部的 HTTP 服务

以下是部署建议，配套 Python 示例仅用于本地。GitHub Pages 只托管文档和浏览器演示，不运行 Python，也不需要 AWS 凭据。

```text
获准的 MCP 客户端
      │ HTTPS / OAuth
      ▼
受控入口或内部负载均衡器
      │ POST /mcp   保留请求头与响应流
      ├── Python 副本 A ─┐
      └── Python 副本 B ─┴── 工作负载角色 → CloudWatch
```

1. 先把客户端身份映射到允许访问的账号、区域和工具。切勿让模型直接指定任意角色 ARN。
2. 为入口配置 TLS、Origin 检查、请求大小与速率限制。独立实现不含客户数据的 `/healthz`，不用旧 GET SSE 或 MCP ping 探活。
3. 业务状态放在跨副本可用的受控存储中。句柄要有归属和过期时间。解绑协议会话不等于可以忽略业务状态。
4. 测试一个副本发出 input_required，另一个副本能安全接手后续请求。设置请求超时、取消传播和并发上限。断流后先核对外部副作用，再决定是否发起新请求。
5. 将 SDK、服务镜像、MCP 日期与允许的工具清单一起记录到发布清单。升级前用 [版本探测器](./migration.md) 和只读请求回归。

## 缓存的六种结果

以下操作的新版普通完成结果必须带 `ttlMs` 与 `cacheScope`。

| 对象 | 方法 |
|---|---|
| 服务发现 | `server/discover` |
| 能力清单 | `tools/list`、`prompts/list`、`resources/list`、`resources/templates/list` |
| 资源内容 | `resources/read` |

`ttlMs` 表示可视为新鲜的毫秒数，0 表示应立即视为过期。`public` 允许跨调用者复用，`private` 只能在同一授权上下文复用。不同访问令牌不得共享私有缓存。缓存键要区分方法、影响结果的参数及分页 cursor。清单变化时主动失效。

`input_required` 是中间结果，不缓存。携带 `inputResponses` 或 `requestState` 的多轮重试结果也不能缓存。`tools/call` 不在上表中。不要因为工具清单允许缓存，就把用户 A 的实时告警数据返回给用户 B。

## 分层定位故障

| 症状 | 检查位置 | 首选动作 |
|---|---|---|
| stdio 一直等待 | 进程与管道 | 核对绝对路径和解释器，检查 stdout 是否混入普通日志 |
| HTTP 400 / -32020 | 传输 | 检查版本、方法、名称与正文，复现 [请求头实验](./http.md) |
| -32021 | 客户端能力 | 查看本次声明与服务所需能力，不能提供时提示能力缺失 |
| -32022 | 版本 | 读取 `error.data.supported` 并求交集 |
| HTTP 401 或 403 | 入口与授权 | 检查令牌受众、scope、过期时间和 Origin，确认请求是否已到工具 |
| HTTP 200、isError 为真 | 工具 | 查参数校验、AWS 凭据或下游拒绝，不把 HTTP 成功计作工具成功 |
| 能列清单，调用时 AccessDenied | AWS IAM | 确认真正的执行角色、资源 ARN 和 API 动作 |
| 响应流被切断 | 负载均衡器与应用 | 查空闲超时、缓冲、实例退出时间和实际业务结果 |

## 上线时看哪些指标

建议分别统计请求吞吐、协议错误率、工具失败率、AWS 节流次数、端到端 p95 延迟、订阅断开次数。告警处于 ALARM 是业务数据，不应算成 MCP 查询失败。按协议版本与工具名分组，避免把每个请求 ID 作为 CloudWatch 指标维度。

新版支持通过 `_meta` 传播 OpenTelemetry 的 traceparent、tracestate 和 baggage。只传允许的追踪信息，避免在日志或追踪字段写入令牌、输入全文、原始日志与不透明状态。建议维护一条合成只读检查，周期性验证发现、列举、调用和输出 Schema。

原文　[缓存](https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/caching) · [传输](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) · [SDK 部署](https://py.sdk.modelcontextprotocol.io/run/deploy/) · [SDK 遥测](https://py.sdk.modelcontextprotocol.io/run/opentelemetry/)
