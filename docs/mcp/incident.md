# 演练 · CloudWatch 5xx 告警

本页为合成案例。你可以只用下表完成分析。若有授权的 AWS 测试环境，再按步骤用 AWS Labs 的 CloudWatch 工具核对自己的数据。离线 Python 示例只返回一条状态快照，不会提供下面的指标与日志。

## 先判断影响范围

假设应用运行在 Application Load Balancer 后面。所有值以 UTC 计时，每行是连续五分钟的总数。12:05 开始滚动发布，12:08 告警转为 ALARM。

| 窗口起点 | 请求数 | 目标返回的 5xx | ALB 自身 5xx | 目标 5xx 比例 |
|---|---:|---:|---:|---:|
| 12:00 | 10,000 | 10 | 0 | 0.1% |
| 12:05 | 12,000 | 600 | 1 | 5.0% |
| 12:10 | 8,000 | 400 | 0 | 5.0% |

先问自己两个问题。是流量增大造成错误数上升吗？如果立刻回滚，现有证据足以说明会恢复吗？

::: details 查看推理
第二个窗口请求量仅增长 20%，目标错误数增长到原先的 60 倍。第三个窗口流量下降，错误比例仍维持 5%。两段合并的目标 5xx 比例为 (600 + 400) / (12,000 + 8,000) = 5%。错误主要出现在目标侧。发布与异常时间重叠，仍需按目标版本、可用区或下游依赖分组检验。只有时间相关性无法证明因果。
:::

## 将问题拆成有边界的工具调用

| 顺序 | AWS Labs 工具 | 需要的证据 |
|---|---|---|
| 1 | `get_active_alarms`、`get_alarm_history` | 确认区域、告警、首次变化时间、阈值及评估周期 |
| 2 | `get_metric_data` | 同一负载均衡器、相同时间窗口和维度下的三条指标 |
| 3 | `describe_log_groups` | 只选择获准查看的测试应用日志组 |
| 4 | `execute_log_insights_query` | 限定起止时间和日志组，记下 queryId |
| 5 | `get_logs_insight_query_results` | 检查状态，取聚合结果。超出预算时考虑 `cancel_logs_insight_query` |

ALB 使用 `AWS/ApplicationELB` 命名空间。选 `RequestCount`、`HTTPCode_Target_5XX_Count` 和 `HTTPCode_ELB_5XX_Count`，统计量统一为 Sum，Period 为 300 秒。区分目标返回的错误与负载均衡器生成的错误。当分母为 0 或缺失时标记无可用比例，不把缺失点自动补为健康。

## 用日志交叉验证

假设应用写入 JSON，包含数字字段 status 和发布标识 release。先确认字段真实存在，再考虑在同一时区的短时间范围内运行这条 Logs Insights QL 查询。

```text
fields @timestamp, status, release
| filter status >= 500 and status < 600
| stats count(*) as errors by bin(5m), release
| sort errors desc
| limit 20
```

这里得到的是每个版本的错误**数**。要比较错误**率**还要取各版本对应的请求数。日志采样、重试和多条日志记录会影响分母。Logs Insights 按扫描量等因素计费，limit 只控制返回行数。控制成本应从缩短时间、选择日志组和停止无用查询入手。

## 可复制的值班助手提示词

> 仅使用已批准的只读工具。先列出目标账号别名、区域、UTC 时间窗和拟调用的工具。只看指定 ALB 的 5 分钟聚合指标。需要查询日志时先说明日志组、时间窗和成本风险，等我确认。不要读取请求正文、变更配置或重启服务。将结果分为事实、未证实假设、缺失证据和下一项检查，并附上数据来源。

**合格的交接记录**：12:05 至 12:15 UTC，目标侧 5xx 占 5%，发布前五分钟为 0.1%。发布同时发生，尚未核实各版本分母。下一步比较新旧目标的错误率和下游延迟。没有执行生产变更。

参考 [ALB 指标定义](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html) · [Logs Insights 语法](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html) · [CloudWatch MCP 工具清单](https://github.com/awslabs/mcp/tree/main/src/cloudwatch-mcp-server)
