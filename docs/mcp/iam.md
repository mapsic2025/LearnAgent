# 接入真实 AWS 前的权限检查

以下步骤可选。前面的实验都用 stub。接入真实账号后可能看到敏感数据或产生费用。先用独立的测试账号与短期凭据，在你自己的终端确认身份。不要将真实凭据写入公开 Wiki、提示词或 MCP 配置。

## 先确认身份落在哪台机器

在实际运行 Server 的机器上使用 AWS CLI v2。若组织使用 IAM Identity Center，准备一个名为 learnagent-readonly 的 profile。已有配置可跳过第一条。

```bash
aws configure sso --profile learnagent-readonly
aws sso login --profile learnagent-readonly
aws sts get-caller-identity --profile learnagent-readonly
aws configure list --profile learnagent-readonly
```

核对 Account、Arn 和生效区域。不要将输出原样贴进公开 issue。在 SSH 或 WSL 上运行服务时，本机登录不能自动证明远端具有相同身份。SDK 会在运行进程的环境中寻找配置。

## 给自写示例的最小授权示意

下面是**供管理员审核的身份策略示例**，只读取两个具名指标告警。替换示例账号 ID，并核对实际区域与告警名。只使用已有的测试告警，不要求创建任何资源。

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadNamedLabMetricAlarms",
      "Effect": "Allow",
      "Action": "cloudwatch:DescribeAlarms",
      "Resource": [
        "arn:aws:cloudwatch:us-east-1:123456789012:alarm:learnagent-checkout-5xx",
        "arn:aws:cloudwatch:us-east-1:123456789012:alarm:learnagent-billing-5xx"
      ]
    }
  ]
}
```

它不会移除该角色从其他策略得到的权限。应一起审查权限边界、组织策略和其他授权。若需要查询组合告警，AWS 要求 DescribeAlarms 的资源范围为 `*`。本实验固定为 MetricAlarm，不为此扩大范围。

## 独立验证 API

```bash
aws cloudwatch describe-alarms \
  --profile learnagent-readonly --region us-east-1 \
  --alarm-types MetricAlarm --alarm-names learnagent-checkout-5xx \
  --query 'MetricAlarms[].{Name:AlarmName,State:StateValue,At:StateUpdatedTimestamp}'
```

| 看到的结果 | 如何解释 |
|---|---|
| 空数组 | 先查区域、账号、类型与完整名称。不能据此宣称健康 |
| AccessDenied | 核对实际角色、授权动作、ARN 与显式拒绝，再决定是否需变更授权 |
| ExpiredToken 或 SSO 会话过期 | 重新登录对应 profile，必要时重启 MCP 子进程 |
| 有状态和时间戳 | 记录查询时间，确认拿到的是期望对象。将状态更新时间与查询时间分开 |

## 从模拟切换到真实查询

为宿主新增单独的本地 stdio 配置，命名为 `learnagent-aws-readonly`。沿用 [Python 实验](./python.md) 中的解释器，将 args 改为以下值。

```json
["/path/to/LearnAgent/examples/mcp/server.py", "--live"]
```

服务端只接受 checkout 和 billing。真实模式使用固定 profile 和 us-east-1，返回 `source: aws`。示例 client.py 自行启动默认模拟子进程，仍会返回 stub。真实模式禁用 `--http`。验证后移除真实配置或去掉 `--live`，重新开会话确认来源已切回 stub。

## 两层身份要分别审核

面向多个用户的远程服务应认证调用方，验证访问令牌的受众与授权范围，再把调用方映射到允许的 AWS 角色和资源。不要把发给 MCP 服务的 Bearer Token 原样转交下游。部署在 AWS 上可评估 ECS 任务角色或其他工作负载身份，替换本地示例的固定 profile，避免分发长期访问密钥。

新版 OAuth 客户端若收到授权响应中的 `iss`，必须在交换授权码前核对发行方。持久化的客户端凭据按发行方标识隔离，不能在更换授权服务器后沿用原注册。

资料来源　[CloudWatch 服务授权表](https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazoncloudwatch.html) · [DescribeAlarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeAlarms.html) · [Boto3 凭据](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/credentials.html) · [MCP 授权规范](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
