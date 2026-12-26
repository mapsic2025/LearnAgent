# 实验一 · 写一个告警服务

从 [官方 Python SDK](https://github.com/modelcontextprotocol/python-sdk) 的服务端和客户端出发，做一次完整的工具发现与调用。跑完后你应能说明，为什么「请求成功」和「服务健康」是两个判断。

## 1. 准备运行环境

示例用 Python 3.12。官方 SDK 2.x 这套接口需要 Python 3.11 或更高版本。以下为 Bash 命令，依赖安装需要网络，安装后实验可离线运行。已有仓库可直接进入 [examples/mcp](https://github.com/mapsic2025/LearnAgent/tree/main/examples/mcp) 目录。

```bash
git clone https://github.com/mapsic2025/LearnAgent.git
cd LearnAgent/examples/mcp
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python client.py
```

使用 uv 时可用 `uv venv --python 3.12`、`source .venv/bin/activate` 和 `uv pip install -r requirements.txt` 替代环境创建和安装步骤。依赖固定为下面两个直接依赖版本。

<<< ../../examples/mcp/requirements.txt

::: tip 避免混用示例
使用独立框架时请看 [FastMCP 中文文档与示例](./fastmcp.md)，也可以[直达 FastMCP 中文站](https://fastmcp.cn/getting-started/welcome)。

本教程使用官方包 `mcp` 的 `MCPServer` 和 `Client`。旧文档常见 `mcp.server.fastmcp.FastMCP`、`ClientSession` 与手工 initialize。独立发行的 fastmcp 又有自己的版本。先运行 `python -c "from importlib.metadata import version; print(version('mcp'))"` 核对当前解释器。
:::

## 2. 先看客户端得到了什么

客户端会自行启动一个 stdio 子进程，不需要先在另一个窗口运行 server.py。关键输出如下。

```text
protocol 2026-07-28
tools ['alarm_snapshot']
resources ['runbook://checkout/5xx']
prompts ['triage']
只读检查 checkout 的告警。分列事实、假设和下一步，标明数据来源。
核对区域与告警时间，比较请求量、5xx 比率及同一窗口的部署记录。
{'service': 'checkout', 'region': 'us-east-1', 'state': 'ALARM', 'source': 'stub'}
{'service': 'billing', 'region': 'us-east-1', 'state': 'NOT_FOUND', 'source': 'stub'}
unknown tool error
```

最后一行是有意传入不允许的服务名。stderr 还可能出现 `rejected arguments`。如果只看见一个等待输入的终端，检查是否误运行了 `python server.py`。stdio 服务会等客户端发来一行 JSON，不能把调试信息打印到它的 stdout。

## 3. 服务端如何把 Python 函数变成工具

- `@app.tool()` 注册函数。`Literal` 把可选服务限制为两个固定名称。返回类型 `Snapshot` 用 TypedDict 定义结构化字段。模型无需接触任意 AWS CLI 参数。
- `lookup` 只查一个具名指标告警，显式指定 `MetricAlarm`。查询成功但列表为空时返回 NOT_FOUND，不把它改写成 OK。
- `sample` 用 Botocore Stubber 拦截 boto3 调用，核对操作名、参数和模拟响应。传入测试凭据，避免自动寻找真实凭据。默认运行不会读取云端告警。
- `@app.resource` 提供排障文档，`@app.prompt` 返回指令模板。客户端分开读取两者，可以精确看见每类能力返回什么。

::: details 展开完整 server.py
<<< ../../examples/mcp/server.py
:::

## 4. 客户端如何接收结果

`sys.executable` 保证子进程沿用当前虚拟环境。异步上下文管理器负责连接和关闭。`client.protocol_version` 反映实际使用的协议。Python 属性 `is_error` 与 `structured_content` 在 JSON 报文中分别写成 `isError` 和 `structuredContent`。

<<< ../../examples/mcp/client.py

## 5. 用测试证明失败发生在哪一层

```bash
python -m unittest -v
python versions.py
```

三项单元测试应全部通过，五次协议探测都应出现 OK。无效参数用例还会验证模拟查询函数根本没被调用。这样即使将来修改了工具描述，也能发现输入限制是否意外放宽。

::: details 展开 test_lab.py
<<< ../../examples/mcp/test_lab.py
:::

**独立练习**：在你的本地副本里加一个 `search` 服务，模拟返回 INSUFFICIENT_DATA。先补失败测试，再更新 Literal、名称映射与模拟响应。验收时 checkout 和 billing 的旧结果应保持不变。不要在真实账号创建告警。

## 6. 加到自己的宿主

在支持 stdio 的宿主里把 command 设为虚拟环境的 Python 绝对路径，把 server.py 的绝对路径作为独立参数。通过 `python -c "import sys; print(sys.executable)"` 查看解释器路径。下方为常见配置结构，按宿主实际格式填写。

```json
{
  "mcpServers": {
    "learnagent-alarms": {
      "command": "/path/to/LearnAgent/examples/mcp/.venv/bin/python",
      "args": ["/path/to/LearnAgent/examples/mcp/server.py"]
    }
  }
}
```

在 Orca 中从 **Settings → MCP servers** 给执行主机添加服务，重新开启支持 MCP 的助手会话，先查看工具清单。让助手查询 checkout，并要求回答中保留 `source`。如果答案把 stub 当成真实生产告警，请停止后续操作并修正提示与展示。

参考 [SDK 快速开始](https://py.sdk.modelcontextprotocol.io/get-started/) · [迁移指南](https://py.sdk.modelcontextprotocol.io/migration/) · [Botocore Stubber](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)
