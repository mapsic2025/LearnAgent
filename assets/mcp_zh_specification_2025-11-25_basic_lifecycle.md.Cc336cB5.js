import{_ as t,o as a,c as s,a2 as i}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"生命周期","description":"","frontmatter":{"title":"生命周期","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2025-11-25/basic/lifecycle.md","filePath":"mcp/zh/specification/2025-11-25/basic/lifecycle.md"}'),o={name:"mcp/zh/specification/2025-11-25/basic/lifecycle.md"};function r(n,e,l,c,p,u){return a(),s("div",null,[...e[0]||(e[0]=[i(`<h1 id="生命周期" tabindex="-1">生命周期 <a class="header-anchor" href="#生命周期" aria-label="Permalink to &quot;生命周期&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-11-25 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/basic/lifecycle.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Lifecycle</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议 ( MCP )定义了客户端-服务器连接的严格生命周期，以确保适当的能力谈判和国家管理。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) defines a rigorous lifecycle for client-server connections that ensures proper capability negotiation and state management.</p></details><ol><li>初始化：能力谈判和协议版本协议</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Initialization: Capability negotiation and protocol version agreement</p></details><ol start="2"><li>操作：正常协议通信</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Operation: Normal protocol communication</p></details><ol start="3"><li>关闭：连接的慷慨终止</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Shutdown: Graceful termination of the connection</p></details><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Client
    participant Server

    Note over Client,Server: Initialization Phase
    activate Client
    Client-&gt;&gt;+Server: initialize request
    Server--&gt;&gt;Client: initialize response
    Client--)Server: initialized notification

    Note over Client,Server: Operation Phase
    rect rgb(200, 220, 250)
        note over Client,Server: Normal protocol operations
    end

    Note over Client,Server: Shutdown
    Client--)-Server: Disconnect
    deactivate Server
    Note over Client,Server: Connection closed</code></pre><h2 id="生命周期阶段" tabindex="-1">生命周期阶段 <a class="header-anchor" href="#生命周期阶段" aria-label="Permalink to &quot;生命周期阶段&quot;">​</a></h2><h3 id="初始化" tabindex="-1">初始化 <a class="header-anchor" href="#初始化" aria-label="Permalink to &quot;初始化&quot;">​</a></h3><p>初始化阶段 必须 是客户端和服务器之间的第一个交互。 在这一阶段，客户端和服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>The initialization phase MUST be the first interaction between client and server. During this phase, the client and server:</p></details><ul><li>建立协议版本兼容性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Establish protocol version compatibility</p></details><ul><li>交流和谈判能力</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Exchange and negotiate capabilities</p></details><ul><li>分享执行细节</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Share implementation details</p></details><p>客户端 必须 通过发送 <code>initialize</code> 个请求启动这一阶段，请求内容包括：</p><details class="mcp-en"><summary>英文对照</summary><p>The client MUST initiate this phase by sending an \`initialize\` request containing:</p></details><ul><li>协议版本得到支持</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Protocol version supported</p></details><ul><li>客户能力</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Client capabilities</p></details><ul><li>客户执行信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Client implementation information</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;initialize&quot;,
  &quot;params&quot;: {
    &quot;protocolVersion&quot;: &quot;2025-11-25&quot;,
    &quot;capabilities&quot;: {
      &quot;roots&quot;: {
        &quot;listChanged&quot;: true
      },
      &quot;sampling&quot;: {},
      &quot;elicitation&quot;: {
        &quot;form&quot;: {},
        &quot;url&quot;: {}
      },
      &quot;tasks&quot;: {
        &quot;requests&quot;: {
          &quot;elicitation&quot;: {
            &quot;create&quot;: {}
          },
          &quot;sampling&quot;: {
            &quot;createMessage&quot;: {}
          }
        }
      }
    },
    &quot;clientInfo&quot;: {
      &quot;name&quot;: &quot;ExampleClient&quot;,
      &quot;title&quot;: &quot;Example Client Display Name&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;,
      &quot;description&quot;: &quot;An example MCP client application&quot;,
      &quot;icons&quot;: [
        {
          &quot;src&quot;: &quot;https://example.com/icon.png&quot;,
          &quot;mimeType&quot;: &quot;image/png&quot;,
          &quot;sizes&quot;: [&quot;48x48&quot;]
        }
      ],
      &quot;websiteUrl&quot;: &quot;https://example.com&quot;
    }
  }
}</code></pre><p>服务器 必须 以自身能力和信息响应：</p><details class="mcp-en"><summary>英文对照</summary><p>The server MUST respond with its own capabilities and information:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;protocolVersion&quot;: &quot;2025-11-25&quot;,
    &quot;capabilities&quot;: {
      &quot;logging&quot;: {},
      &quot;prompts&quot;: {
        &quot;listChanged&quot;: true
      },
      &quot;resources&quot;: {
        &quot;subscribe&quot;: true,
        &quot;listChanged&quot;: true
      },
      &quot;tools&quot;: {
        &quot;listChanged&quot;: true
      },
      &quot;tasks&quot;: {
        &quot;list&quot;: {},
        &quot;cancel&quot;: {},
        &quot;requests&quot;: {
          &quot;tools&quot;: {
            &quot;call&quot;: {}
          }
        }
      }
    },
    &quot;serverInfo&quot;: {
      &quot;name&quot;: &quot;ExampleServer&quot;,
      &quot;title&quot;: &quot;Example Server Display Name&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;,
      &quot;description&quot;: &quot;An example MCP server providing tools and resources&quot;,
      &quot;icons&quot;: [
        {
          &quot;src&quot;: &quot;https://example.com/server-icon.svg&quot;,
          &quot;mimeType&quot;: &quot;image/svg+xml&quot;,
          &quot;sizes&quot;: [&quot;any&quot;]
        }
      ],
      &quot;websiteUrl&quot;: &quot;https://example.com/server&quot;
    },
    &quot;instructions&quot;: &quot;Optional instructions for the client&quot;
  }
}</code></pre><p>成功初始化后，客户端 必须 发送 <code>initialized</code> 通知，表示准备开始正常运行：</p><details class="mcp-en"><summary>英文对照</summary><p>After successful initialization, the client MUST send an \`initialized\` notification to indicate it is ready to begin normal operations:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/initialized&quot;
}</code></pre><ul><li>客户端 不应 在服务器回复 <code>initialize</code> 请求之前发送除pings以外的请求。</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/utilities/ping.html">连通性检查（Ping）</a></p><details class="mcp-en"><summary>英文对照</summary><p>- The client SHOULD NOT send requests other than pings before the server has responded to the \`initialize\` request.</p></details><ul><li>服务器 不应 在收到 <code>initialized</code> 通知之前发送除pings和记录以外的请求。</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/utilities/ping.html">连通性检查（Ping）</a> · <a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/utilities/logging.html">日志</a></p><details class="mcp-en"><summary>英文对照</summary><p>- The server SHOULD NOT send requests other than pings and logging before receiving the \`initialized\` notification.</p></details><h4 id="版本谈判" tabindex="-1">版本谈判 <a class="header-anchor" href="#版本谈判" aria-label="Permalink to &quot;版本谈判&quot;">​</a></h4><p>在 <code>initialize</code> 请求中，客户端 必须 发送一个它支持的协议版本。 应该 是客户端支持的_latest_版本。</p><details class="mcp-en"><summary>英文对照</summary><p>In the \`initialize\` request, the client MUST send a protocol version it supports. This SHOULD be the _latest_ version supported by the client.</p></details><p>如果服务器支持请求的协议版本，则它 必须 以同一版本的响应。 否则，服务器 必须 会用它支持的另一个协议版本来响应。 此 应该 是服务器支持的_latest_ 版本。</p><details class="mcp-en"><summary>英文对照</summary><p>If the server supports the requested protocol version, it MUST respond with the same version. Otherwise, the server MUST respond with another protocol version it supports. This SHOULD be the _latest_ version supported by the server.</p></details><p>如果客户端不支持服务器响应中的版本，则断开 应该 .</p><details class="mcp-en"><summary>英文对照</summary><p>If the client does not support the version in the server&#39;s response, it SHOULD disconnect.</p></details><p><strong>说明</strong></p><p>如果使用HTTP，客户端 必须 在随后对 MCP 服务器的所有请求中都包含 <code>MCP-Protocol-Version: &lt;protocol-version&gt;</code> HTTP头。 详情见&quot;传输&quot;中的&quot;协议版头&quot;部分。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/transports.html">传输协议</a></p><details class="mcp-en"><summary>英文对照</summary><p>If using HTTP, the client MUST include the \`MCP-Protocol-Version: &lt;protocol-version&gt;\` HTTP header on all subsequent requests to the MCP server. For details, see the Protocol Version Header section in Transports.</p></details><h4 id="能力谈判" tabindex="-1">能力谈判 <a class="header-anchor" href="#能力谈判" aria-label="Permalink to &quot;能力谈判&quot;">​</a></h4><p>客户和服务器能力确定会期内将具备哪些任择议定书功能。</p><details class="mcp-en"><summary>英文对照</summary><p>Client and server capabilities establish which optional protocol features will be available during the session.</p></details><p>主要能力包括：</p><details class="mcp-en"><summary>英文对照</summary><p>Key capabilities include:</p></details><table tabindex="0"><thead><tr><th>类别<br><small>Category</small></th><th>能力<br><small>Capability</small></th><th>说明<br><small>Description</small></th></tr></thead><tbody><tr><td>客户端<br><small>Client</small></td><td><code>roots</code></td><td>提供文件系统根的能力<br><small>Ability to provide filesystem roots</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/client/roots.html">根目录（Roots）</a></td></tr><tr><td>客户端<br><small>Client</small></td><td><code>sampling</code></td><td>支持LLM采样请求<br><small>Support for LLM sampling requests</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/client/sampling.html">采样（Sampling）</a></td></tr><tr><td>客户端<br><small>Client</small></td><td><code>elicitation</code></td><td>支持服务器引出请求<br><small>Support for server elicitation requests</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/client/elicitation.html">向用户征询信息（Elicitation）</a></td></tr><tr><td>客户端<br><small>Client</small></td><td><code>tasks</code></td><td>支持任务响应客户请求<br><small>Support for task-augmented client requests</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/utilities/tasks.html">任务</a></td></tr><tr><td>客户端<br><small>Client</small></td><td><code>experimental</code></td><td>描述对非标准实验特征的支持<br><small>Describes support for non-standard experimental features</small></td></tr><tr><td>服务器<br><small>Server</small></td><td><code>prompts</code></td><td>提供快速模板<br><small>Offers prompt templates</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/prompts.html">提示模板（Prompts）</a></td></tr><tr><td>服务器<br><small>Server</small></td><td><code>resources</code></td><td>提供可读资源<br><small>Provides readable resources</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/resources.html">资源（Resources）</a></td></tr><tr><td>服务器<br><small>Server</small></td><td><code>tools</code></td><td>可供调用的工具<br><small>Exposes callable tools</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/tools.html">工具（Tools）</a></td></tr><tr><td>服务器<br><small>Server</small></td><td><code>logging</code></td><td>输入结构化日志消息<br><small>Emits structured log messages</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/utilities/logging.html">日志</a></td></tr><tr><td>服务器<br><small>Server</small></td><td><code>completions</code></td><td>支持参数自动补全<br><small>Supports argument autocompletion</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/utilities/completion.html">自动补全</a></td></tr><tr><td>服务器<br><small>Server</small></td><td><code>tasks</code></td><td>支持任务响应服务器请求<br><small>Support for task-augmented server requests</small><br><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/utilities/tasks.html">任务</a></td></tr><tr><td>服务器<br><small>Server</small></td><td><code>experimental</code></td><td>描述对非标准实验特征的支持<br><small>Describes support for non-standard experimental features</small></td></tr></tbody></table><p>能力对象可以描述子能力，如：</p><details class="mcp-en"><summary>英文对照</summary><p>Capability objects can describe sub-capabilities like:</p></details><ul><li><code>listChanged</code> :支持列表更改通知(用于提示、资源和工具)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`listChanged\`: Support for list change notifications (for prompts, resources, and tools)</p></details><ul><li><code>subscribe</code> :支持订阅单个项目修改(仅限资源)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`subscribe\`: Support for subscribing to individual items&#39; changes (resources only)</p></details><h3 id="运行" tabindex="-1">运行 <a class="header-anchor" href="#运行" aria-label="Permalink to &quot;运行&quot;">​</a></h3><p>在操作阶段，客户端和服务器根据谈判能力交换消息。</p><details class="mcp-en"><summary>英文对照</summary><p>During the operation phase, the client and server exchange messages according to the negotiated capabilities.</p></details><p>双方 必须 :</p><details class="mcp-en"><summary>英文对照</summary><p>Both parties MUST:</p></details><ul><li>尊重谈判商定的协议文本</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Respect the negotiated protocol version</p></details><p>-只使用经成功谈判的能力</p><details class="mcp-en"><summary>英文对照</summary><p>- Only use capabilities that were successfully negotiated</p></details><h3 id="关闭" tabindex="-1">关闭 <a class="header-anchor" href="#关闭" aria-label="Permalink to &quot;关闭&quot;">​</a></h3><p>在关闭阶段，一方(通常是客户端)清理地终止协议连接。 无需定义具体的关闭电文，相反，应当使用基本的传输机制来指示连接终止：</p><details class="mcp-en"><summary>英文对照</summary><p>During the shutdown phase, one side (usually the client) cleanly terminates the protocol connection. No specific shutdown messages are defined—instead, the underlying transport mechanism should be used to signal connection termination:</p></details><h4 id="stdio" tabindex="-1">stdio <a class="header-anchor" href="#stdio" aria-label="Permalink to &quot;stdio&quot;">​</a></h4><p>stdio 传输，客户 应该 启动关闭：</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/transports.html">传输协议</a></p><details class="mcp-en"><summary>英文对照</summary><p>For the stdio transport, the client SHOULD initiate shutdown by:</p></details><ol><li>首先，关闭对子进程(服务器)的输入流</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. First, closing the input stream to the child process (the server)</p></details><ol start="2"><li>等待服务器退出，或者如果服务器未在合理时间内退出，则发送 <code>SIGTERM</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Waiting for the server to exit, or sending \`SIGTERM\` if the server does not exit within a reasonable time</p></details><ol start="3"><li><code>SIGKILL</code> 如果服务器在 <code>SIGTERM</code> 之后的合理时间内没有退出，则发送 <code>SIGKILL</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Sending \`SIGKILL\` if the server does not exit within a reasonable time after \`SIGTERM\`</p></details><p>服务器也可以主动关闭通往客户端的输出流，然后退出。</p><details class="mcp-en"><summary>英文对照</summary><p>The server MAY initiate shutdown by closing its output stream to the client and exiting.</p></details><h4 id="http" tabindex="-1">HTTP <a class="header-anchor" href="#http" aria-label="Permalink to &quot;HTTP&quot;">​</a></h4><p>对于HTTP传输，通过关闭相关的HTTP连接来表示关闭。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/transports.html">传输协议</a></p><details class="mcp-en"><summary>英文对照</summary><p>For HTTP transports, shutdown is indicated by closing the associated HTTP connection(s).</p></details><h2 id="超时" tabindex="-1">超时 <a class="header-anchor" href="#超时" aria-label="Permalink to &quot;超时&quot;">​</a></h2><p>执行 应该 为所有发送的请求设定超时，以防止挂断连接和资源耗尽。 当请求在超时期内未收到成功或错误回复时，发送方 应该 为该请求发布注销通知，并停止等待回复。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/utilities/cancellation.html">取消请求</a></p><details class="mcp-en"><summary>英文对照</summary><p>Implementations SHOULD establish timeouts for all sent requests, to prevent hung connections and resource exhaustion. When the request has not received a success or error response within the timeout period, the sender SHOULD issue a cancellation notification for that request and stop waiting for a response.</p></details><p>SDKs和其他中间软件 应该 允许这些超时按请求配置。</p><details class="mcp-en"><summary>英文对照</summary><p>SDKs and other middleware SHOULD allow these timeouts to be configured on a per-request basis.</p></details><p>执行 可以 选择在收到与请求相应的进度通知时重置超时钟，因为这意味着工作实际上正在发生。 然而，执行 应该 总是执行一个最大超时，不管进度通知如何，以限制一个行为不当的客户端或服务器的影响。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/utilities/progress.html">进度通知</a></p><details class="mcp-en"><summary>英文对照</summary><p>Implementations MAY choose to reset the timeout clock when receiving a progress notification corresponding to the request, as this implies that work is actually happening. However, implementations SHOULD always enforce a maximum timeout, regardless of progress notifications, to limit the impact of a misbehaving client or server.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>执行 应该 准备处理这些错误案件：</p><details class="mcp-en"><summary>英文对照</summary><p>Implementations SHOULD be prepared to handle these error cases:</p></details><ul><li>协议版本不匹配</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Protocol version mismatch</p></details><ul><li>未能谈判所需能力</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Failure to negotiate required capabilities</p></details><ul><li>要求暂停</li></ul><p><a href="https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle#timeouts" target="_blank" rel="noreferrer">timeouts</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Request timeouts</p></details><p>示例初始化错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Example initialization error:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Unsupported protocol version&quot;,
    &quot;data&quot;: {
      &quot;supported&quot;: [&quot;2024-11-05&quot;],
      &quot;requested&quot;: &quot;1.0.0&quot;
    }
  }
}</code></pre><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,123)])])}const h=t(o,[["render",r]]);export{d as __pageData,h as default};
