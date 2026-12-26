---
title: "负载测试"
outline: 2
prev: false
next: false
editLink: false
---

# 负载测试

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/load-testing.mdx)

> Load testing
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

调用一个工具，或一个加权组合的工具、资源和提示，从网络客户端、CLI或mcpdo中反复并同时读取延迟和错误率摘要

<details class="mcp-en"><summary>英文对照</summary><p>Call a tool, or a weighted mix of tools, resources and prompts, repeatedly and concurrently from the web client, the CLI or mcpdo, and read the latency and error-rate summary</p></details>

Inspector 可以在服务器上瞄准它自己的一个连接，并不断调用它，这样就可以在不重建连接的传输，头和 OAuth 在单独的脚本中看到服务器在并行或持续流量下的行为。 运行结束后，会得到一个耐久性和误差率汇总。

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector can aim one of its own connections at a server and keep calling it, so you can see how the server behaves under concurrent or sustained traffic without rebuilding the connection's transport, headers and OAuth in a separate script. When the run ends, you get one latency and error-rate summary.</p></details>

一个引擎运行在三个前端后面，所以设置，默认和摘要字段在每个方面都意味着相同的事情：

<details class="mcp-en"><summary>英文对照</summary><p>One engine runs behind three front ends, so the settings, their defaults and the summary fields mean the same thing in each:</p></details>

| 客户端<br><small>Client</small> | 如何开始跑步<br><small>How to start a run</small> |
| --- | --- |
| 网页<br><small>Web</small><br>[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web) | 工具上的负载测试按钮，放在工具屏幕上。<br><small>The Load test button on a tool, on the Tools screen.</small> |
| CLI<br>[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli) | `--method tools/call --load` ，连接，运行和断开。<br><small>--method tools/call --load, which connects, runs and disconnects.</small> |
| 微缩语<br><small>mcpdo</small><br>[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo) | `tools/call --load` 逆开连接，运行在守护进程内部。<br><small>tools/call --load against an open connection, run inside the daemon.</small> |

## 在网络客户端中

在“工具”屏幕上选择一个工具，并选择“执行工具”旁边的“负载测试”。 每个调用都会发送工具表格中目前所用的参数，所以先填写这些参数。 位符，如 <code v-pre>{{seq}}</code> 在值中，每调用(见参数的不同)填充。

