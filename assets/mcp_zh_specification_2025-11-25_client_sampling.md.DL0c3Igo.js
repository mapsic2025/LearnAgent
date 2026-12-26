import{_ as e,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const c=JSON.parse('{"title":"采样（Sampling）","description":"","frontmatter":{"title":"采样（Sampling）","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2025-11-25/client/sampling.md","filePath":"mcp/zh/specification/2025-11-25/client/sampling.md"}'),n={name:"mcp/zh/specification/2025-11-25/client/sampling.md"};function u(l,t,i,r,p,q){return o(),s("div",null,[...t[0]||(t[0]=[a(`<h1 id="采样-sampling" tabindex="-1">采样（Sampling） <a class="header-anchor" href="#采样-sampling" aria-label="Permalink to &quot;采样（Sampling）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-11-25 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/client/sampling.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Sampling</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议 ( MCP )为服务器提供了一个标准的方法，通过客户端从语言模型中请求LLM采样(&quot;完成&quot;或&quot;生成&quot;). 这种流使客户端能够保持对模型访问，选择和权限的控制，同时使服务器能够利用AI能力——不需要服务器API密钥。 服务器可以请求文本，音频，或基于图像的交互，并可以选择将来自 MCP 服务器的上下文包含在它们的提示中。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to request LLM sampling (&quot;completions&quot; or &quot;generations&quot;) from language models via clients. This flow allows clients to maintain control over model access, selection, and permissions while enabling servers to leverage AI capabilities—with no server API keys necessary. Servers can request text, audio, or image-based interactions and optionally include context from MCP servers in their prompts.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>MCP 中的抽样可以让服务器执行代理行为，通过让LLM调用发生_nested_在其它 MCP 服务器特性内。</p><details class="mcp-en"><summary>英文对照</summary><p>Sampling in MCP allows servers to implement agentic behaviors, by enabling LLM calls to occur _nested_ inside other MCP server features.</p></details><p>执行可以自由地通过任何适合其需要的接口模式来暴露采样——协议本身没有规定任何具体的用户互动模式。</p><details class="mcp-en"><summary>英文对照</summary><p>Implementations are free to expose sampling through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><p><strong>警告</strong></p><p>对于信任和安全性， 应该 总是有一个人环绕着能够拒绝采样请求。</p><details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, there SHOULD always be a human in the loop with the ability to deny sampling requests.</p></details><p>应用程序应该做到以下几点。</p><details class="mcp-en"><summary>英文对照</summary><p>Applications SHOULD:</p></details><ul><li>提供UI，使审查抽样请求变得容易和直观</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes it easy and intuitive to review sampling requests</p></details><ul><li>允许用户在发送前查看和编辑提示</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Allow users to view and edit prompts before sending</p></details><ul><li>提交已生成的答复供交付前审查</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Present generated responses for review before delivery</p></details><h2 id="抽样中的工具" tabindex="-1">抽样中的工具 <a class="header-anchor" href="#抽样中的工具" aria-label="Permalink to &quot;抽样中的工具&quot;">​</a></h2><p>服务器可以通过在它们的采样请求中提供 <code>tools</code> 阵列和可选 <code>toolChoice</code> 配置，要求客户端的LLM在采样过程中使用工具。 这使得服务器能够执行代理行为，LLM可以调用工具，接收结果，并继续对话——所有这一切都在一个单一的抽样请求流中。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers can request that the client&#39;s LLM use tools during sampling by providing a \`tools\` array and optional \`toolChoice\` configuration in their sampling requests. This enables servers to implement agentic behaviors where the LLM can call tools, receive results, and continue the conversation - all within a single sampling request flow.</p></details><p>客户端 必须 通过 <code>sampling.tools</code> 接收工具化的采样请求的能力声明支持工具使用。 服务器 不得 向尚未通过 <code>sampling.tools</code> 能力声明支持工具使用的客户端发送工具化的采样请求。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients MUST declare support for tool use via the \`sampling.tools\` capability to receive tool-enabled sampling requests. Servers MUST NOT send tool-enabled sampling requests to Clients that have not declared support for tool use via the \`sampling.tools\` capability.</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>支持采样的客户 必须 声明初始化期间的 <code>sampling</code> 能力：</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/lifecycle.html">生命周期</a></p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support sampling MUST declare the \`sampling\` capability during initialization:</p></details><p>基本采样：</p><details class="mcp-en"><summary>英文对照</summary><p>Basic sampling:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;sampling&quot;: {}
  }
}</code></pre><p>使用工具支持：</p><details class="mcp-en"><summary>英文对照</summary><p>With tool use support:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;sampling&quot;: {
      &quot;tools&quot;: {}
    }
  }
}</code></pre><p>包含上下文支持(软弃用):</p><details class="mcp-en"><summary>英文对照</summary><p>With context inclusion support (soft-deprecated):</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;sampling&quot;: {
      &quot;context&quot;: {}
    }
  }
}</code></pre><p><strong>说明</strong></p><p><code>includeContext</code> 参数值 <code>&quot;thisServer&quot;</code> 和 <code>&quot;allServers&quot;</code> 均是软弃用的。 服务器 应该 避免使用这些值(例如，由于默认为 <code>&quot;none&quot;</code> ，可以只省略 <code>includeContext</code> ), 不应 使用这些值，除非客户端声明 <code>sampling.context</code> 能力。 这些值可能在未来的光谱释放中被删除。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`includeContext\` parameter values \`&quot;thisServer&quot;\` and \`&quot;allServers&quot;\` are soft-deprecated. Servers SHOULD avoid using these values (e.g. can just omit \`includeContext\` since it defaults to \`&quot;none&quot;\`), and SHOULD NOT use them unless the client declares \`sampling.context\` capability. These values may be removed in future spec releases.</p></details><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="创建消息" tabindex="-1">创建消息 <a class="header-anchor" href="#创建消息" aria-label="Permalink to &quot;创建消息&quot;">​</a></h3><p>要请求语言模型生成，服务器发送一个 <code>sampling/createMessage</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>To request a language model generation, servers send a \`sampling/createMessage\` request:</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;sampling/createMessage&quot;,
  &quot;params&quot;: {
    &quot;messages&quot;: [
      {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: {
          &quot;type&quot;: &quot;text&quot;,
          &quot;text&quot;: &quot;What is the capital of France?&quot;
        }
      }
    ],
    &quot;modelPreferences&quot;: {
      &quot;hints&quot;: [
        {
          &quot;name&quot;: &quot;claude-3-sonnet&quot;
        }
      ],
      &quot;intelligencePriority&quot;: 0.8,
      &quot;speedPriority&quot;: 0.5
    },
    &quot;systemPrompt&quot;: &quot;You are a helpful assistant.&quot;,
    &quot;maxTokens&quot;: 100
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;role&quot;: &quot;assistant&quot;,
    &quot;content&quot;: {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;The capital of France is Paris.&quot;
    },
    &quot;model&quot;: &quot;claude-3-sonnet-20240307&quot;,
    &quot;stopReason&quot;: &quot;endTurn&quot;
  }
}</code></pre><h3 id="使用工具采样" tabindex="-1">使用工具采样 <a class="header-anchor" href="#使用工具采样" aria-label="Permalink to &quot;使用工具采样&quot;">​</a></h3><p>以下图表说明用工具采样的完整流程，包括多回合工具循环：</p><details class="mcp-en"><summary>英文对照</summary><p>The following diagram illustrates the complete flow of sampling with tools, including the multi-turn tool loop:</p></details><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Server
    participant Client
    participant User
    participant LLM

    Note over Server,Client: Initial request with tools
    Server-&gt;&gt;Client: sampling/createMessage&lt;br/&gt;(messages + tools)

    Note over Client,User: Human-in-the-loop review
    Client-&gt;&gt;User: Present request for approval
    User--&gt;&gt;Client: Approve/modify

    Client-&gt;&gt;LLM: Forward request with tools
    LLM--&gt;&gt;Client: Response with tool_use&lt;br/&gt;(stopReason: &quot;toolUse&quot;)

    Client-&gt;&gt;User: Present tool calls for review
    User--&gt;&gt;Client: Approve tool calls
    Client--&gt;&gt;Server: Return tool_use response

    Note over Server: Execute tool(s)
    Server-&gt;&gt;Server: Run get_weather(&quot;Paris&quot;)&lt;br/&gt;Run get_weather(&quot;London&quot;)

    Note over Server,Client: Continue with tool results
    Server-&gt;&gt;Client: sampling/createMessage&lt;br/&gt;(history + tool_results + tools)

    Client-&gt;&gt;User: Present continuation
    User--&gt;&gt;Client: Approve

    Client-&gt;&gt;LLM: Forward with tool results
    LLM--&gt;&gt;Client: Final text response&lt;br/&gt;(stopReason: &quot;endTurn&quot;)

    Client-&gt;&gt;User: Present response
    User--&gt;&gt;Client: Approve
    Client--&gt;&gt;Server: Return final response

    Note over Server: Server processes result&lt;br/&gt;(may continue conversation...)</code></pre><p>要请求具有工具使用能力的LLM生成，服务器在请求中包括 <code>tools</code> 和可选的 <code>toolChoice</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>To request LLM generation with tool use capabilities, servers include \`tools\` and optionally \`toolChoice\` in the request:</p></details><p>请求 (Server -&gt; 客户端):</p><details class="mcp-en"><summary>英文对照</summary><p>Request (Server -&gt; Client):</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;sampling/createMessage&quot;,
  &quot;params&quot;: {
    &quot;messages&quot;: [
      {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: {
          &quot;type&quot;: &quot;text&quot;,
          &quot;text&quot;: &quot;What&#39;s the weather like in Paris and London?&quot;
        }
      }
    ],
    &quot;tools&quot;: [
      {
        &quot;name&quot;: &quot;get_weather&quot;,
        &quot;description&quot;: &quot;Get current weather for a city&quot;,
        &quot;inputSchema&quot;: {
          &quot;type&quot;: &quot;object&quot;,
          &quot;properties&quot;: {
            &quot;city&quot;: {
              &quot;type&quot;: &quot;string&quot;,
              &quot;description&quot;: &quot;City name&quot;
            }
          },
          &quot;required&quot;: [&quot;city&quot;]
        }
      }
    ],
    &quot;toolChoice&quot;: {
      &quot;mode&quot;: &quot;auto&quot;
    },
    &quot;maxTokens&quot;: 1000
  }
}</code></pre><p>响应( 客户端 -&gt; 服务器 ):</p><details class="mcp-en"><summary>英文对照</summary><p>Response (Client -&gt; Server):</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;role&quot;: &quot;assistant&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;tool_use&quot;,
        &quot;id&quot;: &quot;call_abc123&quot;,
        &quot;name&quot;: &quot;get_weather&quot;,
        &quot;input&quot;: {
          &quot;city&quot;: &quot;Paris&quot;
        }
      },
      {
        &quot;type&quot;: &quot;tool_use&quot;,
        &quot;id&quot;: &quot;call_def456&quot;,
        &quot;name&quot;: &quot;get_weather&quot;,
        &quot;input&quot;: {
          &quot;city&quot;: &quot;London&quot;
        }
      }
    ],
    &quot;model&quot;: &quot;claude-3-sonnet-20240307&quot;,
    &quot;stopReason&quot;: &quot;toolUse&quot;
  }
}</code></pre><h3 id="多回合工具循环" tabindex="-1">多回合工具循环 <a class="header-anchor" href="#多回合工具循环" aria-label="Permalink to &quot;多回合工具循环&quot;">​</a></h3><p>接收工具使用 LLM 请求后，服务器通常会：</p><details class="mcp-en"><summary>英文对照</summary><p>After receiving tool use requests from the LLM, the server typically:</p></details><ol><li>执行请求的工具用途。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Executes the requested tool uses.</p></details><ol start="2"><li>发送新的采样请求，并附上工具结果</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Sends a new sampling request with the tool results appended</p></details><ol start="3"><li>接收 LLM 的响应( 可能包含新工具用途)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Receives the LLM&#39;s response (which might contain new tool uses)</p></details><ol start="4"><li>重复次数按需要多少(服务器可能限制重复次数的上限，例如通过 <code>toolChoice: {mode: &quot;none&quot;}</code> 最后一次重复以强制最终结果)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Repeats as many times as needed (server might cap the maximum number of iterations, and e.g. pass \`toolChoice: {mode: &quot;none&quot;}\` on the last iteration to force a final result)</p></details><p>工具结果的后续请求( Server -&gt; 客户端):</p><details class="mcp-en"><summary>英文对照</summary><p>Follow-up request (Server -&gt; Client) with tool results:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;sampling/createMessage&quot;,
  &quot;params&quot;: {
    &quot;messages&quot;: [
      {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: {
          &quot;type&quot;: &quot;text&quot;,
          &quot;text&quot;: &quot;What&#39;s the weather like in Paris and London?&quot;
        }
      },
      {
        &quot;role&quot;: &quot;assistant&quot;,
        &quot;content&quot;: [
          {
            &quot;type&quot;: &quot;tool_use&quot;,
            &quot;id&quot;: &quot;call_abc123&quot;,
            &quot;name&quot;: &quot;get_weather&quot;,
            &quot;input&quot;: { &quot;city&quot;: &quot;Paris&quot; }
          },
          {
            &quot;type&quot;: &quot;tool_use&quot;,
            &quot;id&quot;: &quot;call_def456&quot;,
            &quot;name&quot;: &quot;get_weather&quot;,
            &quot;input&quot;: { &quot;city&quot;: &quot;London&quot; }
          }
        ]
      },
      {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: [
          {
            &quot;type&quot;: &quot;tool_result&quot;,
            &quot;toolUseId&quot;: &quot;call_abc123&quot;,
            &quot;content&quot;: [
              {
                &quot;type&quot;: &quot;text&quot;,
                &quot;text&quot;: &quot;Weather in Paris: 18°C, partly cloudy&quot;
              }
            ]
          },
          {
            &quot;type&quot;: &quot;tool_result&quot;,
            &quot;toolUseId&quot;: &quot;call_def456&quot;,
            &quot;content&quot;: [
              {
                &quot;type&quot;: &quot;text&quot;,
                &quot;text&quot;: &quot;Weather in London: 15°C, rainy&quot;
              }
            ]
          }
        ]
      }
    ],
    &quot;tools&quot;: [
      {
        &quot;name&quot;: &quot;get_weather&quot;,
        &quot;description&quot;: &quot;Get current weather for a city&quot;,
        &quot;inputSchema&quot;: {
          &quot;type&quot;: &quot;object&quot;,
          &quot;properties&quot;: {
            &quot;city&quot;: { &quot;type&quot;: &quot;string&quot; }
          },
          &quot;required&quot;: [&quot;city&quot;]
        }
      }
    ],
    &quot;maxTokens&quot;: 1000
  }
}</code></pre><p>最后反应( 客户端 -&gt; 服务器):</p><details class="mcp-en"><summary>英文对照</summary><p>Final response (Client -&gt; Server):</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;role&quot;: &quot;assistant&quot;,
    &quot;content&quot;: {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;Based on the current weather data:\\n\\n- **Paris**: 18°C and partly cloudy - quite pleasant!\\n- **London**: 15°C and rainy - you&#39;ll want an umbrella.\\n\\nParis has slightly warmer and drier conditions today.&quot;
    },
    &quot;model&quot;: &quot;claude-3-sonnet-20240307&quot;,
    &quot;stopReason&quot;: &quot;endTurn&quot;
  }
}</code></pre><h2 id="消息内容限制" tabindex="-1">消息内容限制 <a class="header-anchor" href="#消息内容限制" aria-label="Permalink to &quot;消息内容限制&quot;">​</a></h2><h3 id="工具结果消息" tabindex="-1">工具结果消息 <a class="header-anchor" href="#工具结果消息" aria-label="Permalink to &quot;工具结果消息&quot;">​</a></h3><p>当用户消息包含工具结果(类型：&quot;tool_results&quot;)时，它 必须 包含只有工具结果。 混合工具的结果与同一消息中的其他内容类型(文本，图像，音频)是不允许的。</p><details class="mcp-en"><summary>英文对照</summary><p>When a user message contains tool results (type: &quot;tool_result&quot;), it MUST contain ONLY tool results. Mixing tool results with other content types (text, image, audio) in the same message is not allowed.</p></details><p>这种约束确保了与使用专用角色来获取工具结果的提供者API的兼容性(例如OpenAI的&quot;工具&quot;角色，双子座的&quot;功能&quot;角色).</p><details class="mcp-en"><summary>英文对照</summary><p>This constraint ensures compatibility with provider APIs that use dedicated roles for tool results (e.g., OpenAI&#39;s &quot;tool&quot; role, Gemini&#39;s &quot;function&quot; role).</p></details><p>有效 - 单一工具结果：</p><details class="mcp-en"><summary>英文对照</summary><p>Valid - single tool result:</p></details><p><em>json</em></p><pre><code>{
  &quot;role&quot;: &quot;user&quot;,
  &quot;content&quot;: {
    &quot;type&quot;: &quot;tool_result&quot;,
    &quot;toolUseId&quot;: &quot;call_123&quot;,
    &quot;content&quot;: [{ &quot;type&quot;: &quot;text&quot;, &quot;text&quot;: &quot;Result data&quot; }]
  }
}</code></pre><p>有效 - 多个工具结果：</p><details class="mcp-en"><summary>英文对照</summary><p>Valid - multiple tool results:</p></details><p><em>json</em></p><pre><code>{
  &quot;role&quot;: &quot;user&quot;,
  &quot;content&quot;: [
    {
      &quot;type&quot;: &quot;tool_result&quot;,
      &quot;toolUseId&quot;: &quot;call_123&quot;,
      &quot;content&quot;: [{ &quot;type&quot;: &quot;text&quot;, &quot;text&quot;: &quot;Result 1&quot; }]
    },
    {
      &quot;type&quot;: &quot;tool_result&quot;,
      &quot;toolUseId&quot;: &quot;call_456&quot;,
      &quot;content&quot;: [{ &quot;type&quot;: &quot;text&quot;, &quot;text&quot;: &quot;Result 2&quot; }]
    }
  ]
}</code></pre><p>无效 - 混合内容：</p><details class="mcp-en"><summary>英文对照</summary><p>Invalid - mixed content:</p></details><p><em>json</em></p><pre><code>{
  &quot;role&quot;: &quot;user&quot;,
  &quot;content&quot;: [
    {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;Here are the results:&quot;
    },
    {
      &quot;type&quot;: &quot;tool_result&quot;,
      &quot;toolUseId&quot;: &quot;call_123&quot;,
      &quot;content&quot;: [{ &quot;type&quot;: &quot;text&quot;, &quot;text&quot;: &quot;Result data&quot; }]
    }
  ]
}</code></pre><h3 id="工具使用和结果平衡" tabindex="-1">工具使用和结果平衡 <a class="header-anchor" href="#工具使用和结果平衡" aria-label="Permalink to &quot;工具使用和结果平衡&quot;">​</a></h3><p>在使用抽样中的工具时，每个包含 <code>ToolUseContent</code> 块 必须 的助理消息后，都会有一个完全由 <code>ToolResultContent</code> 块组成的用户消息，每个工具的使用(例如有 <code>id: $id</code> )，并配以相应的工具结果(有 <code>toolUseId: $id</code> )，然后是其他消息。</p><details class="mcp-en"><summary>英文对照</summary><p>When using tool use in sampling, every assistant message containing \`ToolUseContent\` blocks MUST be followed by a user message that consists entirely of \`ToolResultContent\` blocks, with each tool use (e.g. with \`id: $id\`) matched by a corresponding tool result (with \`toolUseId: $id\`), before any other message.</p></details><p>这一要求确保：</p><details class="mcp-en"><summary>英文对照</summary><p>This requirement ensures:</p></details><ul><li>工具的使用总是在对话继续之前得到解决</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool uses are always resolved before the conversation continues</p></details><ul><li>提供方API可以同时处理多种工具的使用并同时获取结果</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provider APIs can concurrently process multiple tool uses and fetch their results in parallel</p></details><ul><li>谈话保持了一致的请求-答复模式</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The conversation maintains a consistent request-response pattern</p></details><p>示例有效序列：</p><details class="mcp-en"><summary>英文对照</summary><p>Example valid sequence:</p></details><ol><li>用户信息：巴黎和伦敦的天气如何?.</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. User message: &quot;What&#39;s the weather like in Paris and London?&quot;</p></details><ol start="2"><li>助理电文： <code>ToolUseContent</code> ( <code>id: &quot;call_abc123&quot;, name: &quot;get_weather&quot;, input: {city: &quot;Paris&quot;}</code> ) + <code>ToolUseContent</code> ( <code>id: &quot;call_def456&quot;, name: &quot;get_weather&quot;, input: {city: &quot;London&quot;}</code> ).</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Assistant message: \`ToolUseContent\` (\`id: &quot;call_abc123&quot;, name: &quot;get_weather&quot;, input: {city: &quot;Paris&quot;}\`) + \`ToolUseContent\` (\`id: &quot;call_def456&quot;, name: &quot;get_weather&quot;, input: {city: &quot;London&quot;}\`)</p></details><ol start="3"><li>用户信息： <code>ToolResultContent</code> ( <code>toolUseId: &quot;call_abc123&quot;, content: &quot;18°C, partly cloudy&quot;</code> ) + <code>ToolResultContent</code> ( <code>toolUseId: &quot;call_def456&quot;, content: &quot;15°C, rainy&quot;</code> ).</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. User message: \`ToolResultContent\` (\`toolUseId: &quot;call_abc123&quot;, content: &quot;18°C, partly cloudy&quot;\`) + \`ToolResultContent\` (\`toolUseId: &quot;call_def456&quot;, content: &quot;15°C, rainy&quot;\`)</p></details><ol start="4"><li>助理信息：文本回复比较两城市的天气</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Assistant message: Text response comparing the weather in both cities</p></details><p>无效的序列 - 缺少工具结果：</p><details class="mcp-en"><summary>英文对照</summary><p>Invalid sequence - missing tool result:</p></details><ol><li>用户信息：巴黎和伦敦的天气如何?.</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. User message: &quot;What&#39;s the weather like in Paris and London?&quot;</p></details><ol start="2"><li>助理电文： <code>ToolUseContent</code> ( <code>id: &quot;call_abc123&quot;, name: &quot;get_weather&quot;, input: {city: &quot;Paris&quot;}</code> ) + <code>ToolUseContent</code> ( <code>id: &quot;call_def456&quot;, name: &quot;get_weather&quot;, input: {city: &quot;London&quot;}</code> ).</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Assistant message: \`ToolUseContent\` (\`id: &quot;call_abc123&quot;, name: &quot;get_weather&quot;, input: {city: &quot;Paris&quot;}\`) + \`ToolUseContent\` (\`id: &quot;call_def456&quot;, name: &quot;get_weather&quot;, input: {city: &quot;London&quot;}\`)</p></details><ol start="3"><li>用户信息： <code>ToolResultContent</code> ( <code>toolUseId: &quot;call_abc123&quot;, content: &quot;18°C, partly cloudy&quot;</code> ) QQ 失传结果调用_def456</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. User message: \`ToolResultContent\` (\`toolUseId: &quot;call_abc123&quot;, content: &quot;18°C, partly cloudy&quot;\`) ← Missing result for call_def456</p></details><ol start="4"><li>助理消息：文本响应(无效 - 并非所有工具用途都解决)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Assistant message: Text response (invalid - not all tool uses were resolved)</p></details><h2 id="跨api兼容性" tabindex="-1">跨API兼容性 <a class="header-anchor" href="#跨api兼容性" aria-label="Permalink to &quot;跨API兼容性&quot;">​</a></h2><p>采样规范的设计跨越多个LLM提供者API(Claude,OpenAI，双子座等). 兼容性的关键设计决定：</p><details class="mcp-en"><summary>英文对照</summary><p>The sampling specification is designed to work across multiple LLM provider APIs (Claude, OpenAI, Gemini, etc.). Key design decisions for compatibility:</p></details><h3 id="消息角色" tabindex="-1">消息角色 <a class="header-anchor" href="#消息角色" aria-label="Permalink to &quot;消息角色&quot;">​</a></h3><p>MCP 使用两个角色：&quot;用户&quot;和&quot;助手&quot;.</p><details class="mcp-en"><summary>英文对照</summary><p>MCP uses two roles: &quot;user&quot; and &quot;assistant&quot;.</p></details><p>工具使用请求在CreatMessageResult中以&quot;助手&quot;的角色发送。 工具结果以&quot;用户&quot;角色在消息中发回。 带有工具结果的信息不能包含其他种类的内容。</p><details class="mcp-en"><summary>英文对照</summary><p>Tool use requests are sent in CreateMessageResult with the &quot;assistant&quot; role. Tool results are sent back in messages with the &quot;user&quot; role. Messages with tool results cannot contain other kinds of content.</p></details><h3 id="工具选择模式" tabindex="-1">工具选择模式 <a class="header-anchor" href="#工具选择模式" aria-label="Permalink to &quot;工具选择模式&quot;">​</a></h3><p><code>CreateMessageRequest.params.toolChoice</code> 控制模型的工具使用能力：</p><details class="mcp-en"><summary>英文对照</summary><p>\`CreateMessageRequest.params.toolChoice\` controls the tool use ability of the model:</p></details><ul><li><code>{mode: &quot;auto&quot;}</code> :模型决定是否使用工具(默认)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`{mode: &quot;auto&quot;}\`: Model decides whether to use tools (default)</p></details><ul><li><code>{mode: &quot;required&quot;}</code> :模型 必须 在完成前至少使用一个工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`{mode: &quot;required&quot;}\`: Model MUST use at least one tool before completing</p></details><ul><li><code>{mode: &quot;none&quot;}</code> :型号 不得 使用任何工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`{mode: &quot;none&quot;}\`: Model MUST NOT use any tools</p></details><h3 id="并行工具使用" tabindex="-1">并行工具使用 <a class="header-anchor" href="#并行工具使用" aria-label="Permalink to &quot;并行工具使用&quot;">​</a></h3><p>MCP 允许模型同时使用多个工具请求(返回一个 <code>ToolUseContent</code> 的数组). 所有主要提供者API都支持这一点：</p><details class="mcp-en"><summary>英文对照</summary><p>MCP allows models to make multiple tool use requests in parallel (returning an array of \`ToolUseContent\`). All major provider APIs support this:</p></details><ul><li>Claude: 支持本地使用并行工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Claude: Supports parallel tool use natively</p></details><ul><li>OpenAI: 支持并行工具调用(可用 <code>parallel_tool_calls: false</code> 禁用)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- OpenAI: Supports parallel tool calls (can be disabled with \`parallel_tool_calls: false\`)</p></details><ul><li>双子座：支持本地调用并行函数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Gemini: Supports parallel function calls natively</p></details><p>支持功能化并行工具使用的执行包式提供者 可以 将它暴露为扩展，但不属于核心 MCP 规范的一部分。</p><details class="mcp-en"><summary>英文对照</summary><p>Implementations wrapping providers that support disabling parallel tool use MAY expose this as an extension, but it is not part of the core MCP specification.</p></details><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Server
    participant Client
    participant User
    participant LLM

    Note over Server,Client: Server initiates sampling
    Server-&gt;&gt;Client: sampling/createMessage

    Note over Client,User: Human-in-the-loop review
    Client-&gt;&gt;User: Present request for approval
    User--&gt;&gt;Client: Review and approve/modify

    Note over Client,LLM: Model interaction
    Client-&gt;&gt;LLM: Forward approved request
    LLM--&gt;&gt;Client: Return generation

    Note over Client,User: Response review
    Client-&gt;&gt;User: Present response for approval
    User--&gt;&gt;Client: Review and approve/modify

    Note over Server,Client: Complete request
    Client--&gt;&gt;Server: Return approved response</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="消息" tabindex="-1">消息 <a class="header-anchor" href="#消息" aria-label="Permalink to &quot;消息&quot;">​</a></h3><p>采样信息可以包含：</p><details class="mcp-en"><summary>英文对照</summary><p>Sampling messages can contain:</p></details><h4 id="文本内容" tabindex="-1">文本内容 <a class="header-anchor" href="#文本内容" aria-label="Permalink to &quot;文本内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;text&quot;,
  &quot;text&quot;: &quot;The message content&quot;
}</code></pre><h4 id="图像内容" tabindex="-1">图像内容 <a class="header-anchor" href="#图像内容" aria-label="Permalink to &quot;图像内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;image&quot;,
  &quot;data&quot;: &quot;base64-encoded-image-data&quot;,
  &quot;mimeType&quot;: &quot;image/jpeg&quot;
}</code></pre><h4 id="音频内容" tabindex="-1">音频内容 <a class="header-anchor" href="#音频内容" aria-label="Permalink to &quot;音频内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;audio&quot;,
  &quot;data&quot;: &quot;base64-encoded-audio-data&quot;,
  &quot;mimeType&quot;: &quot;audio/wav&quot;
}</code></pre><h3 id="模式首选项" tabindex="-1">模式首选项 <a class="header-anchor" href="#模式首选项" aria-label="Permalink to &quot;模式首选项&quot;">​</a></h3><p>MCP 中的模型选择需要小心抽象，因为服务器和客户端可能使用不同的AI供应商，并有不同的模型提供。 服务器不能简单地按名称请求特定模型，因为客户端可能无法访问该确切模型，或者可能更喜欢使用不同的提供者的等效模型。</p><details class="mcp-en"><summary>英文对照</summary><p>Model selection in MCP requires careful abstraction since servers and clients may use different AI providers with distinct model offerings. A server cannot simply request a specific model by name since the client may not have access to that exact model or may prefer to use a different provider&#39;s equivalent model.</p></details><p>为了解决这个问题， MCP 实施一个将抽象能力优先级与可选模式提示相结合的偏好系统：</p><details class="mcp-en"><summary>英文对照</summary><p>To solve this, MCP implements a preference system that combines abstract capability priorities with optional model hints:</p></details><h4 id="能力优先事项" tabindex="-1">能力优先事项 <a class="header-anchor" href="#能力优先事项" aria-label="Permalink to &quot;能力优先事项&quot;">​</a></h4><p>服务器通过三个正常化的优先值(0-1)表达需求：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers express their needs through three normalized priority values (0-1):</p></details><ul><li><code>costPriority</code> :将成本降到最低有多重要? 更高的价值更倾向于更便宜的模型。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`costPriority\`: How important is minimizing costs? Higher values prefer cheaper models.</p></details><ul><li><code>speedPriority</code> :低潜度有多重要? 更高的值更喜欢更快的模型。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`speedPriority\`: How important is low latency? Higher values prefer faster models.</p></details><ul><li><code>intelligencePriority</code> :先进能力有多重要? 更高的价值更倾向于更有能力的模型。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`intelligencePriority\`: How important are advanced capabilities? Higher values prefer more capable models.</p></details><h4 id="模型提示" tabindex="-1">模型提示 <a class="header-anchor" href="#模型提示" aria-label="Permalink to &quot;模型提示&quot;">​</a></h4><p>优先级帮助根据特性选择模型， <code>hints</code> 允许服务器建议特定的模型或模型家族：</p><details class="mcp-en"><summary>英文对照</summary><p>While priorities help select models based on characteristics, \`hints\` allow servers to suggest specific models or model families:</p></details><ul><li>提示被视作可灵活匹配模型名称的子串</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Hints are treated as substrings that can match model names flexibly</p></details><ul><li>多个提示按偏好顺序评估</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Multiple hints are evaluated in order of preference</p></details><ul><li>客户端 可以 地图提示不同供应商的等效模型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Clients MAY map hints to equivalent models from different providers</p></details><ul><li>提示是咨询——客户最后选择模型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Hints are advisory—clients make final model selection</p></details><p>例如：</p><details class="mcp-en"><summary>英文对照</summary><p>For example:</p></details><p><em>json</em></p><pre><code>{
  &quot;hints&quot;: [
    { &quot;name&quot;: &quot;claude-3-sonnet&quot; }, // Prefer Sonnet-class models
    { &quot;name&quot;: &quot;claude&quot; } // Fall back to any Claude model
  ],
  &quot;costPriority&quot;: 0.3, // Cost is less important
  &quot;speedPriority&quot;: 0.8, // Speed is very important
  &quot;intelligencePriority&quot;: 0.5 // Moderate capability needs
}</code></pre><p>客户端处理这些偏好，从它现有的选项中选择一个合适的模型。 例如，如果客户端没有Claude模型的接入权限，而是有双子座，它可能基于类似的能力将音素提示映射到 <code>gemini-1.5-pro</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The client processes these preferences to select an appropriate model from its available options. For instance, if the client doesn&#39;t have access to Claude models but has Gemini, it might map the sonnet hint to \`gemini-1.5-pro\` based on similar capabilities.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>客户 应该 常见故障的返回错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD return errors for common failure cases:</p></details><ul><li>用户拒绝了采样请求： <code>-1</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- User rejected sampling request: \`-1\`</p></details><ul><li>请求中缺少工具结果： <code>-32602</code> (无效参数)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool result missing in request: \`-32602\` (Invalid params)</p></details><ul><li>工具结果与其他内容混合： <code>-32602</code> (无效参数)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool results mixed with other content: \`-32602\` (Invalid params)</p></details><p>示例错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Example errors:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;error&quot;: {
    &quot;code&quot;: -1,
    &quot;message&quot;: &quot;User rejected sampling request&quot;
  }
}</code></pre><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Tool result missing in request&quot;
  }
}</code></pre><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><ol><li>客户 应该 实施用户批准控制</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Clients SHOULD implement user approval controls</p></details><ol start="2"><li>应该 双方验证消息内容</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Both parties SHOULD validate message content</p></details><ol start="3"><li>客户 应该 尊重模式首选项提示</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Clients SHOULD respect model preference hints</p></details><ol start="4"><li>客户 应该 执行限制费率</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Clients SHOULD implement rate limiting</p></details><ol start="5"><li>必须 双方妥善处理敏感数据</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Both parties MUST handle sensitive data appropriately</p></details><p>在采样中使用工具时，应适用其他安全考虑：</p><details class="mcp-en"><summary>英文对照</summary><p>When tools are used in sampling, additional security considerations apply:</p></details><ol start="6"><li>服务器 必须 确保当对一个 <code>stopReason: &quot;toolUse&quot;</code> 作出答复时，每个 <code>ToolUseContent</code> 项都用一个 <code>ToolResultContent</code> 项和匹配 <code>toolUseId</code> 进行响应，并且用户消息只包含工具结果(没有其他内容类型).</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Servers MUST ensure that when replying to a \`stopReason: &quot;toolUse&quot;\`, each \`ToolUseContent\` item is responded to with a \`ToolResultContent\` item with a matching \`toolUseId\`, and that the user message contains only tool results (no other content types)</p></details><ol start="7"><li>双方 应该 实施工具循环的重复限制</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. Both parties SHOULD implement iteration limits for tool loops</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,249)])])}const d=e(n,[["render",u]]);export{c as __pageData,d as default};
