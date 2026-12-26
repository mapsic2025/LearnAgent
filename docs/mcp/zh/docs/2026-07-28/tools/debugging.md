---
title: "调试指南"
outline: 2
prev: false
next: false
editLink: false
---

# 调试指南

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/debugging.mdx)

> Debugging
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

调试 模型上下文协议 ( MCP )集成综合指南

<details class="mcp-en"><summary>英文对照</summary><p>A comprehensive guide to debugging Model Context Protocol (MCP) integrations</p></details>

在开发 MCP 服务器或将其与应用程序整合时，有效的调试至关重要。 本指南涵盖了 MCP 生态系统中可用的调试工具和方法。

<details class="mcp-en"><summary>英文对照</summary><p>Effective debugging is essential when developing MCP servers or integrating them with applications. This guide covers the debugging tools and approaches available in the MCP ecosystem.</p></details>

## 调试工具概览

MCP 提供了不同级别调试的几种工具：

<details class="mcp-en"><summary>英文对照</summary><p>MCP provides several tools for debugging at different levels:</p></details>

1. MCP Inspector :交互，传输-不可知测试UI. 连接到 stdio 或 Streamable HTTP 服务器，调用工具，提示，和资源，并监视通知流。 这应该是你的第一个站。

[MCP Inspector 入门](/mcp/zh/docs/2026-07-28/tools/inspector) · [工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools) · [提示模板（Prompts）](/mcp/zh/specification/2026-07-28/server/prompts) · [资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>1. MCP Inspector: interactive, transport-agnostic testing UI. Connect to stdio or Streamable HTTP servers, invoke tools, prompts, and resources, and watch the notification stream. This should be your first stop.</p></details>

2. 服务器日志：结构化日志为stderr ( stdio transport)或通过 OpenTelemetry (所有transport). 协议的日志( `notifications/message` )作为协议版本的弃用 `2026-07-28` .

[OpenTelemetry](https://opentelemetry.io/) · [已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>2. Server logging: structured logs to stderr (stdio transport) or via OpenTelemetry (all transports). Logging over the protocol (&#96;notifications/message&#96;) is deprecated as of protocol version &#96;2026-07-28&#96;.</p></details>

3. 客户端开发者工具：大多数 MCP 客户端暴露日志和连接状态。 参见下面 Claude Desktop 中的调试，以例为例，或查阅客户端的文档。

[Debugging in Claude Desktop](https://modelcontextprotocol.io/docs/2026-07-28/tools/debugging#debugging-in-claude-desktop)

<details class="mcp-en"><summary>英文对照</summary><p>3. Client developer tools: most MCP clients expose logs and connection state. See Debugging in Claude Desktop below for one example, or consult your client's documentation.</p></details>

## 实施日志记录

### 服务器侧日志

当构建一个使用本地 stdio 传输的服务器时，所有登录到stderr(标准错误)的信息都会被宿主应用自动捕获。

[标准输入输出（stdio）](/mcp/zh/specification/2026-07-28/basic/transports/stdio)

<details class="mcp-en"><summary>英文对照</summary><p>When building a server that uses the local stdio transport, all messages logged to stderr (standard error) will be captured by the host application automatically.</p></details>

**警告**

本地 MCP 服务器不应登录消息以退出(标准退出)，因为这会干扰协议操作。

<details class="mcp-en"><summary>英文对照</summary><p>Local MCP servers should not log messages to stdout (standard out), as this will interfere with protocol operation.</p></details>

对于使用 Streamable HTTP 传输的服务器，stderr不被客户端捕获。 使用自己的服务器侧日志聚合或 OpenTelemetry 来进行日志，以及标准的HTTP工具化(curl，浏览器DevTools Network 面板)来检查请求和SSE流。

[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http) · [OpenTelemetry](https://opentelemetry.io/)

<details class="mcp-en"><summary>英文对照</summary><p>For servers using the Streamable HTTP transport, stderr is not captured by the client. Use your own server-side log aggregation or OpenTelemetry for logs, and standard HTTP tooling (curl, browser DevTools Network panel) to inspect requests and SSE streams.</p></details>

对所有的传输，记录服务器运行时正在做什么。 例如，要写到stderr:

[传输层概览](/mcp/zh/specification/2026-07-28/basic/transports/overview)

<details class="mcp-en"><summary>英文对照</summary><p>For all transports, record what the server is doing as it runs. For example, to write to stderr:</p></details>

*python Python*

<pre v-pre><code>import logging&#10;&#10;from mcp.server import MCPServer&#10;&#10;logger = logging.getLogger(__name__)&#10;&#10;mcp = MCPServer("reports")&#10;&#10;&#10;@mcp.tool()&#10;async def fetch_report(report_id: str) -&gt; str:&#10;    """Fetch a report by id."""&#10;    logger.info("Fetching report %s", report_id)&#10;    return f"Report {report_id} is ready."</code></pre>

*typescript TypeScript*

<pre v-pre><code>import { McpServer } from "@modelcontextprotocol/server";&#10;import { z } from "zod";&#10;&#10;const server = new McpServer({ name: "reports", version: "1.0.0" });&#10;&#10;server.registerTool(&#10;  "fetch_report",&#10;  {&#10;    description: "Fetch a report by id.",&#10;    inputSchema: z.object({ reportId: z.string() }),&#10;  },&#10;  async ({ reportId }) =&gt; {&#10;    console.error(`Fetching report ${reportId}`);&#10;    return {&#10;      content: [{ type: "text", text: `Report ${reportId} is ready.` }],&#10;    };&#10;  },&#10;);</code></pre>

要日志的重要事件：

<details class="mcp-en"><summary>英文对照</summary><p>Important events to log:</p></details>

- 启动步骤

<details class="mcp-en"><summary>英文对照</summary><p>- Startup steps</p></details>

- 资源获取

<details class="mcp-en"><summary>英文对照</summary><p>- Resource access</p></details>

- 工具执行

<details class="mcp-en"><summary>英文对照</summary><p>- Tool execution</p></details>

- 错误条件

<details class="mcp-en"><summary>英文对照</summary><p>- Error conditions</p></details>

- 业绩计量

<details class="mcp-en"><summary>英文对照</summary><p>- Performance metrics</p></details>

## 常见问题

以下示例使用 Claude Desktop 的 `claude_desktop_config.json` ;同样的原则适用于任何 stdio -基于 MCP 的客户端。

[连接本地 MCP 服务器](/mcp/zh/docs/2026-07-28/develop/connect-local-servers)

<details class="mcp-en"><summary>英文对照</summary><p>The examples below use Claude Desktop's &#96;claude_desktop_config.json&#96;; the same principles apply to any stdio-based MCP client.</p></details>

### 工作目录

当一个 MCP 客户端发射一个 stdio 服务器时：

<details class="mcp-en"><summary>英文对照</summary><p>When an MCP client launches a stdio server:</p></details>

-通过客户端配置启动的服务器的工作目录可能未定义(比如在macOS上 `/` )，因为客户端可以从任何地方启动

<details class="mcp-en"><summary>英文对照</summary><p>- The working directory for servers launched via the client's config may be undefined (like &#96;/&#96; on macOS) since the client could be started from anywhere</p></details>

- 总是在配置和 `.env` 文件中使用绝对路径以确保可靠的操作

<details class="mcp-en"><summary>英文对照</summary><p>- Always use absolute paths in your configuration and &#96;.env&#96; files to ensure reliable operation</p></details>

-对于直接通过命令行测试服务器，工作目录将位于您运行命令的地方

<details class="mcp-en"><summary>英文对照</summary><p>- For testing servers directly via command line, the working directory will be where you run the command</p></details>

例如 `claude_desktop_config.json` ，使用：

<details class="mcp-en"><summary>英文对照</summary><p>For example in &#96;claude_desktop_config.json&#96;, use:</p></details>

*json*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "filesystem": {&#10;      "command": "npx",&#10;      "args": [&#10;        "-y",&#10;        "@modelcontextprotocol/server-filesystem@2.4.1",&#10;        "/Users/username/data"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

而不是像 `./data` 这样的相对路径

<details class="mcp-en"><summary>英文对照</summary><p>Instead of relative paths like &#96;./data&#96;</p></details>

### 环境变量

MCP 运行于 stdio 的服务器仅自动继承有限子集的环境变量(精确的集依赖平台).

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers launched over stdio inherit only a limited subset of environment variables automatically (the exact set is platform-dependent).</p></details>

要覆盖默认变量或提供自己的变量，您可以在 `claude_desktop_config.json` 中指定一个 `env` 键：

<details class="mcp-en"><summary>英文对照</summary><p>To override the default variables or provide your own, you can specify an &#96;env&#96; key in &#96;claude_desktop_config.json&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "myserver": {&#10;      "command": "mcp-server-myapp",&#10;      "env": {&#10;        "MYAPP_API_KEY": "some_key"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

### 服务器启动

常见的启动问题：

<details class="mcp-en"><summary>英文对照</summary><p>Common startup problems:</p></details>

1. 路径问题

<details class="mcp-en"><summary>英文对照</summary><p>1. Path Issues</p></details>

- 服务器可执行路径不正确

<details class="mcp-en"><summary>英文对照</summary><p>- Incorrect server executable path</p></details>

- 缺少所需文件

<details class="mcp-en"><summary>英文对照</summary><p>- Missing required files</p></details>

- 许可问题

<details class="mcp-en"><summary>英文对照</summary><p>- Permission problems</p></details>

- 尝试使用绝对路径 `command`

<details class="mcp-en"><summary>英文对照</summary><p>- Try using an absolute path for &#96;command&#96;</p></details>

2. 配置错误

<details class="mcp-en"><summary>英文对照</summary><p>2. Configuration Errors</p></details>

- 无效的 JSON 语法

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid JSON syntax</p></details>

- 缺少所需栏目

<details class="mcp-en"><summary>英文对照</summary><p>- Missing required fields</p></details>

- 类型不匹配

<details class="mcp-en"><summary>英文对照</summary><p>- Type mismatches</p></details>

3. 环境问题

<details class="mcp-en"><summary>英文对照</summary><p>3. Environment Problems</p></details>

- 缺少环境变量

<details class="mcp-en"><summary>英文对照</summary><p>- Missing environment variables</p></details>

- 变量值不正确

<details class="mcp-en"><summary>英文对照</summary><p>- Incorrect variable values</p></details>

- 许可限制

<details class="mcp-en"><summary>英文对照</summary><p>- Permission restrictions</p></details>

### 连接问题

当服务器无法连接时：

<details class="mcp-en"><summary>英文对照</summary><p>When servers fail to connect:</p></details>

1. 检查客户端日志

<details class="mcp-en"><summary>英文对照</summary><p>1. Check client logs</p></details>

2. 正在验证服务器进程

<details class="mcp-en"><summary>英文对照</summary><p>2. Verify server process is running</p></details>

3. 与 Inspector 单独测试

[MCP Inspector 入门](/mcp/zh/docs/2026-07-28/tools/inspector)

<details class="mcp-en"><summary>英文对照</summary><p>3. Test standalone with Inspector</p></details>

4. 验证协议兼容性：调用 `server/discover` 以查看服务器支持的哪个协议版本。 a `UnsupportedProtocolVersionError` ( `-32022` ) 列出服务器在其 `data` 字段中支持的版本

[协议版本与演进](/mcp/zh/docs/2026-07-28/learn/versioning) · [服务发现](/mcp/zh/specification/2026-07-28/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>4. Verify protocol compatibility: call &#96;server/discover&#96; to see which protocol versions the server supports. An &#96;UnsupportedProtocolVersionError&#96; (&#96;-32022&#96;) lists the server's supported versions in its &#96;data&#96; field</p></details>

5. 请检查每个请求 `_meta` 字段：每个请求必须携带 `io.modelcontextprotocol/protocolVersion` 和 `io.modelcontextprotocol/clientCapabilities` ，客户端还应包括 `io.modelcontextprotocol/clientInfo` . 缺少任何要求字段的请求都会被错误拒绝 `-32602` (无效参数)，同样的代码会因许多其他错误的输入而返回。 如果服务器需要能力，则请求的 `clientCapabilities` 没有声明，如引申，它返回一个 `MissingRequiredClientCapabilityError` ( `-32021` )，命名缺失的能力。 检查请求的 `_meta` 和 `server/discover` 核查双方的答复，都宣布你期望什么

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview) · [向用户征询信息（Elicitation）](/mcp/zh/specification/2026-07-28/client/elicitation) · [服务发现](/mcp/zh/specification/2026-07-28/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>5. Check the per-request &#96;_meta&#96; fields: every request must carry &#96;io.modelcontextprotocol/protocolVersion&#96; and &#96;io.modelcontextprotocol/clientCapabilities&#96;, and clients should also include &#96;io.modelcontextprotocol/clientInfo&#96;. A request missing either required field is rejected with error &#96;-32602&#96; (Invalid params), the same code returned for many other malformed inputs. If the server needs a capability the request's &#96;clientCapabilities&#96; did not declare, such as elicitation, it returns a &#96;MissingRequiredClientCapabilityError&#96; (&#96;-32021&#96;) naming the missing capabilities. Inspect the request's &#96;_meta&#96; and the &#96;server/discover&#96; response to verify both sides declared what you expect</p></details>

## 调试在 Claude Desktop

Claude Desktop 是众多客户之一 MCP . 它可以在macOS,Windows，和Linux上找到。

<details class="mcp-en"><summary>英文对照</summary><p>Claude Desktop is one of many MCP clients. It is available on macOS, Windows, and Linux.</p></details>

### 正在检查服务器状态

点击聊天输入中的加号图标，然后在连接器或插件下找到您的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Click the plus icon in the chat input, then find your server under Connectors or Plugins.</p></details>

### 查看日志

日志文件写入：

<details class="mcp-en"><summary>英文对照</summary><p>Log files are written to:</p></details>

- macOS: `~/Library/Logs/Claude` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>- macOS: &#96;~/Library/Logs/Claude&#96;</p></details>

- 视窗： `%APPDATA%\Claude\logs`

<details class="mcp-en"><summary>英文对照</summary><p>- Windows: &#96;%APPDATA%\Claude\logs&#96;</p></details>

- Linux: `~/.config/Claude/logs` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>- Linux: &#96;~/.config/Claude/logs&#96;</p></details>

*bash macOS*

<pre v-pre><code>tail -n 20 -F ~/Library/Logs/Claude/mcp*.log</code></pre>

*bash Linux*

<pre v-pre><code>tail -n 20 -F ~/.config/Claude/logs/mcp*.log</code></pre>

*powershell Windows*

<pre v-pre><code>type "$env:AppData\Claude\logs\mcp*.log"</code></pre>

日志抓取：

<details class="mcp-en"><summary>英文对照</summary><p>The logs capture:</p></details>

- 服务器连接事件

<details class="mcp-en"><summary>英文对照</summary><p>- Server connection events</p></details>

- 配置问题

<details class="mcp-en"><summary>英文对照</summary><p>- Configuration issues</p></details>

- 运行时间错误

<details class="mcp-en"><summary>英文对照</summary><p>- Runtime errors</p></details>

- 信息交换

<details class="mcp-en"><summary>英文对照</summary><p>- Message exchanges</p></details>

### 使用 Chrome DevTools 软件

Access Chrome的开发者工具内部 Claude Desktop 调查客户端错误：

<details class="mcp-en"><summary>英文对照</summary><p>Access Chrome's developer tools inside Claude Desktop to investigate client-side errors:</p></details>

1. 创建一个 `developer_settings.json` 文件，其 `allowDevTools` 设置为 true:

<details class="mcp-en"><summary>英文对照</summary><p>1. Create a &#96;developer_settings.json&#96; file with &#96;allowDevTools&#96; set to true:</p></details>

*bash macOS*

<pre v-pre><code>echo '{"allowDevTools": true}' &gt; ~/Library/Application\ Support/Claude/developer_settings.json</code></pre>

*powershell Windows*

<pre v-pre><code>'{"allowDevTools": true}' | Set-Content "$env:AppData\Claude\developer_settings.json"</code></pre>

2. 打开 DevTools: `Command-Option-I` (macOS) 或 `Ctrl+Alt+I` (Windows)

<details class="mcp-en"><summary>英文对照</summary><p>2. Open DevTools: &#96;Command-Option-I&#96; (macOS) or &#96;Ctrl+Alt+I&#96; (Windows)</p></details>

注：你会看到两个DevTools窗口：

<details class="mcp-en"><summary>英文对照</summary><p>Note: You'll see two DevTools windows:</p></details>

-主要内容窗口

<details class="mcp-en"><summary>英文对照</summary><p>- Main content window</p></details>

- 应用标题栏窗口

<details class="mcp-en"><summary>英文对照</summary><p>- App title bar window</p></details>

使用控制台面板检查客户端错误。

<details class="mcp-en"><summary>英文对照</summary><p>Use the Console panel to inspect client-side errors.</p></details>

使用网络面板检查：

<details class="mcp-en"><summary>英文对照</summary><p>Use the Network panel to inspect:</p></details>

- 消息载荷

<details class="mcp-en"><summary>英文对照</summary><p>- Message payloads</p></details>

- 连接时间

<details class="mcp-en"><summary>英文对照</summary><p>- Connection timing</p></details>

## 调试工作流程

### 发展周期

1. 初步发展

<details class="mcp-en"><summary>英文对照</summary><p>1. Initial Development</p></details>

- 使用 Inspector 进行基本测试

[MCP Inspector 入门](/mcp/zh/docs/2026-07-28/tools/inspector)

<details class="mcp-en"><summary>英文对照</summary><p>- Use Inspector for basic testing</p></details>

- 实施核心功能

<details class="mcp-en"><summary>英文对照</summary><p>- Implement core functionality</p></details>

- 增加日志记录点

<details class="mcp-en"><summary>英文对照</summary><p>- Add logging points</p></details>

2. 集成测试

<details class="mcp-en"><summary>英文对照</summary><p>2. Integration Testing</p></details>

- 测试目标 MCP 客户端

<details class="mcp-en"><summary>英文对照</summary><p>- Test in your target MCP client</p></details>

- 监测日志

<details class="mcp-en"><summary>英文对照</summary><p>- Monitor logs</p></details>

- 检查处理错误

<details class="mcp-en"><summary>英文对照</summary><p>- Check error handling</p></details>

### 测试变化

为有效测试变化：

<details class="mcp-en"><summary>英文对照</summary><p>To test changes efficiently:</p></details>

- 配置更改：重新启动客户端 MCP

<details class="mcp-en"><summary>英文对照</summary><p>- Configuration changes: Restart the MCP client</p></details>

- 服务器代码更改：重新启动客户端(对于 Claude Desktop ，完全退出并重新打开; 关闭窗口还不够)

<details class="mcp-en"><summary>英文对照</summary><p>- Server code changes: Restart the client (for Claude Desktop, fully quit and reopen; closing the window is not enough)</p></details>

- 快速迭代：在开发过程中使用 Inspector

[MCP Inspector 入门](/mcp/zh/docs/2026-07-28/tools/inspector)

<details class="mcp-en"><summary>英文对照</summary><p>- Quick iteration: Use Inspector during development</p></details>

## 最佳实践

### 日志记录战略

1. 结构化日志

<details class="mcp-en"><summary>英文对照</summary><p>1. Structured Logging</p></details>

- 使用一致的格式

<details class="mcp-en"><summary>英文对照</summary><p>- Use consistent formats</p></details>

- 包括背景

<details class="mcp-en"><summary>英文对照</summary><p>- Include context</p></details>

- 添加时间戳

<details class="mcp-en"><summary>英文对照</summary><p>- Add timestamps</p></details>

- 跟踪请求ID

<details class="mcp-en"><summary>英文对照</summary><p>- Track request IDs</p></details>

2. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>2. Error Handling</p></details>

- 日志堆栈跟踪

<details class="mcp-en"><summary>英文对照</summary><p>- Log stack traces</p></details>

- 包含错误上下文

<details class="mcp-en"><summary>英文对照</summary><p>- Include error context</p></details>

- 音轨错误模式

<details class="mcp-en"><summary>英文对照</summary><p>- Track error patterns</p></details>

- 监测恢复情况

<details class="mcp-en"><summary>英文对照</summary><p>- Monitor recovery</p></details>

3. 业绩跟踪

<details class="mcp-en"><summary>英文对照</summary><p>3. Performance Tracking</p></details>

- 日志操作时间

<details class="mcp-en"><summary>英文对照</summary><p>- Log operation timing</p></details>

- 监测资源使用情况

<details class="mcp-en"><summary>英文对照</summary><p>- Monitor resource usage</p></details>

- 音轨消息大小

<details class="mcp-en"><summary>英文对照</summary><p>- Track message sizes</p></details>

- 计量延迟

<details class="mcp-en"><summary>英文对照</summary><p>- Measure latency</p></details>

### 安全注意事项

调试时：

<details class="mcp-en"><summary>英文对照</summary><p>When debugging:</p></details>

1. 敏感数据

<details class="mcp-en"><summary>英文对照</summary><p>1. Sensitive Data</p></details>

- 将日志作卫生处理

<details class="mcp-en"><summary>英文对照</summary><p>- Sanitize logs</p></details>

- 保护全权证书

<details class="mcp-en"><summary>英文对照</summary><p>- Protect credentials</p></details>

- 面具个人信息

<details class="mcp-en"><summary>英文对照</summary><p>- Mask personal information</p></details>

2. 访问控制

<details class="mcp-en"><summary>英文对照</summary><p>2. Access Control</p></details>

- 验证权限

<details class="mcp-en"><summary>英文对照</summary><p>- Verify permissions</p></details>

- 检查认证

<details class="mcp-en"><summary>英文对照</summary><p>- Check authentication</p></details>

- 监测进入模式

<details class="mcp-en"><summary>英文对照</summary><p>- Monitor access patterns</p></details>

关于 MCP 攻击载体和缓解的全部处理，见安全最佳做法。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>For a full treatment of MCP attack vectors and mitigations, see Security Best Practices.</p></details>

## 获得帮助

遇到问题时：

<details class="mcp-en"><summary>英文对照</summary><p>When encountering issues:</p></details>

1. 第一步

<details class="mcp-en"><summary>英文对照</summary><p>1. First Steps</p></details>

- 检查服务器日志

<details class="mcp-en"><summary>英文对照</summary><p>- Check server logs</p></details>

- 测试与 Inspector

[MCP Inspector 入门](/mcp/zh/docs/2026-07-28/tools/inspector)

<details class="mcp-en"><summary>英文对照</summary><p>- Test with Inspector</p></details>

-审查配置

<details class="mcp-en"><summary>英文对照</summary><p>- Review configuration</p></details>

- 核查环境

<details class="mcp-en"><summary>英文对照</summary><p>- Verify environment</p></details>

2. 支持频道

<details class="mcp-en"><summary>英文对照</summary><p>2. Support Channels</p></details>

- GitHub 问题

[GitHub issues](https://github.com/modelcontextprotocol/modelcontextprotocol/issues)

<details class="mcp-en"><summary>英文对照</summary><p>- GitHub issues</p></details>

- GitHub 讨论

[GitHub discussions](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>- GitHub discussions</p></details>

3. 提供信息

<details class="mcp-en"><summary>英文对照</summary><p>3. Providing Information</p></details>

- 日志节选

<details class="mcp-en"><summary>英文对照</summary><p>- Log excerpts</p></details>

- 配置文件

<details class="mcp-en"><summary>英文对照</summary><p>- Configuration files</p></details>

- 复制步骤

<details class="mcp-en"><summary>英文对照</summary><p>- Steps to reproduce</p></details>

- 环境细节

<details class="mcp-en"><summary>英文对照</summary><p>- Environment details</p></details>

## 下一步

#### MCP Inspector

[MCP Inspector 入门](/mcp/zh/docs/2026-07-28/tools/inspector)

学会使用 MCP Inspector

<details class="mcp-en"><summary>英文对照</summary><p>Learn to use the MCP Inspector</p></details>

#### 构建一个 MCP 服务器

[构建 MCP 服务器](/mcp/zh/docs/2026-07-28/develop/build-server)

从零开始走过一个服务器的构建

<details class="mcp-en"><summary>英文对照</summary><p>Walk through building a server from scratch</p></details>

#### 连接本地服务器

[连接本地 MCP 服务器](/mcp/zh/docs/2026-07-28/develop/connect-local-servers)

完整 claude\_desktop\_config.json 引用和排除故障

<details class="mcp-en"><summary>英文对照</summary><p>Full claude_desktop_config.json reference and troubleshooting</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
