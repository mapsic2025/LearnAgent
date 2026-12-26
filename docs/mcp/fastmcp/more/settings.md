---
title: "全局设置"
editLink: false
prev: false
next: false
outline: 2
---

# 全局设置

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/more/settings.mdx) · [中文站对照](https://fastmcp.cn/more/settings)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>配置 FastMCP 通过环境变量或。env文件的行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configure FastMCP behavior through environment variables or a .env file.</p></details>

<p v-pre>FastMCP 配置时使用 pydantic-sets. 每个设置都作为环境变量提供，并有一个 <code>FASTMCP_</code> 前缀。 设置从环境变量和一个 <code>.env</code> 文件加载。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP uses pydantic-settings for configuration. Every setting is available as an environment variable with a <code>FASTMCP_</code> prefix. Settings are loaded from environment variables and from a <code>.env</code> file.</p></details>

[pydantic-settings](https://docs.pydantic.dev/latest/concepts/pydantic_settings/)

`bash`

<pre v-pre><code># Set via environment&#10;export FASTMCP_LOG_LEVEL=DEBUG&#10;export FASTMCP_PORT=3000&#10;&#10;# Or use a .env file (loaded automatically)&#10;echo "FASTMCP_LOG_LEVEL=DEBUG" &gt;&gt; .env</code></pre>

<p v-pre>你可以改变 <code>.env</code> 设置时已装入文件 <code>FASTMCP_ENV_FILE</code> 环境变量(默认为 <code>.env</code> ). 因为这个文件被装入的控制，它必须被设定为环境变量——它不能被设置在一个 <code>.env</code> 文件本身内部。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can change which <code>.env</code> file is loaded by setting the <code>FASTMCP_ENV_FILE</code> environment variable (defaults to <code>.env</code>). Because this controls which file is loaded, it must be set as an environment variable — it cannot be set inside a <code>.env</code> file itself.</p></details>

## 日志

<table v-pre><tbody><tr><th>环境变量</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_LOG_LEVEL</code></td><td><code>Literal["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"]</code></td><td><code>INFO</code></td><td>FastMCP 自己的日志输出的日志级别。 Case-insensitive.</td></tr><tr><td><code>FASTMCP_LOG_ENABLED</code></td><td><code>bool</code></td><td><code>true</code></td><td>启用或禁用 FastMCP 完全日志。</td></tr><tr><td><code>FASTMCP_CLIENT_LOG_LEVEL</code></td><td><code>Literal["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]</code></td><td>无</td><td>发送到 MCP 客户端的邮件默认最小日志级别通过 <code>context.log()</code> . 设定时，此关卡以下的消息会被压制。 Handshake-era客户端可以使用 MCP <code>logging/setLevel</code> 请求来覆盖这个每会话;现代协议没有会话来维持这个关卡，因此其上的客户端在自己的日志处理器中通过关卡过滤。</td></tr><tr><td><code>FASTMCP_ENABLE_RICH_LOGGING</code></td><td><code>bool</code></td><td><code>true</code></td><td>使用丰富的格式来输出日志。 设定为 <code>false</code> ，用于平原 Python 日志记录。</td></tr><tr><td><code>FASTMCP_ENABLE_RICH_TRACEBACKS</code></td><td><code>bool</code></td><td><code>true</code></td><td>使用丰富的追踪错误。</td></tr><tr><td><code>FASTMCP_DEPRECATION_WARNINGS</code></td><td><code>bool</code></td><td><code>true</code></td><td>显示弃用警告。</td></tr><tr><td><code>FASTMCP_MCP_CAMELCASE_COMPAT</code></td><td><code>bool</code></td><td><code>true</code></td><td>桥后遗症骆驼Case读取于 MCP SDK对象(如。 <code>tool.inputSchema</code> , <code>result.isError</code> )在SDK v2重命名后，到他们的蛇_案例字段。 每一个桥面都读出一个 <code>FastMCPDeprecationWarning</code> . 设定为 <code>false</code> 以禁用 shims，在这种情况下只有蛇_ case names 解决。</td></tr></tbody></table>

<p v-pre>要从自己的入口点，例如一个 <code>--debug</code> 旗后，打开调试日志，通过 <code>log_level</code> 到 <code>run()</code> ，而不是自己重新配置日志记录。 只要服务器运行，它就适用于每个传输：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To turn on debug logging from your own entry point, for example behind a <code>--debug</code> flag, pass <code>log_level</code> to <code>run()</code> instead of reconfiguring logging yourself. It applies to every transport for as long as the server runs:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("my-server")&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(log_level="DEBUG")</code></pre>

## 传输和HTTP

<p v-pre>这些控制服务器在使用HTTP传输运行时的听觉。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These control how the server listens when running with an HTTP transport.</p></details>

<table v-pre><tbody><tr><th>环境变量</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_TRANSPORT</code></td><td><code>Literal["stdio", "http", "sse", "streamable-http"]</code></td><td><code>stdio</code></td><td>默认传输。</td></tr><tr><td><code>FASTMCP_HOST</code></td><td><code>str</code></td><td><code>127.0.0.1</code></td><td>宿主要绑住。</td></tr><tr><td><code>FASTMCP_PORT</code></td><td><code>int</code></td><td><code>8000</code></td><td>端口绑定。</td></tr><tr><td><code>FASTMCP_SSE_PATH</code></td><td><code>str</code></td><td><code>/sse</code></td><td>SSE 端点路径。</td></tr><tr><td><code>FASTMCP_MESSAGE_PATH</code></td><td><code>str</code></td><td><code>/messages/</code></td><td>SSE 消息端点的路径。</td></tr><tr><td><code>FASTMCP_STREAMABLE_HTTP_PATH</code></td><td><code>str</code></td><td><code>/mcp</code></td><td>Streamable HTTP 终点的路径。</td></tr><tr><td><code>FASTMCP_STATELESS_HTTP</code></td><td><code>bool</code></td><td><code>false</code></td><td>启用无状态的 HTTP 模式(每一次请求新传送)。 有用於多工部署。</td></tr><tr><td><code>FASTMCP_JSON_RESPONSE</code></td><td><code>bool</code></td><td><code>false</code></td><td>使用JSON响应代替SSE用于 Streamable HTTP .</td></tr><tr><td><code>FASTMCP_HTTP_HOST_ORIGIN_PROTECTION</code></td><td><code>bool \| "auto"</code></td><td>未设置</td><td>验证 <code>Host</code> 和浏览器 <code>Origin</code> 标题用于 Streamable HTTP 和 SSE 请求。 <code>true</code> 验证每个请求; <code>auto</code> 保护本地寄存服务器和明确的主机/原产地许可列表。 <code>false</code> 禁用此守护符和 FastMCP 的 DNS 绑定保护符用于端点。 当未设置时， <code>run()</code> 对绑定在回转主机上的服务器(默认 <code>127.0.0.1</code> )和 <code>false</code> 使用 <code>auto</code> ;另用 <code>http_app()</code> 使用 <code>false</code> .</td></tr><tr><td><code>FASTMCP_HTTP_ALLOWED_HOSTS</code></td><td><code>list[str] \| null</code></td><td><code>null</code></td><td>启用主机和源码保护时的额外信任主机名。 使用 JSON 阵列，如 <code>["mcp.example.com"]</code> 。</td></tr><tr><td><code>FASTMCP_HTTP_ALLOWED_ORIGINS</code></td><td><code>list[str] \| null</code></td><td><code>null</code></td><td>当启用主机和主机源保护时，浏览器来源是信任的。 配置 CORS 供浏览器读取。 使用 JSON 阵列，如 <code>["https://app.example.com"]</code> 。</td></tr><tr><td><code>FASTMCP_HTTP_SESSION_IDLE_TIMEOUT</code></td><td><code>float \| "auto" \| "none"</code></td><td><code>"auto"</code></td><td>秒态 Streamable HTTP 的会话在终止前可能仍然闲置。 <code>"auto"</code> 使用 MCP SDK的默认值：1800秒(30分钟)在SDK 2.2中，在早期版本中没有超时。 设定正数来覆盖它，或者 <code>none</code> 来禁用它。</td></tr><tr><td><code>FASTMCP_DEBUG</code></td><td><code>bool</code></td><td><code>false</code></td><td>传 <code>debug=True</code> 到 Starlette 后 Streamable HTTP 和SSE传输的应用，因此HTTP层中未处理的错误在回回回 它对 stdio 没有影响，不会改变 FastMCP 的日志级别;对调试日志使用 <code>FASTMCP_LOG_LEVEL=DEBUG</code> . 生产时不要让它被启用，因为追溯可以暴露内部。</td></tr></tbody></table>

<p v-pre>MCP SDK 2.2 也限制同时状态的HTTP会话到10,000. 保留默认闲置超时让废弃会话过期，并腾出新连接的能力。 使客户无法工作意味着客户必须明确关闭会议，以释放这种能力。 无状态的 HTTP不使用会话池。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP SDK 2.2 also limits concurrent stateful HTTP sessions to 10,000. Keeping the default idle timeout lets abandoned sessions expire and frees capacity for new connections. Disabling it means clients must explicitly close their sessions to release that capacity. Stateless HTTP does not use the session pool.</p></details>

## 错误处理

<table v-pre><tbody><tr><th>环境变量</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_MASK_ERROR_DETAILS</code></td><td><code>bool</code></td><td><code>false</code></td><td>发送到客户端前的遮罩错误细节。 启用时，只包含来自明确提出的 <code>ToolError</code> , <code>ResourceError</code> ，或 <code>PromptError</code> 的信息。</td></tr><tr><td><code>FASTMCP_STRICT_INPUT_VALIDATION</code></td><td><code>bool</code></td><td><code>false</code></td><td>对照 JSON 计划严格验证工具输入。 当禁用时，兼容输入被强制(例如字符串 <code>"10"</code> 成为整数 <code>10</code> ).</td></tr><tr><td><code>FASTMCP_MOUNTED_COMPONENTS_RAISE_ON_LOAD_ERROR</code></td><td><code>bool</code></td><td><code>false</code></td><td>装入挂载组件而不是日志警告时会上升错误。</td></tr></tbody></table>

## 通知

<table v-pre><tbody><tr><th>环境变量</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_ENABLE_SUBSCRIPTIONS_LISTEN</code></td><td><code>bool</code></td><td><code>true</code></td><td>服务 <code>subscriptions/listen</code> 在 <code>2026-07-28</code> 连接，广告 <code>listChanged</code> 和 <code>resources.subscribe</code> ，并发送 <code>notify_*</code> 的调用打开听流。 当 <code>false</code> , <code>subscriptions/listen</code> 返回 <code>Method not found</code> 时，这些能力被公示为 <code>false</code> , <code>notify_*</code> 则无所作为。 创建服务器时读取。 手握时代的连接没有受到影响。</td></tr></tbody></table>

## 客户端

<table v-pre><tbody><tr><th>环境变量</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_CLIENT_INIT_TIMEOUT</code></td><td><code>float \| None</code></td><td>无</td><td>客户端初始化握手时间以秒计的超时。 设定为 <code>0</code> 或未设置以禁用。</td></tr><tr><td><code>FASTMCP_CLIENT_DISCONNECT_TIMEOUT</code></td><td><code>float</code></td><td><code>5</code></td><td>最多等待干净断开后数秒后放弃。</td></tr><tr><td><code>FASTMCP_TASKS_CLIENT_POLL_INTERVAL</code></td><td><code>float</code></td><td><code>0.5</code></td><td>等待后台任务时，倒计时投票回放数以秒计。 需要 <code>fastmcp-tasks</code> 包头。 只在服务器不发布自己的广告 <code>pollIntervalMs</code> 时才适用：在这种情况下 <code>Task.wait()</code> 开始快速投票(~20ms)，并双倍达到这个上限，而不是在固定的cadence投票。 当服务器广告发布一个 <code>pollIntervalMs</code> 时，该间隔完全被尊重，而这个设置被忽略。</td></tr><tr><td><code>FASTMCP_CLIENT_RAISE_FIRST_EXCEPTIONGROUP_ERROR</code></td><td><code>bool</code></td><td><code>true</code></td><td>当一个 <code>ExceptionGroup</code> 被提出时，直接重提第一个错误而不是组合。 简化调试，但可能掩盖次要错误。</td></tr></tbody></table>

## 显示 CLI( D)

<table v-pre><tbody><tr><th>环境变量</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_SHOW_SERVER_BANNER</code></td><td><code>bool</code></td><td><code>true</code></td><td>启动时显示服务器横幅。 也可通过 <code>--no-banner</code> 或 <code>server.run(show_banner=False)</code> 控制。</td></tr><tr><td><code>FASTMCP_CHECK_FOR_UPDATES</code></td><td><code>Literal["stable", "prerelease", "off"]</code></td><td><code>stable</code></td><td>更新检查服务器横幅显示时和运行时 <code>fastmcp version</code> . <code>stable</code> 仅检查稳定的释放， <code>prerelease</code> 包括释放前， <code>off</code> 禁用检查。</td></tr><tr><td><code>FASTMCP_OAUTH_ENCRYPTION_KEY</code></td><td><code>str \| None</code></td><td>无</td><td>加密CLI OAuth 存储的 Fernet 密钥。 未设置或空值只使用内存。</td></tr></tbody></table>

## 遥测

<table v-pre><tbody><tr><th>环境变量</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_TELEMETRY_MODE</code></td><td><code>Literal["native", "propagation_only", "off"]</code></td><td><code>native</code></td><td>控制 FastMCP 原生 OpenTelemetry 仪表。 <code>native</code> 释出 FastMCP 的 MCP 横跨并传播微量上下文;因为 FastMCP 只使用 OpenTelemetry API，除非配置 SDK 和输出方，否则这几乎不花费任何成本。 <code>propagation_only</code> 保持 <code>_meta</code> 的痕量传播，而下游的父母仍然从即将到来的上下文中跨度，但没有发出 FastMCP 自己的跨度，因此另一个仪器层可以拥有 MCP 跨度。 <code>off</code> 是完全的通过：没有横跨，也没有提取或附着的微量上下文。</td></tr></tbody></table>

## 活动

<p v-pre><code>FASTMCP_EVENTS_REMOTE_URL</code> 设置共享的 HTTP 事件日志的基础 URL for <code>fastmcp-events</code> . 明确 <code>EventsExtension(log=...)</code> 优先。 既未配置，日志会保存在内存中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FASTMCP_EVENTS_REMOTE_URL</code> sets the base URL of a shared HTTP event log for <code>fastmcp-events</code>. An explicit <code>EventsExtension(log=...)</code> takes precedence. With neither configured, the log lives in memory.</p></details>

[事件](/mcp/fastmcp/servers/events)

## 任务 ( Docket )

<p v-pre>任务设置(即 <code>FASTMCP_DOCKET_</code> 和 <code>FASTMCP_TASKS_</code> 变量)在可选的 <code>fastmcp-tasks</code> 包中存在。 参见服务器配置任务，包括 <code>FASTMCP_TASKS_ENCRYPTION_KEY</code> 在休息时加密任务快照。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Task settings (the <code>FASTMCP_DOCKET_</code> and <code>FASTMCP_TASKS_</code> variables) live in the optional <code>fastmcp-tasks</code> package. See server tasks for configuration, including <code>FASTMCP_TASKS_ENCRYPTION_KEY</code> for encrypting task snapshots at rest.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

## 安全

<p v-pre>这些控制 FastMCP 用于认证时获取的外出获取的 SSRF 保护( S) OAuth 客户端元数据和JWKS).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These control FastMCP's SSRF protection for the outbound fetches it makes during authentication (OAuth client metadata and JWKS).</p></details>

<table v-pre><tbody><tr><th>环境变量</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_SSRF_TRUST_PROXY</code></td><td><code>bool</code></td><td><code>false</code></td><td>信任一个用于 SSRF 保护的 HTTP 代理服务器。 <code>false</code> , FastMCP 解决目标主机名本身时，如果它映射到一个私有的，回路的，链接本地的，或者保留的IP，则拒绝连接。 当 <code>true</code> , FastMCP 路由认证元数据和 JWKS通过配置的 <code>HTTPS_PROXY</code> / <code>ALL_PROXY</code> 获取，而不执行 <code>NO_PROXY</code> ;如果没有配置代理，则拒绝获取。</td></tr></tbody></table>

<p v-pre>默认情况下， FastMCP 通过解决目标主机名，拒绝任何向私人，回路，链接本地，或保留IP映射的地址，从而保护它的 OAuth 和JWKS获取对SSF的连接，然后将连接与该已验证的IP连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP protects its OAuth and JWKS fetches against SSRF by resolving the target hostname, rejecting any address that maps to a private, loopback, link-local, or reserved IP, and then pinning the connection to that validated IP.</p></details>

[SSRF](https://owasp.org/www-community/attacks/Server_Side_Request_Forgery)

<p v-pre>当一个企业 <code>CONNECT</code> 代理是唯一的Egress路径时，这种中断：容器往往完全无法解决外部DNS(只有代理可以)，即使能够解决，针入IP也会使TLS验证失败，因为公共证书列表主机名，而不是IP地址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This breaks when a corporate <code>CONNECT</code> proxy is the only egress path: the container often cannot resolve external DNS at all (only the proxy can), and even when it can, pinning to the IP makes TLS verification fail because public certificates list hostnames, not IP addresses.</p></details>

<p v-pre><code>FASTMCP_SSRF_TRUST_PROXY=true</code> 当一个信任的代理是您的授权的 Egrees. FastMCP 然后跳过 DNS 分辨率，IP 块列表，和连接 pinning，并通过标准 <code>HTTPS_PROXY</code> / <code>ALL_PROXY</code> 环境变量命名的代理服务器向主机名URL提出单一请求(按此顺序检查). HTTPS 和主机名检查仍然适用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>FASTMCP_SSRF_TRUST_PROXY=true</code> when a trusted proxy is your mandated egress. FastMCP then skips DNS resolution, the IP blocklist, and connection pinning, and makes a single request to the hostname URL through the proxy named by the standard <code>HTTPS_PROXY</code> / <code>ALL_PROXY</code> environment variables (checked in that order). The HTTPS-only and hostname checks still apply.</p></details>

**警告**

<p v-pre>此设置将 SSRF 保护转移到代理。 IP块列表无法通过代理执行，因为代理执行自己的DNS, FastMCP 验证一个代理配置，但不能验证其政策允许的。 只有当代理执行等效的目的地限制时才启用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This setting shifts SSRF protection to the proxy. The IP blocklist cannot be enforced through a proxy, because the proxy does its own DNS, and FastMCP verifies that a proxy is configured but not what its policy allows. Enable it only when the proxy enforces equivalent destination restrictions.</p></details>

<p v-pre>FastMCP 将代理URL明确传递到HTTP客户端，因此请求通过该代理端或失败。 <code>NO_PROXY</code> 不被这种模式所尊重：它会排除的宿主仍然通过代理，而不是没有块列表的直接。 如果服务器进程的环境中没有设置 <code>HTTPS_PROXY</code> 或 <code>ALL_PROXY</code> (单是 <code>HTTP_PROXY</code> ，就永远没有路线这些HTTPS-只抓取), FastMCP 拒绝抓取并加高 <code>SSRFError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP passes the proxy URL to the HTTP client explicitly, so the request goes through that proxy or fails. <code>NO_PROXY</code> is not honored in this mode: a host it would exclude still goes through the proxy instead of direct with no blocklist. If neither <code>HTTPS_PROXY</code> nor <code>ALL_PROXY</code> is set in the server process's environment (<code>HTTP_PROXY</code> alone never routes these HTTPS-only fetches), FastMCP refuses the fetch and raises <code>SSRFError</code>.</p></details>

## 高级

<table v-pre><tbody><tr><th>环境变量</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_HOME</code></td><td><code>Path</code></td><td>平台默认</td><td>FastMCP 数据目录。 默认为平台特定用户数据目录。</td></tr><tr><td><code>FASTMCP_ENV_FILE</code></td><td><code>str</code></td><td><code>.env</code></td><td><code>.env</code> 文件的路径，从中装入设置。 必须设置为环境变量(见上文)。</td></tr><tr><td><code>FASTMCP_TEST_MODE</code></td><td><code>bool</code></td><td><code>false</code></td><td>降低键衍生成本 FastMCP JWT签名密钥的用途，由低内涵密制成，因此测试套房运行速度更快。 生产时永远不要启用它。</td></tr></tbody></table>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
