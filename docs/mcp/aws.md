# AWS Labs 服务怎么选

先区分你想问的是「AWS 的文档怎么说」「我的账号现在怎样」还是「是否需要执行变更」。三种问题的凭据、可见数据与风险不同。

## 从公开文档开始

[AWS Knowledge MCP Server](https://github.com/awslabs/mcp/tree/main/src/aws-knowledge-mcp-server) 是 AWS 托管的远程服务。无须 AWS 身份验证，有请求速率限制。需要支持远程 HTTP 的宿主。只发送适合交给外部服务的公开问题，不要粘贴生产日志。

```json
{
  "mcpServers": {
    "aws-knowledge-mcp-server": {
      "url": "https://knowledge-mcp.global.api.aws",
      "type": "http"
    }
  }
}
```

将地址填入宿主远程 MCP 设置，刷新工具列表。宿主可能给工具名添加前缀，以实际发现结果为准。可以发出这样的请求：

> 查询 CloudWatch DescribeAlarms 的官方 API 文档。只引用 AWS 官方来源，列出默认返回的告警类型、查询组合告警需要的权限范围，以及文档链接。不要访问我的账号。

建议先用 `search_documentation` 找到候选，再用 `read_documentation` 核对原文。查地域支持则用 `list_regions` 和 `get_regional_availability`。验收时对照 [DescribeAlarms API](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeAlarms.html)：默认仅返回指标告警，查询组合告警需要更宽的资源授权范围。这项练习本身不需要给助手授予 CloudWatch 权限。

## 需要账户内数据时

| 需求 | 可选方案 | 运行边界 |
|---|---|---|
| 只允许读两个具名告警 | [本专题 Python 服务](./iam.md) | 自定参数白名单与返回字段 |
| 关联指标、告警历史和日志 | [Amazon CloudWatch MCP Server](https://github.com/awslabs/mcp/tree/main/src/cloudwatch-mcp-server) | 按项目说明在客户端本机运行，使用本机 AWS 凭据 |
| 多服务 AWS API 操作 | [AWS API MCP Server](https://github.com/awslabs/mcp/tree/main/src/aws-api-mcp-server) | 功能更广，应独立控制 IAM 与变更批准 |
| 了解其他专用服务器 | [AWS Labs 服务目录](https://github.com/awslabs/mcp#available-mcp-servers-quick-installation) | 单独核对每个服务的维护状态、传输和权限 |

[AWS Labs 总仓库](https://github.com/awslabs/mcp) 当前建议生产项目也评估 Agent Toolkit for AWS。仓库中的开源实现仍可用于学习。不要把托管 Knowledge、通用 AWS API 服务和各专用 MCP Server 看成同一产品，也不能从某个包的依赖版本推断所有 AWS 端点都实现了 2026-07-28。

## 在本机配置 CloudWatch 服务

先阅读 [授权准备](./iam.md)。下面是基于官方项目的本地 stdio 示例，锁定 `0.3.2`。假设已安装 uv，宿主能找到 uvx，而且指定的测试 profile 已存在。uvx 首次运行需要下载包。配置文件的键名因宿主而异。

```json
{
  "mcpServers": {
    "awslabs.cloudwatch-mcp-server": {
      "command": "uvx",
      "args": ["awslabs.cloudwatch-mcp-server@0.3.2"],
      "env": {
        "AWS_PROFILE": "learnagent-readonly",
        "AWS_REGION": "us-east-1",
        "AWS_DEFAULT_REGION": "us-east-1",
        "FASTMCP_LOG_LEVEL": "ERROR"
      }
    }
  }
}
```

先检查 `tools/list`。工具能被列出，仅表明本地服务完成了注册。调用 `get_active_alarms`、`get_alarm_history` 或 `get_metric_data` 时，才会涉及具体云端访问。下一章的两条告警 ARN 策略只适合自写示例，无法覆盖此服务器的全套功能。

## 通用 AWS API 服务的边界

AWS API MCP Server 提供 `READ_OPERATIONS_ONLY=true` 用于限制只读操作，也支持 `REQUIRE_MUTATION_CONSENT=true` 要求变更前征询。它们是该项目的应用设置，不能替代 IAM，也不要将这些环境变量套用给所有其他服务器。日常排障优先选择范围小的工具，写操作另设身份和审批流程。

::: tip 如何验证选型
同一个问题「checkout 有告警吗」，Knowledge 只能解释查询方法。账户内工具才有机会返回真实状态。要证明结果可信，至少记录执行身份、区域、采集时间、告警名和数据来源。
:::
