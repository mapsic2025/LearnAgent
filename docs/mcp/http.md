# 实验二 · 复现一次 HTTP 400

这个实验只在本机运行。你会亲手检查新版的 HTTP 头和 JSON 正文如何对应，然后只改一处请求头，观察服务端为什么拒绝请求。

## 启动本地服务

完成 [Python 实验](./python.md) 的环境准备。在第一个终端进入 `examples/mcp`，激活虚拟环境，运行以下命令。服务只监听回环地址，示例未配置网络身份认证。不要把端口暴露到外网。

```bash
python server.py --http
```

第二个终端也进入 `examples/mcp`，执行 `bash request.sh`。脚本调用同目录下的 [call.json](./protocol.md)，没有 initialize 请求。

<<< ../../examples/mcp/request.sh

## 对照六个关键位置

| 位置 | 这个实验中应看到什么 |
|---|---|
| 请求路径与方法 | `POST /mcp`，路径由服务配置决定，一次只发一个 JSON-RPC 消息 |
| Content-Type | `application/json` |
| Accept | 同时支持 `application/json` 和 `text/event-stream` |
| MCP-Protocol-Version | 与正文 `params._meta` 的版本一致 |
| Mcp-Method | 与 `method` 一致，本例为 `tools/call` |
| Mcp-Name | 工具调用和 `prompts/get` 对应 `params.name`，`resources/read` 对应 `params.uri`。`tools/list` 不要求此头 |

成功时 HTTP 为 200，响应中 `id` 为 41。下面截取的是本地实测的结果字段，省略了文本副本与服务端标识。

```json
{
  "isError": false,
  "resultType": "complete",
  "structuredContent": {
    "service": "checkout",
    "region": "us-east-1",
    "state": "ALARM",
    "source": "stub"
  }
}
```

## 只改请求头

```bash
bash request.sh wrong
```

正文仍是 alarm_snapshot，头部变为 `Mcp-Name: wrong`。SDK 返回 HTTP 400，实际错误如下。

```json
{
  "jsonrpc": "2.0",
  "id": 41,
  "error": {
    "code": -32020,
    "message": "mcp-name header does not match the request body's 'name' parameter"
  }
}
```

重新运行 `bash request.sh` 应恢复 200。脚本用 curl 显示响应头和响应体，**curl 本身退出码为 0 不代表 HTTP 返回 200**。验证完成后回到第一个终端按 Ctrl+C。

## 如果加了网关才报错

1. 对比直连应用与经过负载均衡器的同一请求。检查网关有没有丢弃版本、方法或名称头，尤其是浏览器跨域预检时允许的头。
2. 检查路由是否改写了 body。请求头可帮助路由和观测，服务端仍须验证它们与正文一致。标有 `x-mcp-header` 的工具参数还可能映射到 `Mcp-Param-*`，要单独检查日志脱敏。
3. 服务端必须校验 Origin，若请求带有非法 Origin 应返回 403。不要通过取消校验来修复跨域问题。
4. SSE 响应慢时检查代理缓冲与空闲超时。现代流断开后不能靠 Last-Event-ID 续传。先判断业务动作是否已经生效，确需重发时使用新的 JSON-RPC id。

延伸阅读 [Streamable HTTP 规范](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) · [stdio 规范](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio)
