# 请求、发现与结果

以下按 [2026-07-28 生命周期](https://modelcontextprotocol.io/specification/2026-07-28/basic/lifecycle) 解读。目标是看懂一条请求如何在没有初始化会话的情况下独立执行。

## 先找服务，还是先调用

新版服务端必须实现 [`server/discover`](https://modelcontextprotocol.io/specification/2026-07-28/server/discover)。客户端可按需调用。如果已知对方支持新版，可以直接发业务请求。连接未知 stdio 服务时先探测有助于区分新旧协议。

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "server/discover",
  "params": {
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientCapabilities": {},
      "io.modelcontextprotocol/clientInfo": {"name": "learnagent", "version": "1.0"}
    }
  }
}
```

以下为简化的教学响应，服务端的能力和缓存策略由实现决定。

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "resultType": "complete",
    "supportedVersions": ["2026-07-28"],
    "capabilities": {"tools": {}, "resources": {}, "prompts": {}},
    "_meta": {
      "io.modelcontextprotocol/serverInfo": {"name": "alarms", "version": "1.0"}
    },
    "ttlMs": 60000,
    "cacheScope": "private"
  }
}
```

`supportedVersions` 回答「能说哪些协议」，`capabilities` 回答「支持哪些能力类别」。发现支持 tools 后，再发 `tools/list` 看具体名称、描述与输入输出 Schema。如果返回 `nextCursor`，带着它请求下一页，直至没有下一页。不要假设第一屏就是全集。

## 拆开一次工具调用

下面直接引用实验中的 [call.json](https://github.com/mapsic2025/LearnAgent/blob/main/examples/mcp/call.json)，可原样用于 [HTTP 实验](./http.md)。

<<< ../../examples/mcp/call.json

- `id` 用于匹配该次请求和响应。它随调用变化，不能当作业务去重键。
- `params._meta` 必须带协议版本与客户端能力。没有可选能力时也传空对象。客户端标识与结果中的服务器标识属于推荐提供的信息。
- `params.name` 选择工具，`arguments` 提供业务输入。账号、角色与任意 AWS 操作都没有开放成参数。
- 走 HTTP 时还需要匹配的请求头，stdio 则是逐行 JSON-RPC，没有 HTTP 头。

## 返回值要分三层判断

1. **有没有顶层 error**。如未知工具、错误报文或不支持的版本。查看 `error.code` 与 `error.data`，此时没有可供评估的告警结果。
2. **resultType 是什么**。核心协议的普通结果为 `complete`，补充输入为 `input_required`。旧版服务响应缺失该字段时按 complete 处理。新版结果应明确提供，扩展结果按双方支持的约定处理。
3. **工具是否成功**。完成执行仍可能有 `isError: true`。只有成功后才按 Schema 解析 `structuredContent`。即使调用成功，业务状态也可能是 ALARM。

例如本实验中的 `billing` 会返回 `NOT_FOUND`，表示当前查询没有匹配项。这是教程约定的业务值。CloudWatch 的实际告警状态包括 OK、ALARM 和 INSUFFICIENT_DATA。无法授权、找不到对象与没有足够数据要分开记录。

## 输出约束与版本错误

[新版工具规范](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) 放宽了输入输出 Schema 可用的 JSON Schema 2020-12 关键字。`structuredContent` 可以是任意 JSON 值。为了让旧客户端也容易处理，本例使用带字段名的对象，同时保留文本结果。若声明了输出 Schema，检查响应是否符合约定。

服务不支持请求日期时返回 `-32022`。下面仅摘录错误对象。注意错误中是 `supported`，发现结果中则为 `supportedVersions`。

```json
{
  "code": -32022,
  "message": "Unsupported protocol version",
  "data": {"supported": ["2026-07-28"], "requested": "1900-01-01"}
}
```

选取双方实际支持的版本，再按对应协议构造请求。没有交集就报告不兼容。直接替换版本字符串无法让依赖旧握手的代码获得新版行为。