[Varying the arguments](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#varying-the-arguments)

<details class="mcp-en"><summary>英文对照</summary><p>Select a tool on the Tools screen and choose Load test, beside Execute Tool. Each call sends the arguments currently in the tool's form, so fill those in first. Placeholders such as &#96;&#123;&#123;seq&#125;&#125;&#96; in a value are filled in per call (see Varying the arguments).</p></details>

![示意图](/mcp-images/inspector/load-test-button.png)

面板会装入选中的工具或粘贴的情景。 设置货币，速率( 空到尽可能快)，持续时间或请求数，以及一个热量，或给逗号分隔的步数，以按货币或速率运行。 那就选择开始吧

[scenario](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#scenarios) · [stepped load](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#stepped-and-ramped-load)

<details class="mcp-en"><summary>英文对照</summary><p>The panel loads either the selected tool or a pasted scenario. Set the concurrency, the rate (empty for as fast as possible), the duration or request count, and a warm-up, or give comma-separated Steps to run stepped load by concurrency or by rate. Then choose Start.</p></details>

![示意图](/mcp-images/inspector/load-test-form.png)

跑步时，一个进步线显示到目前为止的通话以及最新的p50和p99. 停止运行提前结束。

<details class="mcp-en"><summary>英文对照</summary><p>While the run goes, a progress line shows the calls so far and the latest p50 and p99. Stop ends the run early.</p></details>

![示意图](/mcp-images/inspector/load-test-running.png)

当运行结束时，摘要会作为表格：计数和计分率的概述，成功和失败的调用的延迟百分位数，以及运行时的热量，步骤，阶段和错误消息。 字段与摘要中描述的命令行报告相同。

[The summary](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#the-summary)

<details class="mcp-en"><summary>英文对照</summary><p>When the run ends, the summary renders as tables: an overview of counts and rates, the latency percentiles of the successful and failed calls, and the warm-up, steps, stages and error messages when the run has them. The fields are the same ones the command line reports, described in The summary.</p></details>

![示意图](/mcp-images/inspector/load-test-summary.png)

![示意图](/mcp-images/inspector/load-test-scenario-stages.png)

运行发生在浏览器而不是后端，因为被检查的连接，及其传输， OAuth 符号，请求头和谈判时代，都生活在标签中。 因此，每个调用都交叉浏览器到后端的hop，页面记录了监视边栏中的每个调用，所以延迟包含两者。 关闭边栏，以获取测量服务器而不是页面的数字。

<details class="mcp-en"><summary>英文对照</summary><p>The run happens in the browser rather than on the backend, because the connection being inspected, with its transport, OAuth tokens, headers and negotiated era, lives in the tab. Every call therefore crosses the browser-to-backend hop, and the page records each call in the monitoring sidebar, so latencies include both. Close the sidebar for figures that measure the server rather than the page.</p></details>

## 从命令行

同样的，从CLI和mcpdo:

<details class="mcp-en"><summary>英文对照</summary><p>The same runs, from the CLI and from mcpdo:</p></details>

*bash*

<pre v-pre><code># 20 calls in flight for 30 seconds&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-concurrency 20 --load-duration 30&#10;&#10;# exactly 500 calls, started at no more than 50 per second&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-requests 500 --load-rate 50&#10;&#10;# the first run again, on an open mcpdo connection&#10;mcpdo @my-server tools/call search query:=mcp --load --load-concurrency 20 --load-duration 30</code></pre>

| 参数<br><small>Flag</small> | 含义<br><small>Meaning</small> |
| --- | --- |
| `--load` | 负载测试工具，而不是调用一次。 要求 `--method tools/call` 和 `--tool-name <name>` (或一种情景)。<br><small>Load-test the tool instead of calling it once. Requires --method tools/call and --tool-name &lt;name&gt; (or a scenario).</small><br>[scenario](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#scenarios) |
| `--load-concurrency <n>` | 航班中最多一次的调用(默认 `10` ).<br><small>The most calls in flight at once (default 10).</small> |
| `--load-duration <sec>` | 这么长的秒后停止\_ 开始\_ 调用。 已经起飞的调用还没打完 默认 `10` 当 `--load-requests` 未设置时。<br><small>Stop _starting_ calls after this many seconds. Calls already in flight still finish. Default 10 when --load-requests is not set.</small> |
| `--load-requests <n>` | 开始这么多调用后就停下来 和 `--load-duration` ，以达到的先结束运行。<br><small>Stop after starting this many calls. With --load-duration too, whichever is reached first ends the run.</small> |
| `--load-rate <n>` | 最多每秒一次，间隔均匀( 默认无限)。<br><small>Start at most this many calls per second across all workers, spaced evenly (default unlimited).</small> |
| `--load-progress <sec>` | 如何频繁打印stderr 上的进度行( 默认 `5` )。 见观行。<br><small>How often to print a progress line on stderr (default 5). See Watching a run.</small><br>[Watching a run](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#watching-a-run) |
| `--load-interval <sec>` | 还要报告这次逃亡时间序列的桶如此之长。<br><small>Also report the run as a time series of buckets this long.</small> |
| `--load-warmup <sec>` | 以同样的货币和速度先跑，不要用这些调用。<br><small>Run this long first, at the same concurrency and rate, and leave those calls out of every figure.</small> |

其他 `--load-*` 旗塑造交通或判断结果，每个组的分布如下：

<details class="mcp-en"><summary>英文对照</summary><p>The other &#96;--load-*&#96; flags shape the traffic or judge the result, and each group is covered below:</p></details>

| 专题<br><small>Topic</small> | 参数<br><small>Flags</small> |
| --- | --- |
| 论点的分歧<br><small>Varying the arguments</small><br>[Varying the arguments](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#varying-the-arguments) | `--load-args-file` , `--load-args-random` ，和参数值中的占位符<br><small>--load-args-file, --load-args-random, and placeholders in argument values</small> |
| 假设<br><small>Scenarios</small><br>[Scenarios](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#scenarios) | `--load-scenario` |
| 踩踏和加载<br><small>Stepped and ramped load</small><br>[Stepped and ramped load](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#stepped-and-ramped-load) | `--load-steps`, `--load-ramp`, `--load-step-by`, `--load-step-duration`, `--load-stop-on-breach` |
| 打开环路<br><small>Open loop</small><br>[Open loop](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#open-loop) | `--load-open-loop` |
| 保存每一次通话<br><small>Saving every call</small><br>[Saving every call](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#saving-every-call) | `--output` (仅限CLI)<br><small>--output (CLI only)</small> |
| 阈值<br><small>Thresholds</small><br>[Thresholds](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#thresholds) | `--load-max-error-rate`, `--load-max-p50`, `--load-max-p95`, `--load-max-p99`, `--load-min-throughput` |
| 与基准的比较<br><small>Comparing against a baseline</small><br>[Comparing against a baseline](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#comparing-against-a-baseline) | `--load-baseline`, `--load-max-regression` |
| 多次会议<br><small>Multiple sessions</small><br>[Multiple sessions](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#multiple-sessions) | `--load-connections` |
| 会话<br><small>Session churn</small><br>[Session churn](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#session-churn) | `--load-churn`, `--load-churn-calls` |
| 通知风扇<br><small>Notification fan-out</small><br>[Notification fan-out](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#notification-fan-out) | `--load-subscribe`, `--load-subscribers`, `--load-subscribe-wait` |
| 多个生成程序<br><small>Multiple generator processes</small><br>[Multiple generator processes](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#multiple-generator-processes) | `--load-workers` (仅限CLI)<br><small>--load-workers (CLI only)</small> |

每面 `--load-*` 旗都要求 `--load` . 在CLI中， `--load` 被除 `tools/call` 之外的任何其他方法拒绝，并被 `--app-info` , `--output-format` , `--list-stored-auth` 和 `--print-handoff` . 任一上述错误或不兼容的 `--load-*` 参数组合都会导致退出码为 `1`，错误对象的 `code` 为 `load_flag_conflict`。

<details class="mcp-en"><summary>英文对照</summary><p>Each &#96;--load-*&#96; flag requires &#96;--load&#96;. In the CLI, &#96;--load&#96; is rejected with any method other than &#96;tools/call&#96;, and with &#96;--app-info&#96;, &#96;--output-format&#96;, &#96;--list-stored-auth&#96; and &#96;--print-handoff&#96;. Each of those mistakes, and each pair of &#96;--load-*&#96; flags that cannot be combined, exits &#96;1&#96; with the envelope &#96;code&#96; &#96;load_flag_conflict&#96;.</p></details>

## 总结

网络客户端将摘要作为表格显示。 在命令行上，它以三种形状之一进行Stdout:

[web client](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#in-the-web-client)

<details class="mcp-en"><summary>英文对照</summary><p>The web client shows the summary as tables. On the command line it goes to stdout in one of three shapes:</p></details>

- `--format text` ，或无 `--format` 当stdout是终端时：一个短，可读的表格，颜色，除非 `NO_COLOR` 被设定。mcpdo打印出同一个表格。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--format text&#96;, or no &#96;--format&#96; when stdout is a terminal: a short, readable table, in colour unless &#96;NO_COLOR&#96; is set. mcpdo prints the same one.</p></details>

- `--format json` :包裹在 `{ "result": … }` 中的总结。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--format json&#96;: the summary wrapped in &#96;&#123; "result": … &#125;&#96;.</p></details>

- `--format` 当stdout是管或文件时：光亮的总结作为漂亮印刷的JSON，所以针对之前发行的剧本继续工作。 传 `--format json` 以明。

<details class="mcp-en"><summary>英文对照</summary><p>- No &#96;--format&#96; when stdout is a pipe or a file: the bare summary as pretty-printed JSON, so scripts written against earlier releases keep working. Pass &#96;--format json&#96; to be explicit.</p></details>

JSON摘要是这样的：

<details class="mcp-en"><summary>英文对照</summary><p>The JSON summary looks like this:</p></details>

*json*

<pre v-pre><code>{&#10;  "tool": "search",&#10;  "concurrency": 20,&#10;  "durationMs": 30000,&#10;  "requests": 41210,&#10;  "ok": 41187,&#10;  "toolErrors": 0,&#10;  "errors": 23,&#10;  "errorRate": 0.0006,&#10;  "elapsedMs": 30012.4,&#10;  "throughput": 1373.12,&#10;  "okThroughput": 1372.35,&#10;  "latencyMs": {&#10;    "min": 2.1,&#10;    "mean": 14.5,&#10;    "p50": 12.9,&#10;    "p90": 22.4,&#10;    "p95": 30.7,&#10;    "p99": 61.3,&#10;    "p999": 140.2,&#10;    "max": 212.8&#10;  },&#10;  "errorLatencyMs": {&#10;    "min": 30001.2,&#10;    "mean": 30003.1,&#10;    "p50": 30002.9,&#10;    "p90": 30004.1,&#10;    "p95": 30004.6,&#10;    "p99": 30004.8,&#10;    "p999": 30004.8,&#10;    "max": 30004.8&#10;  },&#10;  "errorMessages": [{ "message": "Request timed out", "count": 23 }],&#10;  "toolErrorMessages": []&#10;}</code></pre>

- `toolErrors` 计算运 `isError: true` 的结果，表示工具运行并报告故障。 `errors` 计算从未产生结果的调用，如协议错误，请求超时或断开连接。 `errorRate` 两者并列于 `requests` ，圆形为四位。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;toolErrors&#96; counts results that carry &#96;isError: true&#96;, meaning the tool ran and reported a failure. &#96;errors&#96; counts calls that never produced a result, such as protocol errors, request timeouts or a dropped connection. &#96;errorRate&#96; is both together over &#96;requests&#96;, rounded to four places.</p></details>

- `errorMessages` 按频率将丢弃的信息分组。 系统保留前十条不同的消息，其余消息汇总在 `(other)` 中。 `toolErrorMessages` 对 `isError` 结果也做同样的事情，使用每个字的第一个文本块，切到200个字符，所以每个回电的运行 `rate limited` 都这么说。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;errorMessages&#96; groups the thrown messages by frequency. It keeps the first ten distinct messages and counts any others under &#96;(other)&#96;. &#96;toolErrorMessages&#96; does the same for &#96;isError&#96; results, using the first text block of each, cut to 200 characters, so a run where every call returned &#96;rate limited&#96; says so.</p></details>

- 客户每次通话时，延迟度为毫秒。 `latencyMs` 只覆盖成功调用， `errorLatencyMs` 覆盖失败的调用，因此立即返回的失败无法让一个挣扎的服务器看起来快。 两者皆为 `null` 当它没有调用。 `throughput` 计每秒完成的调用， `okThroughput` 只计成功者。

<details class="mcp-en"><summary>英文对照</summary><p>- Latency is measured per call on the client, in milliseconds. &#96;latencyMs&#96; covers the successful calls only, and &#96;errorLatencyMs&#96; covers the failed ones, so failures that return instantly can't make a struggling server look fast. Either is &#96;null&#96; when it has no calls. &#96;throughput&#96; counts every completed call per second, and &#96;okThroughput&#96; counts only the successful ones.</p></details>

- 百分数为 `p50` , `p90` , `p95` , `p99` 和 `p999` (99.9)，按最近的军衔排列。 记忆的长度是多少：每种类型的前1万个延迟都准确保存，所以短程百分位数准确，后来的百分位数折叠成直方图，其百分位数在准确值的1%以内。 `min` , `max` 和 `mean` 总是准确的。

<details class="mcp-en"><summary>英文对照</summary><p>- Percentiles are &#96;p50&#96;, &#96;p90&#96;, &#96;p95&#96;, &#96;p99&#96; and &#96;p999&#96; (the 99.9th), by nearest rank. Memory stays bounded however long the run: the first 10,000 latencies of each kind are kept exactly, so a short run's percentiles are exact, and later ones fold into a histogram whose percentiles are within 1% of the exact value. &#96;min&#96;, &#96;max&#96; and &#96;mean&#96; are always exact.</p></details>

- `plannedStarts` , `droppedSlots` 和 `achievedRate` 只以 `--load-rate` 出现。 开始跟随偶数 `1/rate` 格子。 由于没有时间，因为每个工作进程都忙着工作，所以被扔下而不是后来补齐，所以一个摊位从不随即爆裂。 服务器对目标速率太慢，然后可以报告健康的耐久性，而计划的大部分负载却从未运行，因此当不到90%的 `plannedStarts` 开始时，警告会到stderr(被 `--quiet` 掉下). 提高 `--load-concurrency` ，降低速率，或切换为打开环路。 每秒和以上高数百个的死亡率只有大约。

[open loop](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#open-loop)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;plannedStarts&#96;, &#96;droppedSlots&#96; and &#96;achievedRate&#96; appear only with &#96;--load-rate&#96;. Starts follow an even &#96;1/rate&#96; grid. A slot missed because every worker was busy is dropped rather than made up later, so a stall is never followed by a burst. A server too slow for the target rate can then report healthy latency while most of the planned load never ran, so when fewer than 90% of &#96;plannedStarts&#96; were started, a warning goes to stderr (dropped by &#96;--quiet&#96;). Raise &#96;--load-concurrency&#96;, lower the rate, or switch to open loop. Rates in the high hundreds per second and above are reached only approximately.</p></details>

- `stoppedEarly` 运行在边界之前结束时出现，有一个 `reason` 和一个 `detail` . 检查一次运行失败或停止。

[When a run fails or stops](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#when-a-run-fails-or-stops)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;stoppedEarly&#96; appears when the run ended before its bounds, with a &#96;reason&#96; and a &#96;detail&#96;. See When a run fails or stops.</p></details>

-其他块只有在以下模式上出现： `steps` 一种情景， `stages` 一种步跑， `intervals` 和 `warmup` 这些参数， `openLoop` , `connections` , `churn` , `fanout` 和 `workers` 。 默认运行的汇总没有它们。

<details class="mcp-en"><summary>英文对照</summary><p>- Other blocks appear only when the mode that fills them is on: &#96;steps&#96; for a scenario, &#96;stages&#96; for a stepped run, &#96;intervals&#96; and &#96;warmup&#96; for those flags, &#96;openLoop&#96;, &#96;connections&#96;, &#96;churn&#96;, &#96;fanout&#96; and &#96;workers&#96;. A default run's summary has none of them.</p></details>

`--load-duration` 停止新调用，但飞行中的调用被允许完成，因此 `elapsedMs` 最多可以超过窗口一个调用。 至少能从整个窗口上测量到一个跑步 `--load-duration` ，所以 `--load-rate 1` 跑过5秒报告每秒1次调用。 每个调用仍然以服务器的请求超时( `requestTimeout` 在目录或配置文件中)为界限。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--load-duration&#96; stops new calls, but calls in flight are allowed to finish, so &#96;elapsedMs&#96; can exceed the window by up to one call. A run that reaches its &#96;--load-duration&#96; is measured over that whole window at least, so a &#96;--load-rate 1&#96; run over five seconds reports 1 call per second. Each call is still bounded by the server's request timeout (&#96;requestTimeout&#96; in the catalog or config file).</p></details>

## 看着跑步

- 进步。 每 `--load-progress` 秒，一条线会与迄今为止的总数一起到stderr，加上完成率和上一个间隔中成功调用时的p50和p99，如 `[load 12.0s] 1234 calls (1230 ok, 4 failed), 102.3/s, p50 12.1 / p99 40.2 ms` . 它在热身时被前缀 `warm-up` ，在步跑时被 `stage N` . `--quiet` 关机，它永远达不到Stdout.

<details class="mcp-en"><summary>英文对照</summary><p>- Progress. Every &#96;--load-progress&#96; seconds a line goes to stderr with the totals so far, plus the completion rate and the p50 and p99 of the successful calls over the last interval, such as &#96;[load 12.0s] 1234 calls (1230 ok, 4 failed), 102.3/s, p50 12.1 / p99 40.2 ms&#96;. It is prefixed &#96;warm-up&#96; during a warm-up and &#96;stage N&#96; in a stepped run. &#96;--quiet&#96; turns it off, and it never reaches stdout.</p></details>

- 时代系列。 `--load-interval <sec>` 添加一个 `intervals` 阵列：运行的调用桶在完成时间之前，每间隔一个输入包含空的，所以GC暂停或运行中缓慢的漏出，而不是平均离开。 每个条目都有 `startMs` 和 `endMs` ，然后与总数相同计数，率，延迟和信息计数。

<details class="mcp-en"><summary>英文对照</summary><p>- Time series. &#96;--load-interval &lt;sec&gt;&#96; adds an &#96;intervals&#96; array: the run's calls bucketed by completion time, one entry per interval with empty ones included, so a GC pause or a slow leak in the middle of a run shows instead of averaging away. Each entry has &#96;startMs&#96; and &#96;endMs&#96;, then the same counts, rates, latencies and message tallies as the totals.</p></details>

- 暖和点 `--load-warmup <sec>` 运行时间长的第一，在同一连接，并离开这些调用出在每一个数字。 `--load-duration` 和 `--load-requests` 只绑定了测量的部分， `warmup` 报告了热身的运行情况。 如果暖气提前停止，运行结束在那里，没有被测量。 与 `--load-steps` 和 `--load-ramp` 一起被拒绝，第一阶段已经扮演了这一角色。

<details class="mcp-en"><summary>英文对照</summary><p>- Warm-up. &#96;--load-warmup &lt;sec&gt;&#96; runs that long first, over the same connections, and leaves those calls out of every figure. &#96;--load-duration&#96; and &#96;--load-requests&#96; bound the measured part only, and &#96;warmup&#96; reports what the warm-up ran. If the warm-up stops early, the run ends there and nothing is measured. It is refused with &#96;--load-steps&#96; and &#96;--load-ramp&#96;, where the first stage already plays that part.</p></details>

## 保存每一次通话

在CLI中，与 `--load` , `--output <path>` 每一次测量的调用写一条NDJSON线，为分析摘要无法做到：你自己的直方图，随时间的散射，或者与服务器日志对齐。 总结还是往上看

<details class="mcp-en"><summary>英文对照</summary><p>In the CLI, with &#96;--load&#96;, &#96;--output &lt;path&gt;&#96; writes one NDJSON line per measured call, for analysis the summary can't do: your own histogram, a scatter over time, or a join against server logs. The summary still goes to stdout.</p></details>

*json*

<pre v-pre><code>{"seq":17,"worker":3,"startMs":412.5,"latencyMs":14.218,"outcome":"ok"}&#10;{"seq":18,"worker":0,"startMs":415.02,"latencyMs":30001.4,"outcome":"error","message":"Request timed out"}</code></pre>

- `seq` 是全运会的调用号码， `worker` 是打这个调用的工作进程。 `startMs` 是从跑步开始，或者在步跑中从舞台开始测量。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;seq&#96; is the run-wide call number and &#96;worker&#96; is the worker that made the call. &#96;startMs&#96; is measured from the start of the run, or of the stage in a stepped run.</p></details>

- `outcome` 是 `ok` , `tool_error` (结果的文本为 `message` )或 `error` (与抛出的信息). 一种情景会增加 `step` ，而一个步跑会增加 `stage` .

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;outcome&#96; is &#96;ok&#96;, &#96;tool_error&#96; (with the result's text as &#96;message&#96;) or &#96;error&#96; (with the thrown message). A scenario adds &#96;step&#96;, and a stepped run adds &#96;stage&#96;.</p></details>

- 线路已经完工了 暖和的调用没有写

<details class="mcp-en"><summary>英文对照</summary><p>- Lines are in completion order. Warm-up calls are not written.</p></details>

- `--output-format` 与 `--load` 被拒绝。 无法写入摘要打印后退出的文件 `1` ( `output_write_failed` ).

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--output-format&#96; is refused with &#96;--load&#96;. A file that can't be written exits &#96;1&#96; (&#96;output_write_failed&#96;) after the summary is printed.</p></details>

## 论点的分歧

缓存结果或解开相同请求的服务器在一个固定参数下看起来比在真实流量下要快得多。 两种方法可以改变每个调用的论点，可以一起使用：调用调

<details class="mcp-en"><summary>英文对照</summary><p>A server that caches results or dedupes identical requests looks far faster under one fixed argument than under real traffic. Two ways to vary each call's arguments can be used together:</p></details>

*bash*

<pre v-pre><code># a distinct id per call, and a random page from 1 to 50&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name lookup \&#10;  --tool-arg id=user-{{seq}} --tool-arg page={{rand:1-50}} --load --load-requests 1000&#10;&#10;# one argument object per line of args.ndjson, in turn&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name search \&#10;  --load --load-args-file args.ndjson --load-duration 30</code></pre>

占位符在调用参数的任何字符串值( `--tool-arg` , `--tool-args-json` ，一个参数文件行，以及一个情景步骤的 `args` 和 `uri` )中工作，并且只在 `--load` 运行中工作：

<details class="mcp-en"><summary>英文对照</summary><p>Placeholders work in any string value of a call's arguments (&#96;--tool-arg&#96;, &#96;--tool-args-json&#96;, an args-file row, and a scenario step's &#96;args&#96; and &#96;uri&#96;), and only in a &#96;--load&#96; run:</p></details>

| 占位符<br><small>Placeholder</small> | 成为<br><small>Becomes</small> |
| --- | --- |
| <code v-pre>{{seq}}</code> | 调用的号码按起步顺序排列，从 `1` .<br><small>The call&#x27;s number in start order, from 1.</small> |
| <code v-pre>{{worker}}</code> | 工作进程制造的指数，从 `0` .<br><small>The index of the worker making it, from 0.</small> |
| <code v-pre>{{uuid}}</code> | 新鲜的随机UUID(v4).<br><small>A fresh random UUID (v4).</small> |
| <code v-pre>{{rand:&lt;min&gt;-&lt;max&gt;}}</code> | 从 `min` 到 `max` 的随机整数，包含。<br><small>A random integer from min to max, inclusive.</small> |

一个完全是一个数值占位符的值，如 <code v-pre>page={{rand:1-50}}</code> ，作为数字发送，所以一个整数式的参数得到一个整数。 其它文本中的占位符，如 <code v-pre>user-{{seq}}</code> ，生成字符串。 双花括号中的其他任何内容都是书面的，所以一个本身是模板的参数是没有被更改的。 A <code v-pre>{{rand:…}}</code> 与逆向或外延的边界出口 `1` ( `load_args_invalid` ) 相接之前，任何连接。 A `--tool-arg` 无占位符的值由工具的 `inputSchema` 键入，与单 `tools/call` 完全相同，因此 `zip=10001` 达到字符串类型属性为 `"10001"` .

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli)

<details class="mcp-en"><summary>英文对照</summary><p>A value that is exactly one numeric placeholder, like &#96;page=&#123;&#123;rand:1-50&#125;&#125;&#96;, is sent as a number, so an integer-typed argument receives an integer. A placeholder inside other text, like &#96;user-&#123;&#123;seq&#125;&#125;&#96;, yields a string. Anything else in double braces is sent as written, so an argument that is itself a template is untouched. A &#96;&#123;&#123;rand:…&#125;&#125;&#96; with reversed or out-of-range bounds exits &#96;1&#96; (&#96;load_args_invalid&#96;) before anything connects. A &#96;--tool-arg&#96; value with no placeholder is typed by the tool's &#96;inputSchema&#96;, exactly as in a single &#96;tools/call&#96;, so &#96;zip=10001&#96; reaches a string-typed property as &#96;"10001"&#96;.</p></details>

`--load-args-file <file>` 是NDJSON，每行一个JSON对象。 每一次调用，依次取下一行(或一个随机的一行与 `--load-args-random` )，循环，并合并在 `--tool-arg` 和 `--tool-args-json` 个参数上，由该行在共享键上获胜。 列内的占位符也被替换。 无法读取的文件，或不是JSON对象的行，退出 `1` ( `load_args_invalid` ). 其不能与 `--load-scenario` 结合，其步法自载 `args` .

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--load-args-file &lt;file&gt;&#96; is NDJSON, one JSON object per line. Each call takes the next row in turn (or a random one with &#96;--load-args-random&#96;), cycling, and merges it over the &#96;--tool-arg&#96; and &#96;--tool-args-json&#96; arguments, with the row winning on a shared key. Placeholders inside a row are substituted too. A file that can't be read, or a line that isn't a JSON object, exits &#96;1&#96; (&#96;load_args_invalid&#96;). It can't be combined with &#96;--load-scenario&#96;, whose steps carry their own &#96;args&#96;.</p></details>

## 假设

真实流量很少是固定参数的工具。 `--load-scenario <file>` 运行一个加权组合 `tools/call` , `resources/read` 和 `prompts/get` 步骤，以覆盖相同的连接和界限：

<details class="mcp-en"><summary>英文对照</summary><p>Real traffic is rarely one tool with fixed arguments. &#96;--load-scenario &lt;file&gt;&#96; runs a weighted mix of &#96;tools/call&#96;, &#96;resources/read&#96; and &#96;prompts/get&#96; steps over the same connections and bounds:</p></details>

*json*

<pre v-pre><code>{&#10;  "steps": [&#10;    {&#10;      "name": "search",&#10;      "method": "tools/call",&#10;      "tool": "search",&#10;      "args": { "query": "mcp" },&#10;      "weight": 7&#10;    },&#10;    { "method": "resources/read", "uri": "docs://readme", "weight": 2 },&#10;    {&#10;      "method": "prompts/get",&#10;      "prompt": "summarize",&#10;      "args": { "style": "short" },&#10;      "weight": 1&#10;    }&#10;  ]&#10;}</code></pre>

*bash*

<pre v-pre><code>mcp-inspector --cli &lt;server&gt; --method tools/call \&#10;  --load --load-scenario scenario.json --load-duration 30 --load-concurrency 20</code></pre>

- 该文件是对象或一整串的台阶。 每一步都有 `method` 和它所说的( `tool` , `uri` 或 `prompt` )，加上可选 `args` (工具与提示), `meta` (请求的 `_meta` ), `weight` (正数，默认 `1` )和 `name` . 任何其他密钥都是错误，因此一个像 `"argument"` 这样的字典会失败运行，而不是默默地发送任何参数。 文件退出时遇到的每个问题都先 `1` ( `load_scenario_invalid` )，然后才有任何连接。

<details class="mcp-en"><summary>英文对照</summary><p>- The file is that object or a bare array of steps. Each step has a &#96;method&#96; and what it calls (&#96;tool&#96;, &#96;uri&#96; or &#96;prompt&#96;), plus optional &#96;args&#96; (tools and prompts), &#96;meta&#96; (the request's &#96;_meta&#96;), &#96;weight&#96; (a positive number, default &#96;1&#96;) and &#96;name&#96;. Any other key is an error, so a typo such as &#96;"argument"&#96; fails the run instead of silently sending no arguments. Every problem with the file exits &#96;1&#96; (&#96;load_scenario_invalid&#96;) before anything connects.</p></details>

- 混音是准确的，不是随机的。 步骤由平滑加权圆形的旋律来选择，因此重量 `7:2:1` 在每10个中精确开始7,2和1个调用，互换，两个相同情况运行是可比的。

<details class="mcp-en"><summary>英文对照</summary><p>- The mix is exact, not random. Steps are picked by smooth weighted round-robin, so weights &#96;7:2:1&#96; start exactly 7, 2 and 1 calls in every 10, interleaved, and two runs of the same scenario are comparable.</p></details>

-摘要保持其总数在最高水平，因此阈值判断整个混音，并添加一个 `steps` 阵列，每个步骤的 `name` , `method` , `target` 和 `weight` ，然后是与总数相同的计数，率，延迟和消息，仅用于该步骤。

<details class="mcp-en"><summary>英文对照</summary><p>- The summary keeps its totals at the top level, so the thresholds judge the whole mix, and adds a &#96;steps&#96; array with each step's &#96;name&#96;, &#96;method&#96;, &#96;target&#96; and &#96;weight&#96; followed by the same counts, rates, latencies and messages as the totals, for that step alone.</p></details>

- 工具在前面检查;资源和提示没有。 失蹤的工具在钟开始前出口 `5` ( `tool_not_found` ). 服务器可能服务URI或提示它不列出，因此一个糟糕的出现作为该步骤的 `errors` .

<details class="mcp-en"><summary>英文对照</summary><p>- Tools are checked up front; resources and prompts are not. A missing tool exits &#96;5&#96; (&#96;tool_not_found&#96;) before the clock starts. A server may serve URIs or prompts it doesn't list, so a bad one shows up as that step's &#96;errors&#96;.</p></details>

- `--load-scenario` 取代 `--tool-name` , `--tool-arg` , `--tool-args-json` 和 `--tool-metadata` ，因此与其中任何一种结合都被拒绝。 `--method tools/call` 仍然需要，因为它选择了负载模式。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--load-scenario&#96; replaces &#96;--tool-name&#96;, &#96;--tool-arg&#96;, &#96;--tool-args-json&#96; and &#96;--tool-metadata&#96;, so combining it with any of them is refused. &#96;--method tools/call&#96; is still required, since it selects the load mode.</p></details>

## 踩踏和加载

一个货币或率显示服务器在一个负载级别上的表现。 为了找到延迟或错误开始攀升的地方，在一次运行中连续进行上升阶段，每场各有一个摘要行：

<details class="mcp-en"><summary>英文对照</summary><p>One concurrency or rate shows how a server behaves at one load level. To find where latency or errors start climbing, run consecutive stages at rising levels in one run, with one summary row per stage:</p></details>

*bash*

<pre v-pre><code># concurrency 10, 25, 50, then 100, 30 seconds each&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-steps 10,25,50,100 --load-step-duration 30&#10;&#10;# rate from 50/s to 500/s over two minutes in 10 s stairs, over 200 workers,&#10;# stopping at the first stage whose p99 tops 250 ms&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-ramp 50:500:120 --load-step-duration 10 \&#10;  --load-step-by rate --load-concurrency 200 --load-max-p99 250 --load-stop-on-breach</code></pre>

- `--load-steps <list>` 运行一个阶段每关。 `--load-ramp <from>:<to>:<sec>` 是 `sec / --load-step-duration` 级的阶梯，其水平从 `from` 到 `to` 的间距均匀，两者均包括在内。 楼梯而不是连续的坡道，使每一层都有足够的时间测量和排成一排。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--load-steps &lt;list&gt;&#96; runs one stage per level. &#96;--load-ramp &lt;from&gt;:&lt;to&gt;:&lt;sec&gt;&#96; is a staircase of &#96;sec / --load-step-duration&#96; stages with levels spaced evenly from &#96;from&#96; to &#96;to&#96;, both included. Stairs rather than a continuous ramp give every level enough time to measure and a row of its own.</p></details>

- `--load-step-by` 说什么是关卡集。 `concurrency` (默认)是飞行中的调用，因此 `--load-concurrency` 被拒绝。 `rate` 是每秒通过固定的 `--load-concurrency` 工作进程池开始的调用，因此 `--load-rate` 被拒绝。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--load-step-by&#96; says what a level sets. &#96;concurrency&#96; (the default) is calls in flight, so &#96;--load-concurrency&#96; is refused. &#96;rate&#96; is calls started per second over a fixed pool of &#96;--load-concurrency&#96; workers, so &#96;--load-rate&#96; is refused.</p></details>

- 每个阶段运行 `--load-step-duration` 指定的秒数（默认 `10`）。因此不接受 `--load-duration` 或 `--load-requests`。 连接打开一次，每个阶段都服务。

<details class="mcp-en"><summary>英文对照</summary><p>- Each stage runs for &#96;--load-step-duration&#96; seconds (default &#96;10&#96;), so &#96;--load-duration&#96; and &#96;--load-requests&#96; are refused. Connections are opened once and serve every stage.</p></details>

- 汇总保持其总数在最高水平，跨越每个阶段，并增加一个 `stages` 阵列，每个运行的阶段有一个完整的汇总，每个都载有 `stage` , `stepBy` 和 `level` .

<details class="mcp-en"><summary>英文对照</summary><p>- The summary keeps its totals at the top level, across every stage, and adds a &#96;stages&#96; array with one full summary per stage that ran, each carrying &#96;stage&#96;, &#96;stepBy&#96; and &#96;level&#96;.</p></details>

- 任何早期的停留都会结束运行。 与 `--load-stop-on-breach` ，需要门槛，第一阶段违反一个，与 `stoppedEarly.reason` `threshold_breached` . 没有它，每个阶段运行，运行仍然退出 `10` 如果任何阶段被突破。

[threshold](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#thresholds)

<details class="mcp-en"><summary>英文对照</summary><p>- Any early stop ends the run. With &#96;--load-stop-on-breach&#96;, which needs a threshold, so does the first stage that breaches one, with &#96;stoppedEarly.reason&#96; &#96;threshold_breached&#96;. Without it every stage runs, and the run still exits &#96;10&#96; if any stage breached.</p></details>

## 打开环路

默认 `--load-rate` 是闭锁-loop:一个没有工作进程可以自由取用的插槽被丢弃，因此一个对速率来说太慢的服务器发送的请求较少，其延迟看起来比用户所看到的要健康。 `--load-open-loop` 将速率网格作为到达时间表：

<details class="mcp-en"><summary>英文对照</summary><p>By default &#96;--load-rate&#96; is closed-loop: a slot that no worker is free to take is dropped, so a server too slow for the rate is sent fewer requests and its latency looks healthier than its users would see. &#96;--load-open-loop&#96; keeps the rate grid as the arrival schedule instead:</p></details>

- 跑步持续时没有空档 每一个工作进程都忙着等等一个自由人就开始

<details class="mcp-en"><summary>英文对照</summary><p>- No slot is dropped while the run lasts. A slot that comes due while every worker is busy waits, and starts as soon as one frees.</p></details>

——每一次通话从预定的开始时间开始计时，所以等待工作进程算在它的潜伏时间，排队在慢服务器显示后 `latencyMs` .

<details class="mcp-en"><summary>英文对照</summary><p>- Each call is timed from its scheduled start, so the wait for a worker counts in its latency, and queueing behind a slow server shows in &#96;latencyMs&#96;.</p></details>

- `--load-concurrency` 仍然在航班中封住调用。 窗口关闭时的槽仍在等待 `droppedSlots` ，摘要则携带 `"openLoop": true` .

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--load-concurrency&#96; still caps the calls in flight. Slots still waiting when the window closes are reported in &#96;droppedSlots&#96;, and the summary carries &#96;"openLoop": true&#96;.</p></details>

-它需要 `--load-rate` ，或 `--load-step-by rate` ，其阶段然后都运行开放循环。

<details class="mcp-en"><summary>英文对照</summary><p>- It needs &#96;--load-rate&#96;, or &#96;--load-step-by rate&#96;, whose stages then all run open loop.</p></details>

## 当运行失败或停止时

该工具在钟开始前一度被查，因此一个缺失的工具退出 `5` ，而不是报告100%的误差率。 否则一个完成的运行退出 `0` 不管它的误差率，因为汇总是结果，除非设定了阈值。

[threshold](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#thresholds)

<details class="mcp-en"><summary>英文对照</summary><p>The tool is looked up once before the clock starts, so a missing tool exits &#96;5&#96; instead of reporting a 100% error rate. Otherwise a completed run exits &#96;0&#96; whatever its error rate, because the summary is the result, unless a threshold is set.</p></details>

中途死亡的服务器否则会把其余窗口变成数千个瞬间故障，所以一旦连续投出50个调用，或者调用只投出1秒钟，运行就会提前停止，或者调用就无所作为。 只抛出数：工具错误是服务器应答。 总结涵盖了完成和携带的 `"stoppedEarly": { "reason": "consecutive_errors" }` ，并附有对stderr的警告。 退出代码不变。

<details class="mcp-en"><summary>英文对照</summary><p>A server that dies mid-run would otherwise turn the rest of the window into thousands of instant failures, so the run stops early once 50 calls in a row have thrown, or calls have done nothing but throw for a full second. Only thrown calls count: a tool error is the server answering. The summary covers what completed and carries &#96;"stoppedEarly": &#123; "reason": "consecutive_errors" &#125;&#96;, with a warning on stderr. The exit code is unchanged.</p></details>

第一个Ctrl+C或SIGTERM停止新调用，让飞行中的人完成，打印完成的 `stoppedEarly.reason` `interrupted` 的汇总，并退出 `130` (信封 `code` `interrupted` )而不检查任何阈值。 第二次Ctrl+C出口 `130` 立即。

<details class="mcp-en"><summary>英文对照</summary><p>The first Ctrl+C or SIGTERM stops new calls, lets the in-flight ones finish, prints the summary of what completed with &#96;stoppedEarly.reason&#96; &#96;interrupted&#96;, and exits &#96;130&#96; (envelope &#96;code&#96; &#96;interrupted&#96;) without checking any threshold. A second Ctrl+C exits &#96;130&#96; immediately.</p></details>

负载运行不会促进 OAuth 的升级。 一个需要范围会议的工具缺乏失败的每个调用，挑战出现在 `errorMessages` 中。 运行一个平原 `tools/call` 工具先授予瞄准镜，然后加载。

<details class="mcp-en"><summary>英文对照</summary><p>A load run does not prompt for OAuth step-up. A tool that needs scopes the session lacks fails every call, and the challenge shows in &#96;errorMessages&#96;. Run one plain &#96;tools/call&#96; of the tool first to grant the scopes, then load it.</p></details>

## 阈值

设定一个起始点，打开运行中的 CI 任务而不解析摘要：

<details class="mcp-en"><summary>英文对照</summary><p>Set a threshold to gate a CI job on the run without parsing the summary:</p></details>

*bash*

<pre v-pre><code># fail the job if more than 1% of calls fail, or p99 is above 250 ms&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-requests 1000 \&#10;  --load-max-error-rate 0.01 --load-max-p99 250</code></pre>

| 参数<br><small>Flag</small> | 退出 `10` 当<br><small>Exits 10 when</small> | 信封 `code`<br><small>Envelope code</small> |
| --- | --- | --- |
| `--load-max-error-rate <fraction>` | 失败的调用份额高于此值 ( `0` 到 `1` ).<br><small>The share of failed calls is above this value (0 to 1).</small> | `load_error_rate_exceeded` |
| `--load-max-p50 <ms>` | 成功调用的p50 潜伏度超过这几毫秒<br><small>The p50 latency of the successful calls is above this many milliseconds.</small> | `load_p50_exceeded` |
| `--load-max-p95 <ms>` | 同样的，对于p95。<br><small>The same, for p95.</small> | `load_p95_exceeded` |
| `--load-max-p99 <ms>` | 同样的，对于p99。<br><small>The same, for p99.</small> | `load_p99_exceeded` |
| `--load-min-throughput <n>` | 少于这批每秒的调用成功( `okThroughput` ).<br><small>Fewer than this many calls per second succeeded (okThroughput).</small> | `load_throughput_below` |

- 全部的简表先印好 突破后退出 `10` ，在stderr上有一个错误信封。 当数个被突破时，消息列出全部， `code` 将表顺序中的第一位命名。

<details class="mcp-en"><summary>英文对照</summary><p>- The full summary prints first either way. A breach then exits &#96;10&#96; with an error envelope on stderr. When several are breached, the message lists them all and the &#96;code&#96; names the first in the table's order.</p></details>

- 等于阈值的值。 错误率检查使用失败调用( `toolErrors` + `errors` ，超过 `requests` )的准确份额，而不是四舍五入的 `errorRate` ，因此 `--load-max-error-rate 0` 一次失败时失败。

<details class="mcp-en"><summary>英文对照</summary><p>- A value equal to the threshold passes. The error-rate check uses the exact share of failed calls (&#96;toolErrors&#96; plus &#96;errors&#96;, over &#96;requests&#96;), not the rounded &#96;errorRate&#96;, so &#96;--load-max-error-rate 0&#96; fails on a single failure.</p></details>

- 即时检查判断成功通话，运行中一半的通话即时失效，无法传递其故障的速度。 一次没有成功调用的运行没有时间比较，但失败了。 `--load-min-throughput` 同样，只计算成功的调用。

<details class="mcp-en"><summary>英文对照</summary><p>- The latency checks judge the successful calls, so a run where half the calls fail instantly can't pass on the speed of its failures. A run where no call succeeded has no latency to compare, and fails. &#96;--load-min-throughput&#96; likewise counts only successful calls.</p></details>

- 一步步跑是逐个阶段判断的，信息命名了第一阶段突破。

[stepped run](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#stepped-and-ramped-load)

<details class="mcp-en"><summary>英文对照</summary><p>- A stepped run is judged stage by stage, and the message names the first stage that breached.</p></details>

## 与基准的比较

绝对阈值必须选择，然后随着服务器的变化重新选择。 以“不比上次更糟糕”的门，

<details class="mcp-en"><summary>英文对照</summary><p>An absolute threshold has to be picked, and re-picked as the server changes. To gate on "no worse than last time" instead, save one run's summary and compare later runs against it:</p></details>

*bash*

<pre v-pre><code># on the release: save the summary&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-duration 30 --format json &gt; baseline.json&#10;&#10;# on each change: the same run, failing if anything is more than 10% worse&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-duration 30 \&#10;  --load-baseline baseline.json --load-max-regression 10%</code></pre>

- 比较四个数字：成功的调用和 `okThroughput` 的p50和p99，通过相对变化，以及百分点的误差率，因为健康基准的错误率通常为 `0` ，任何与之相对的变化都是无限的。

<details class="mcp-en"><summary>英文对照</summary><p>- Four figures are compared: p50 and p99 of the successful calls and &#96;okThroughput&#96; by relative change, and the error rate in percentage points, since a healthy baseline's error rate is usually &#96;0&#96; and any relative change from it is infinite.</p></details>

-摘要之后的比较打印，每图一行(由 `--quiet` 投放). 没有 `--load-max-regression` 它只报道。 有了它，一个比基线差得多的数字就比预算退出要多 `10` ( `load_regression` ). 绝对阈值首先要加以判断。

<details class="mcp-en"><summary>英文对照</summary><p>- The comparison prints on stderr after the summary, one line per figure (dropped by &#96;--quiet&#96;). Without &#96;--load-max-regression&#96; it only reports. With it, a figure worse than the baseline by more than the budget exits &#96;10&#96; (&#96;load_regression&#96;). Absolute thresholds are judged first.</p></details>

- 两种运行必须具有相同的形状：相同的工具或情景步骤，货币，持续时间，请求计数，速率，开放环路，连接，churn和阶段。 否则运行退出 `1` ( `load_baseline_mismatch` )，列出每个差异，而不是比较意味着不同事物的数字。 一步步跑是逐个阶段比较的。

<details class="mcp-en"><summary>英文对照</summary><p>- The two runs must have the same shape: the same tool or scenario steps, concurrency, duration, request count, rate, open loop, connections, churn and stages. Otherwise the run exits &#96;1&#96; (&#96;load_baseline_mismatch&#96;) and lists every difference, rather than comparing numbers that mean different things. A stepped run is compared stage by stage.</p></details>

- 基线在任何连接之前就被读取了 要么接受JSON形状：CLI的 `{ "result": … }` 信封，要么是mcpdo和管状运行打印的光线摘要。 不属于汇总的文件，或提早停止的基准运行，退出 `1` ( `load_baseline_invalid` ).

<details class="mcp-en"><summary>英文对照</summary><p>- The baseline is read before anything connects. Either JSON shape is accepted: the CLI's &#96;&#123; "result": … &#125;&#96; envelope, or the bare summary that mcpdo and a piped run print. A file that isn't a summary, or a baseline run that stopped early, exits &#96;1&#96; (&#96;load_baseline_invalid&#96;).</p></details>

## 多次会议

默认情况下，所有调用都共享一个连接，所以运行量度服务器如何在单个会话中应对同时提出的请求。 `--load-connections <n>` 打开 `n` 与同一传输，头和 OAuth 的独立连接。 使用它来查看每个会话状态，会话设置成本，连接限制和争论，这些都只出现在会话中。

<details class="mcp-en"><summary>英文对照</summary><p>By default all calls share one connection, so a run measures how a server copes with concurrent requests on a single session. &#96;--load-connections &lt;n&gt;&#96; opens &#96;n&#96; independent connections with the same transport, headers and OAuth. Use it to see per-session state, session setup cost, connection limits and contention that only appear across sessions.</p></details>

-只有HTTP和SSE。 - 说吧。 over stdio ，每个连接都会产生自己的服务器进程，这个进程测试 `n` 孤立的服务器，而不是在 `n` 会话下测试一个服务器。 超过一个连接在 stdio 出口 `1` ( `load_flag_conflict` ).

<details class="mcp-en"><summary>英文对照</summary><p>- HTTP and SSE only. Over stdio, every connection would spawn its own server process, which tests &#96;n&#96; isolated servers rather than one server under &#96;n&#96; sessions. More than one connection over stdio exits &#96;1&#96; (&#96;load_flag_conflict&#96;).</p></details>

- `--load-concurrency` 和 `--load-rate` 是贯穿所有连接的总数。 工作进程的分布如数所允许的均匀，因此 `--load-connections` 不能超过 `--load-concurrency` .

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--load-concurrency&#96; and &#96;--load-rate&#96; are totals across all connections. Workers are split as evenly as the counts allow, so &#96;--load-connections&#96; can't exceed &#96;--load-concurrency&#96;.</p></details>

- 设置不包含在延迟。 每一个连接在钟开始前都会打开。 它们的连接时间在 `connections.connectMs` 中单独报告。

<details class="mcp-en"><summary>英文对照</summary><p>- Setup is excluded from latency. Every connection opens before the clock starts. Their connect times are reported separately in &#96;connections.connectMs&#96;.</p></details>

- 连接不能打开，不是一个调用错误。 运行在打开的连接上继续，失败被算在 `connections` 下，从不在 `errors` 或 `errorRate` 中：

<details class="mcp-en"><summary>英文对照</summary><p>- A connection that fails to open is not a call error. The run continues on the connections that opened, and the failures are counted under &#96;connections&#96;, never in &#96;errors&#96; or &#96;errorRate&#96;:</p></details>

*json*

<pre v-pre><code>"connections": {&#10;  "requested": 50,&#10;  "opened": 48,&#10;  "failed": 2,&#10;  "connectMs": { "min": 8.2, "mean": 21.7, "p50": 19.4, "p90": 33.0, "p95": 38.1, "p99": 41.8, "p999": 41.8, "max": 41.8 },&#10;  "errorMessages": [{ "message": "Too many sessions", "count": 2 }]&#10;}</code></pre>

- OAuth. 额外的连接重复使用第一个连接的符号，并且从不开始自己登录。 针对一个旋转刷新符的服务器，两个连接在同一时刻刷新一个过期的符的符，可能会丢失刷新符，这显示为调用错误。

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth. The extra connections reuse the first connection's token and never start a sign-in of their own. Against a server that rotates refresh tokens, two connections refreshing an expired token at the same moment can lose a refresh, which shows up as call errors.</p></details>

## 会话

`--load-connections` 打开其会话一次并保持它们，所以会话设置，每个会话状态和许多短寿命会话，而这是网关背后的服务器大多看到的，从没有负载。 与 `--load-churn` ，每个工作进程连接，使 `--load-churn-calls` 调用(默认 `1` )，断开，并重新开始：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--load-connections&#96; opens its sessions once and keeps them, so session setup, per-session state and many short-lived sessions, which is what a server behind a gateway mostly sees, are never under load. With &#96;--load-churn&#96;, every worker connects, makes &#96;--load-churn-calls&#96; calls (default &#96;1&#96;), disconnects, and starts over:</p></details>

*bash*

<pre v-pre><code># 20 workers, each opening a fresh session for every 5 calls, for 30 s&#10;mcp-inspector --cli https://example.com/mcp --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-concurrency 20 --load-duration 30 \&#10;  --load-churn --load-churn-calls 5</code></pre>

- 连接不在调用中 其会话在自己的 `churn` 块中报告： `opened` , `failed` , `closeFailed` , `connectMs` (包括握手)和连接 `errorMessages` . 在开放循环中，一个调用从预定的起始时间算起，所以连接就在那里内部。

[open loop](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/load-testing#open-loop)

<details class="mcp-en"><summary>英文对照</summary><p>- Connecting is not in the call latency. The sessions are reported in their own &#96;churn&#96; block: &#96;opened&#96;, &#96;failed&#96;, &#96;closeFailed&#96;, &#96;connectMs&#96; (handshake included) and the connect &#96;errorMessages&#96;. In open loop, a call is timed from its scheduled start, so the connect is inside it there.</p></details>

- 无法打开的会话不是一个调用错误，但它确实算在早期的停止，所以拒绝每个会话的服务器会在大约一秒钟内停止运行。

<details class="mcp-en"><summary>英文对照</summary><p>- A session that fails to open is not a call error, but it does count toward the early stop, so a server refusing every session stops the run in about a second.</p></details>

- HTTP和SSE只因与 `--load-connections` 相同的原因，而不与它结合。 会话只使用存储的证书，因此CLI的第一个连接完成任何登录。

<details class="mcp-en"><summary>英文对照</summary><p>- HTTP and SSE only, for the same reason as &#96;--load-connections&#96;, and not combined with it. Sessions use stored credentials only, so the CLI's first connection completes any sign-in.</p></details>

- `--load-rate` 转会速度，连接包括，所以一个缓慢的握手转动需要关闭偶数网格。 丢失的槽为失败或延迟连接显示为 `droppedSlots` .

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--load-rate&#96; paces a session's turn, connect included, so a slow handshake shifts calls off the even grid. Slots lost to failed or late connects show as &#96;droppedSlots&#96;.</p></details>

## 通知风扇

请求的暂时性没有说明服务器给许多订阅者扇 `notifications/resources/updated` 的费用，或者每个用户等待多长时间。 `--load-subscribe <uri>` 打开 `--load-subscribers` 会话(默认 `1` )，订阅每个资源，并计量通知：

<details class="mcp-en"><summary>英文对照</summary><p>A request's latency says nothing about what it costs a server to fan &#96;notifications/resources/updated&#96; out to many subscribers, or how long each one waits. &#96;--load-subscribe &lt;uri&gt;&#96; opens &#96;--load-subscribers&#96; sessions (default &#96;1&#96;), subscribes each to the resource, and measures the notifications instead:</p></details>

*bash*

<pre v-pre><code># 50 subscribers; each call of update_doc should notify all of them&#10;mcp-inspector --cli https://example.com/mcp --method tools/call \&#10;  --tool-name update_doc --tool-arg id=1 --load --load-requests 100 \&#10;  --load-subscribe docs://1 --load-subscribers 50&#10;&#10;# no trigger: listen for 30 s to the server's own updates&#10;mcp-inspector --cli https://example.com/mcp --method tools/call --load \&#10;  --load-subscribe feed://live --load-subscribers 50 --load-duration 30</code></pre>

- 触发，带有工具或情景：每次成功调用都会更新一次资源。 触发器一次运行一个( `--load-concurrency` 必须是 `1` )，因此每次通知都可以与其调用匹配，发送延迟从该调用的起始开始。

<details class="mcp-en"><summary>英文对照</summary><p>- Triggered, with a tool or scenario: each successful call is expected to update the resource once. Triggers run one at a time (&#96;--load-concurrency&#96; must be &#96;1&#96;), so each notification can be matched to its call, and delivery latency runs from that call's start.</p></details>

- 被动，没有工具：没有叫什么。 跑步听 `--load-duration` ，送行延时从第一订阅者收到每份更新，因此它测量的是扇出(form-out)的传播，而不是其绝对成本。

<details class="mcp-en"><summary>英文对照</summary><p>- Passive, with no tool: nothing is called. The run listens for &#96;--load-duration&#96;, and delivery latency runs from the first subscriber's receipt of each update, so it measures the spread of the fan-out rather than its absolute cost.</p></details>

- 运行后，订阅者获得 `--load-subscribe-wait` 秒(默认 `2` )来追赶，而任何到时尚未到达的，都会错过。 `fanout` 块报告 `updates` (预计每个用户), `delivered` , `missed` , `sessionsMissed` , `unexpected` , `deliveryMs` ，以及设置成本 `connectMs` 和 `subscribeMs` .

<details class="mcp-en"><summary>英文对照</summary><p>- After the run, subscribers get &#96;--load-subscribe-wait&#96; seconds (default &#96;2&#96;) to catch up, and whatever hasn't arrived by then is missed. The &#96;fanout&#96; block reports &#96;updates&#96; (expected per subscriber), &#96;delivered&#96;, &#96;missed&#96;, &#96;sessionsMissed&#96;, &#96;unexpected&#96;, &#96;deliveryMs&#96;, and the setup costs &#96;connectMs&#96; and &#96;subscribeMs&#96;.</p></details>

- 无法打开或订阅的会话算在 `failed` 中，运行继续到其余部分。 一个以上的订阅者需要一个HTTP或SSE服务器，额外会话只使用存储的证书。 Fan-out不能与 `--load-connections` , `--load-churn` ，踩载， `--load-warmup` 或 `--load-open-loop` 结合。

<details class="mcp-en"><summary>英文对照</summary><p>- A session that fails to open or subscribe is counted in &#96;failed&#96;, and the run continues with the rest. More than one subscriber needs an HTTP or SSE server, and the extra sessions use stored credentials only. Fan-out can't be combined with &#96;--load-connections&#96;, &#96;--load-churn&#96;, stepped load, &#96;--load-warmup&#96; or &#96;--load-open-loop&#96;.</p></details>

## 多个生成程序

一个节点过程有一个天花板，因此在高负荷时 Inspector 本身可以成为瓶颈而不是服务器。 在CLI中， `--load-workers <n>` 分布一个运行于 `n` 生成器过程：

<details class="mcp-en"><summary>英文对照</summary><p>One Node process has a ceiling, so at high load the Inspector itself can become the bottleneck rather than the server. In the CLI, &#96;--load-workers &lt;n&gt;&#96; spreads one run over &#96;n&#96; generator processes:</p></details>

*bash*

<pre v-pre><code># 400 in flight, 4000 calls/s, over 4 generator processes&#10;mcp-inspector --cli https://example.com/mcp --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-concurrency 400 --load-rate 4000 \&#10;  --load-duration 60 --load-workers 4</code></pre>

- 跑一次，分开。 CLI连接一次，所以任何登录在工作进程开始前都会发生，然后作为 `n` 孩子的过程重新运行自己的命令。 每张都取一个偶数份额 `--load-concurrency` , `--load-requests` 和 `--load-rate` ，只与存储的证书连接。 其他一切，如持续时间、暖暖、情景和辩论行，都适用于每个工作进程。

<details class="mcp-en"><summary>英文对照</summary><p>- One run, split. The CLI connects once, so any sign-in happens before a worker starts, then re-runs its own command as &#96;n&#96; child processes. Each takes an even share of &#96;--load-concurrency&#96;, &#96;--load-requests&#96; and &#96;--load-rate&#96;, and connects with stored credentials only. Everything else, such as the duration, warm-up, scenario and argument rows, applies to every worker as given.</p></details>

- 一份总结，完全合并。 工作进程们把计数、误差计数和直径图发回，全国劳工联合会把它们合并起来，好像一个记录员看到过每一个调用。 汇总收益 `"workers": n` ，阈值和基线判断合并结果。

<details class="mcp-en"><summary>英文对照</summary><p>- One summary, merged exactly. The workers send back their counts, error tallies and latency histograms, and the CLI merges them as if one recorder had seen every call. The summary gains &#96;"workers": n&#96;, and thresholds and baselines judge the merged result.</p></details>

-一站到达每个工作进程。 如果一个工作进程提前停工，则CLI以相同的理由停止了其余部分 `stoppedEarly` . Ctrl+C 停止全部，并仍然打印合并摘要。 如果工作进程彻底失败，一旦其他工作进程停止运行，运行就会用该工作进程的退出代码( `load_worker_failed` )退出。

<details class="mcp-en"><summary>英文对照</summary><p>- One stop reaches every worker. If one worker stops early, the CLI stops the rest with the same &#96;stoppedEarly&#96; reason. Ctrl+C stops them all and still prints the merged summary. If a worker fails outright, the run exits with that worker's exit code (&#96;load_worker_failed&#96;) once the rest have stopped.</p></details>

- 费率和混合率贯穿各个过程。 每个工作进程的费率网格被抵消，因此过程相互间间隔为一个均匀， <code v-pre>{{seq}}</code> 和 <code v-pre>{{worker}}</code> 在它们之间保持独特。 进步线将每个工作进程的最新报告加起来，最慢的工作进程的p50和p99，而最后总结的迟到是准确的。

<details class="mcp-en"><summary>英文对照</summary><p>- The rate and the mix hold across processes. Each worker's rate grid is offset so the processes interleave into one even spacing, and &#96;&#123;&#123;seq&#125;&#125;&#96; and &#96;&#123;&#123;worker&#125;&#125;&#96; stay unique across them. Progress lines add up every worker's latest report, with the slowest worker's p50 and p99, while the final summary's latencies are exact.</p></details>

- `n` 不得超过 `--load-concurrency` 或 `--load-requests` . 仅限HTTP和SSE，因为每个工作进程都开始自己的课。 不与加载结合， `--load-interval` , `--load-connections` , `--load-churn` , `--load-subscribe` 或 `--output` .mcpdo没有 `--load-workers` ，因为它运行发生在它所持连接上的守护进程内部。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;n&#96; can't exceed &#96;--load-concurrency&#96; or &#96;--load-requests&#96;. HTTP and SSE only, since each worker opens its own session. Not combined with stepped load, &#96;--load-interval&#96;, &#96;--load-connections&#96;, &#96;--load-churn&#96;, &#96;--load-subscribe&#96; or &#96;--output&#96;. mcpdo has no &#96;--load-workers&#96;, because its run happens inside the daemon on the connection it holds.</p></details>

## 在一个mcpdo 连接上

`mcpdo tools/call --load` 取上方除 `--output` 和 `--load-workers` 之外的每一面参数。 默认 `--format text` 打印出与 CLI 相同的可读摘要表，运行时在stderr 上刻有进度行。 `--format json` 打印摘要对象本身，没有 `{ "result": … }` 信封，像其他每个mcpdo命令一样，并询问守护进程没有进度行。 被突破的阈值或基线出口 `10` 在摘要打印后，带有相同的封套 `code` ,CLI使用。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcpdo tools/call --load&#96; takes every flag above except &#96;--output&#96; and &#96;--load-workers&#96;. The default &#96;--format text&#96; prints the same readable summary table as the CLI, with progress lines on stderr while the run goes. &#96;--format json&#96; prints the summary object itself, with no &#96;&#123; "result": … &#125;&#96; envelope, like every other mcpdo command, and asks the daemon for no progress lines. A breached threshold or baseline exits &#96;10&#96; after the summary is printed, with the same envelope &#96;code&#96; the CLI uses.</p></details>

守护进程连接的运行如何不同：

<details class="mcp-en"><summary>英文对照</summary><p>How a run differs on a daemon connection:</p></details>

- 运行发生在守护进程内部，在连接的现场客户端与它的传输，头和 OAuth 符号。 `mcpdo` 过程使整个运行时间进行一次往返，因此一个长 `--load-duration` 或一个长的阶段楼梯没有被切断。 连接的请求超时仍然适用于每个调用。

<details class="mcp-en"><summary>英文对照</summary><p>- The run happens inside the daemon, on the connection's live client with its transport, headers and OAuth tokens. The &#96;mcpdo&#96; process makes one round trip for the whole run, so a long &#96;--load-duration&#96; or a long staircase of stages is not cut off. The connection's request timeout still applies to each call.</p></details>

- 档案由 `mcpdo` 阅读，而不是守护进程。 A `--load-scenario` , `--load-args-file` 或 `--load-baseline` 路径相对您的工作目录。 解析的内容随运行前往守护进程。

<details class="mcp-en"><summary>英文对照</summary><p>- Files are read by &#96;mcpdo&#96;, not the daemon. A &#96;--load-scenario&#96;, &#96;--load-args-file&#96; or &#96;--load-baseline&#96; path is relative to your working directory. The parsed contents travel to the daemon with the run.</p></details>

- 稍后在同一连接上的命令等待它。 连接一次运行一个调用，负载运行是一个调用，所以在运行结束时发送一个 `tools/list` 中运行开始。 其他连接，以及已经运行的 `logging/tail` 或 `resources/subscribe` 流，则不受影响。

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo)

<details class="mcp-en"><summary>英文对照</summary><p>- Later commands on the same connection wait for it. A connection runs one call at a time, and the load run is one call, so a &#96;tools/list&#96; sent mid-run starts when the run ends. Other connections, and a &#96;logging/tail&#96; or &#96;resources/subscribe&#96; stream that is already running, are unaffected.</p></details>

- Ctrl+C结束运行。 不再开始通话，航班中取消通话，因此即时免费连接。 不得印摘要，因召者已去。

<details class="mcp-en"><summary>英文对照</summary><p>- Ctrl+C ends the run. No more calls start and the in-flight ones are cancelled, so the connection is free at once. No summary is printed, since the caller has gone.</p></details>

- 中断连接结束运行早期有一个完成的总结，标记 `"stoppedEarly": { "reason": "connection_lost" }` . 调用在飞行时，它被降为 `errors` ，在 `errorMessages` 下，在 `AbortError: load run stopped: <detail>` 。 连接保持时不断失败的调用服务器会停止运行 `consecutive_errors` ，如CLI中。 下一个命令会像往常一样恢复连接。

<details class="mcp-en"><summary>英文对照</summary><p>- A dropped connection ends the run early with a summary of what completed, marked &#96;"stoppedEarly": &#123; "reason": "connection_lost" &#125;&#96;. Calls that were in flight when it dropped count as &#96;errors&#96;, under &#96;errorMessages&#96; as &#96;AbortError: load run stopped: &lt;detail&gt;&#96;. A server that keeps failing calls while the connection stays up stops the run with &#96;consecutive_errors&#96;, as in the CLI. The next command revives the connection as usual.</p></details>

- 守护进程内部会增加会议 `--load-connections` , `--load-churn` 和 `--load-subscribers` 从连接存储的设置中打开它们的会话，只使用存储的证书，所以先连接。 连接自己的客户端总是第一个会话。 附加赛从未出现于 `connections/list` ，在跑步结束后即关闭。

<details class="mcp-en"><summary>英文对照</summary><p>- Extra sessions open inside the daemon. &#96;--load-connections&#96;, &#96;--load-churn&#96; and &#96;--load-subscribers&#96; open their sessions from the connection's stored settings, using stored credentials only, so connect first. The connection's own client is always the first session. The extras never appear in &#96;connections/list&#96;, and they close when the run ends.</p></details>

- 已订阅的连接到 `--load-subscribe` 资源，通过运行 `resources/subscribe` 流，在运行中被监听，并在运行后左侧订阅。

<details class="mcp-en"><summary>英文对照</summary><p>- A connection already subscribed to the &#96;--load-subscribe&#96; resource, through a running &#96;resources/subscribe&#96; stream, is listened on during the run and left subscribed after it.</p></details>

- 以利诱语被取消。 在运行中间无法响应调用，因此在一时间会看到每个请求被取消时会触发的服务器。 使用 `connect --elicit off` 来阻止服务器询问。

<details class="mcp-en"><summary>英文对照</summary><p>- Elicitations are cancelled. No call can be answered in the middle of a run, so a server that elicits during one sees each request cancelled. Use &#96;connect --elicit off&#96; to keep the server from asking.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
