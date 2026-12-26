# 旧服务迁移与五版实测

## 切换版本时改哪里

| 2025-11-25 及以前常见做法 | 2026-07-28 迁移目标 |
|---|---|
| 初始化时保存版本和能力 | 每次从请求元数据读取。服务实现 `server/discover` |
| 依据连接保存工作上下文 | 业务状态放入显式句柄，工具参数携带。每次重新检查句柄归属 |
| 用 `Mcp-Session-Id` 绑定某个实例 | 移除协议会话依赖，确保任一副本能处理请求 |
| GET 打开全局 SSE，Last-Event-ID 恢复 | 用 POST 响应流和 `subscriptions/listen`。断流后新 ID 重新发请求 |
| 服务主动发起征询 | 返回 `input_required`，由客户端补充回答并重试 |
| 客户端 DCR 动态注册 | 新实现优先考虑 Client ID Metadata Documents，DCR 已弃用但仍可兼容 |
| MCP ping、全局日志级别 | 使用独立健康端点和应用遥测。协议日志级别按请求设置 |

## 双栈客户端的判断顺序

**stdio** 先发 `server/discover`。成功或收到可识别的现代错误时，按照现代规则处理。旧服务可能不认识这个方法，返回其他错误或不应答。设置探测超时，支持旧版时再转入 initialize 流程。

**HTTP** 尝试现代请求。遇到 HTTP 400 先看响应体。`-32020` 表示请求头有问题，`-32021` 表示缺少必要客户端能力，`-32022` 表示不支持请求版本。它们都说明对方理解现代协议。若 400 没有可识别的现代错误，双栈客户端才考虑旧握手。401、403 应先查身份与访问控制。

纯旧客户端不会自己学会现代协议。要让现有用户逐步迁移，可先部署双栈服务，再按协议版本统计请求量和失败率。对没有共同版本的组合，明确提示升级。不要在错误时盲目重放会产生副作用的工具。

## 用 Python 复现五次探测

先按 [实验一](./python.md) 安装依赖。在 `examples/mcp` 中执行 `python versions.py`。脚本每轮拉起全新的进程，通过标准输入输出直接传 JSON 行，绕开自动版本选择。

```text
2024-11-05 OK resultType: - structuredContent: True
2025-03-26 OK resultType: - structuredContent: True
2025-06-18 OK resultType: - structuredContent: True
2025-11-25 OK resultType: - structuredContent: True
2026-07-28 OK resultType: complete structuredContent: True
```

这是 Python 3.12 与官方 `mcp==2.4.1` 的本地结果。短横表示调用结果中缺少该字段。这里只验证了版本处理、工具发现和一次成功调用。没有验证所有历史特性、OAuth 服务器或 AWS 托管端点的兼容性。

::: details 查看可运行的版本探测器
<<< ../../examples/mcp/versions.py
:::

## 发布前怎样做回归

1. 保留一条旧客户端链路，再用新版客户端调用同一只读工具，比较业务字段。
2. 固定查询对象，模拟 HTTP 头被代理删除、凭据过期、重复请求、取消以及跨副本处理。
3. 记录协议版本、方法、耗时分位数与错误码。新版协议错误上升时把流量切回已验证过的双栈版本。
4. 确认旧客户端没有流量依赖后，再评估移除兼容层。

参考 [兼容矩阵](https://modelcontextprotocol.io/specification/2026-07-28/basic/lifecycle#compatibility-matrix) 和 [2026-07-28 变更记录](https://modelcontextprotocol.io/specification/2026-07-28/changelog)。
