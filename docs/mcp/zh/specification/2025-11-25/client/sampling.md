---
title: "采样（Sampling）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 采样（Sampling）

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/client/sampling.mdx)

> Sampling
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )为服务器提供了一个标准的方法，通过客户端从语言模型中请求LLM采样("完成"或"生成"). 这种流使客户端能够保持对模型访问，选择和权限的控制，同时使服务器能够利用AI能力——不需要服务器API密钥。 服务器可以请求文本，音频，或基于图像的交互，并可以选择将来自 MCP 服务器的上下文包含在它们的提示中。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to request LLM sampling ("completions" or "generations") from language models via clients. This flow allows clients to maintain control over model access, selection, and permissions while enabling servers to leverage AI capabilities—with no server API keys necessary. Servers can request text, audio, or image-based interactions and optionally include context from MCP servers in their prompts.</p></details>

## 用户交互模式

MCP 中的抽样可以让服务器执行代理行为，通过让LLM调用发生\_nested\_在其它 MCP 服务器特性内。

<details class="mcp-en"><summary>英文对照</summary><p>Sampling in MCP allows servers to implement agentic behaviors, by enabling LLM calls to occur _nested_ inside other MCP server features.</p></details>

执行可以自由地通过任何适合其需要的接口模式来暴露采样——协议本身没有规定任何具体的用户互动模式。

<details class="mcp-en"><summary>英文对照</summary><p>Implementations are free to expose sampling through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

**警告**

对于信任和安全性， 应该 总是有一个人环绕着能够拒绝采样请求。

<details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, there SHOULD always be a human in the loop with the ability to deny sampling requests.</p></details>

应用程序应该做到以下几点。

<details class="mcp-en"><summary>英文对照</summary><p>Applications SHOULD:</p></details>

- 提供UI，使审查抽样请求变得容易和直观

<details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes it easy and intuitive to review sampling requests</p></details>

- 允许用户在发送前查看和编辑提示

<details class="mcp-en"><summary>英文对照</summary><p>- Allow users to view and edit prompts before sending</p></details>

- 提交已生成的答复供交付前审查

<details class="mcp-en"><summary>英文对照</summary><p>- Present generated responses for review before delivery</p></details>

## 抽样中的工具

服务器可以通过在它们的采样请求中提供 `tools` 阵列和可选 `toolChoice` 配置，要求客户端的LLM在采样过程中使用工具。 这使得服务器能够执行代理行为，LLM可以调用工具，接收结果，并继续对话——所有这一切都在一个单一的抽样请求流中。

<details class="mcp-en"><summary>英文对照</summary><p>Servers can request that the client's LLM use tools during sampling by providing a &#96;tools&#96; array and optional &#96;toolChoice&#96; configuration in their sampling requests. This enables servers to implement agentic behaviors where the LLM can call tools, receive results, and continue the conversation - all within a single sampling request flow.</p></details>

客户端 必须 通过 `sampling.tools` 接收工具化的采样请求的能力声明支持工具使用。 服务器 不得 向尚未通过 `sampling.tools` 能力声明支持工具使用的客户端发送工具化的采样请求。

<details class="mcp-en"><summary>英文对照</summary><p>Clients MUST declare support for tool use via the &#96;sampling.tools&#96; capability to receive tool-enabled sampling requests. Servers MUST NOT send tool-enabled sampling requests to Clients that have not declared support for tool use via the &#96;sampling.tools&#96; capability.</p></details>

## 能力

支持采样的客户 必须 声明初始化期间的 `sampling` 能力：

[生命周期](/mcp/zh/specification/2025-11-25/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support sampling MUST declare the &#96;sampling&#96; capability during initialization:</p></details>

基本采样：

<details class="mcp-en"><summary>英文对照</summary><p>Basic sampling:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "sampling": {}&#10;  }&#10;}</code></pre>

使用工具支持：

<details class="mcp-en"><summary>英文对照</summary><p>With tool use support:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "sampling": {&#10;      "tools": {}&#10;    }&#10;  }&#10;}</code></pre>

包含上下文支持(软弃用):

<details class="mcp-en"><summary>英文对照</summary><p>With context inclusion support (soft-deprecated):</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "sampling": {&#10;      "context": {}&#10;    }&#10;  }&#10;}</code></pre>

**说明**

`includeContext` 参数值 `"thisServer"` 和 `"allServers"` 均是软弃用的。 服务器 应该 避免使用这些值(例如，由于默认为 `"none"` ，可以只省略 `includeContext` ), 不应 使用这些值，除非客户端声明 `sampling.context` 能力。 这些值可能在未来的光谱释放中被删除。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;includeContext&#96; parameter values &#96;"thisServer"&#96; and &#96;"allServers"&#96; are soft-deprecated. Servers SHOULD avoid using these values (e.g. can just omit &#96;includeContext&#96; since it defaults to &#96;"none"&#96;), and SHOULD NOT use them unless the client declares &#96;sampling.context&#96; capability. These values may be removed in future spec releases.</p></details>

## 协议消息

### 创建消息

要请求语言模型生成，服务器发送一个 `sampling/createMessage` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>To request a language model generation, servers send a &#96;sampling/createMessage&#96; request:</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "sampling/createMessage",&#10;  "params": {&#10;    "messages": [&#10;      {&#10;        "role": "user",&#10;        "content": {&#10;          "type": "text",&#10;          "text": "What is the capital of France?"&#10;        }&#10;      }&#10;    ],&#10;    "modelPreferences": {&#10;      "hints": [&#10;        {&#10;          "name": "claude-3-sonnet"&#10;        }&#10;      ],&#10;      "intelligencePriority": 0.8,&#10;      "speedPriority": 0.5&#10;    },&#10;    "systemPrompt": "You are a helpful assistant.",&#10;    "maxTokens": 100&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "role": "assistant",&#10;    "content": {&#10;      "type": "text",&#10;      "text": "The capital of France is Paris."&#10;    },&#10;    "model": "claude-3-sonnet-20240307",&#10;    "stopReason": "endTurn"&#10;  }&#10;}</code></pre>

### 使用工具采样

以下图表说明用工具采样的完整流程，包括多回合工具循环：

<details class="mcp-en"><summary>英文对照</summary><p>The following diagram illustrates the complete flow of sampling with tools, including the multi-turn tool loop:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Server&#10;    participant Client&#10;    participant User&#10;    participant LLM&#10;&#10;    Note over Server,Client: Initial request with tools&#10;    Server-&gt;&gt;Client: sampling/createMessage&lt;br/&gt;(messages + tools)&#10;&#10;    Note over Client,User: Human-in-the-loop review&#10;    Client-&gt;&gt;User: Present request for approval&#10;    User--&gt;&gt;Client: Approve/modify&#10;&#10;    Client-&gt;&gt;LLM: Forward request with tools&#10;    LLM--&gt;&gt;Client: Response with tool_use&lt;br/&gt;(stopReason: "toolUse")&#10;&#10;    Client-&gt;&gt;User: Present tool calls for review&#10;    User--&gt;&gt;Client: Approve tool calls&#10;    Client--&gt;&gt;Server: Return tool_use response&#10;&#10;    Note over Server: Execute tool(s)&#10;    Server-&gt;&gt;Server: Run get_weather("Paris")&lt;br/&gt;Run get_weather("London")&#10;&#10;    Note over Server,Client: Continue with tool results&#10;    Server-&gt;&gt;Client: sampling/createMessage&lt;br/&gt;(history + tool_results + tools)&#10;&#10;    Client-&gt;&gt;User: Present continuation&#10;    User--&gt;&gt;Client: Approve&#10;&#10;    Client-&gt;&gt;LLM: Forward with tool results&#10;    LLM--&gt;&gt;Client: Final text response&lt;br/&gt;(stopReason: "endTurn")&#10;&#10;    Client-&gt;&gt;User: Present response&#10;    User--&gt;&gt;Client: Approve&#10;    Client--&gt;&gt;Server: Return final response&#10;&#10;    Note over Server: Server processes result&lt;br/&gt;(may continue conversation...)</code></pre>

要请求具有工具使用能力的LLM生成，服务器在请求中包括 `tools` 和可选的 `toolChoice` :

<details class="mcp-en"><summary>英文对照</summary><p>To request LLM generation with tool use capabilities, servers include &#96;tools&#96; and optionally &#96;toolChoice&#96; in the request:</p></details>

请求 (Server -&gt; 客户端):

<details class="mcp-en"><summary>英文对照</summary><p>Request (Server -&gt; Client):</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "sampling/createMessage",&#10;  "params": {&#10;    "messages": [&#10;      {&#10;        "role": "user",&#10;        "content": {&#10;          "type": "text",&#10;          "text": "What's the weather like in Paris and London?"&#10;        }&#10;      }&#10;    ],&#10;    "tools": [&#10;      {&#10;        "name": "get_weather",&#10;        "description": "Get current weather for a city",&#10;        "inputSchema": {&#10;          "type": "object",&#10;          "properties": {&#10;            "city": {&#10;              "type": "string",&#10;              "description": "City name"&#10;            }&#10;          },&#10;          "required": ["city"]&#10;        }&#10;      }&#10;    ],&#10;    "toolChoice": {&#10;      "mode": "auto"&#10;    },&#10;    "maxTokens": 1000&#10;  }&#10;}</code></pre>

响应( 客户端 -&gt; 服务器 ):

<details class="mcp-en"><summary>英文对照</summary><p>Response (Client -&gt; Server):</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "role": "assistant",&#10;    "content": [&#10;      {&#10;        "type": "tool_use",&#10;        "id": "call_abc123",&#10;        "name": "get_weather",&#10;        "input": {&#10;          "city": "Paris"&#10;        }&#10;      },&#10;      {&#10;        "type": "tool_use",&#10;        "id": "call_def456",&#10;        "name": "get_weather",&#10;        "input": {&#10;          "city": "London"&#10;        }&#10;      }&#10;    ],&#10;    "model": "claude-3-sonnet-20240307",&#10;    "stopReason": "toolUse"&#10;  }&#10;}</code></pre>

### 多回合工具循环

接收工具使用 LLM 请求后，服务器通常会：

<details class="mcp-en"><summary>英文对照</summary><p>After receiving tool use requests from the LLM, the server typically:</p></details>

1. 执行请求的工具用途。

<details class="mcp-en"><summary>英文对照</summary><p>1. Executes the requested tool uses.</p></details>

2. 发送新的采样请求，并附上工具结果

<details class="mcp-en"><summary>英文对照</summary><p>2. Sends a new sampling request with the tool results appended</p></details>

3. 接收 LLM 的响应( 可能包含新工具用途)

<details class="mcp-en"><summary>英文对照</summary><p>3. Receives the LLM's response (which might contain new tool uses)</p></details>

4. 重复次数按需要多少(服务器可能限制重复次数的上限，例如通过 `toolChoice: {mode: "none"}` 最后一次重复以强制最终结果)

<details class="mcp-en"><summary>英文对照</summary><p>4. Repeats as many times as needed (server might cap the maximum number of iterations, and e.g. pass &#96;toolChoice: &#123;mode: "none"&#125;&#96; on the last iteration to force a final result)</p></details>

工具结果的后续请求( Server -&gt; 客户端):

<details class="mcp-en"><summary>英文对照</summary><p>Follow-up request (Server -&gt; Client) with tool results:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "sampling/createMessage",&#10;  "params": {&#10;    "messages": [&#10;      {&#10;        "role": "user",&#10;        "content": {&#10;          "type": "text",&#10;          "text": "What's the weather like in Paris and London?"&#10;        }&#10;      },&#10;      {&#10;        "role": "assistant",&#10;        "content": [&#10;          {&#10;            "type": "tool_use",&#10;            "id": "call_abc123",&#10;            "name": "get_weather",&#10;            "input": { "city": "Paris" }&#10;          },&#10;          {&#10;            "type": "tool_use",&#10;            "id": "call_def456",&#10;            "name": "get_weather",&#10;            "input": { "city": "London" }&#10;          }&#10;        ]&#10;      },&#10;      {&#10;        "role": "user",&#10;        "content": [&#10;          {&#10;            "type": "tool_result",&#10;            "toolUseId": "call_abc123",&#10;            "content": [&#10;              {&#10;                "type": "text",&#10;                "text": "Weather in Paris: 18°C, partly cloudy"&#10;              }&#10;            ]&#10;          },&#10;          {&#10;            "type": "tool_result",&#10;            "toolUseId": "call_def456",&#10;            "content": [&#10;              {&#10;                "type": "text",&#10;                "text": "Weather in London: 15°C, rainy"&#10;              }&#10;            ]&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "tools": [&#10;      {&#10;        "name": "get_weather",&#10;        "description": "Get current weather for a city",&#10;        "inputSchema": {&#10;          "type": "object",&#10;          "properties": {&#10;            "city": { "type": "string" }&#10;          },&#10;          "required": ["city"]&#10;        }&#10;      }&#10;    ],&#10;    "maxTokens": 1000&#10;  }&#10;}</code></pre>

最后反应( 客户端 -&gt; 服务器):

<details class="mcp-en"><summary>英文对照</summary><p>Final response (Client -&gt; Server):</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "role": "assistant",&#10;    "content": {&#10;      "type": "text",&#10;      "text": "Based on the current weather data:\n\n- **Paris**: 18°C and partly cloudy - quite pleasant!\n- **London**: 15°C and rainy - you'll want an umbrella.\n\nParis has slightly warmer and drier conditions today."&#10;    },&#10;    "model": "claude-3-sonnet-20240307",&#10;    "stopReason": "endTurn"&#10;  }&#10;}</code></pre>

## 消息内容限制

### 工具结果消息

当用户消息包含工具结果(类型："tool\_results")时，它 必须 包含只有工具结果。 混合工具的结果与同一消息中的其他内容类型(文本，图像，音频)是不允许的。

<details class="mcp-en"><summary>英文对照</summary><p>When a user message contains tool results (type: "tool_result"), it MUST contain ONLY tool results. Mixing tool results with other content types (text, image, audio) in the same message is not allowed.</p></details>

这种约束确保了与使用专用角色来获取工具结果的提供者API的兼容性(例如OpenAI的"工具"角色，双子座的"功能"角色).

<details class="mcp-en"><summary>英文对照</summary><p>This constraint ensures compatibility with provider APIs that use dedicated roles for tool results (e.g., OpenAI's "tool" role, Gemini's "function" role).</p></details>

有效 - 单一工具结果：

<details class="mcp-en"><summary>英文对照</summary><p>Valid - single tool result:</p></details>

*json*

<pre v-pre><code>{&#10;  "role": "user",&#10;  "content": {&#10;    "type": "tool_result",&#10;    "toolUseId": "call_123",&#10;    "content": [{ "type": "text", "text": "Result data" }]&#10;  }&#10;}</code></pre>

有效 - 多个工具结果：

<details class="mcp-en"><summary>英文对照</summary><p>Valid - multiple tool results:</p></details>

*json*

<pre v-pre><code>{&#10;  "role": "user",&#10;  "content": [&#10;    {&#10;      "type": "tool_result",&#10;      "toolUseId": "call_123",&#10;      "content": [{ "type": "text", "text": "Result 1" }]&#10;    },&#10;    {&#10;      "type": "tool_result",&#10;      "toolUseId": "call_456",&#10;      "content": [{ "type": "text", "text": "Result 2" }]&#10;    }&#10;  ]&#10;}</code></pre>

无效 - 混合内容：

<details class="mcp-en"><summary>英文对照</summary><p>Invalid - mixed content:</p></details>

*json*

<pre v-pre><code>{&#10;  "role": "user",&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "Here are the results:"&#10;    },&#10;    {&#10;      "type": "tool_result",&#10;      "toolUseId": "call_123",&#10;      "content": [{ "type": "text", "text": "Result data" }]&#10;    }&#10;  ]&#10;}</code></pre>

### 工具使用和结果平衡

在使用抽样中的工具时，每个包含 `ToolUseContent` 块 必须 的助理消息后，都会有一个完全由 `ToolResultContent` 块组成的用户消息，每个工具的使用(例如有 `id: $id` )，并配以相应的工具结果(有 `toolUseId: $id` )，然后是其他消息。

<details class="mcp-en"><summary>英文对照</summary><p>When using tool use in sampling, every assistant message containing &#96;ToolUseContent&#96; blocks MUST be followed by a user message that consists entirely of &#96;ToolResultContent&#96; blocks, with each tool use (e.g. with &#96;id: $id&#96;) matched by a corresponding tool result (with &#96;toolUseId: $id&#96;), before any other message.</p></details>

这一要求确保：

<details class="mcp-en"><summary>英文对照</summary><p>This requirement ensures:</p></details>

- 工具的使用总是在对话继续之前得到解决

<details class="mcp-en"><summary>英文对照</summary><p>- Tool uses are always resolved before the conversation continues</p></details>

- 提供方API可以同时处理多种工具的使用并同时获取结果

<details class="mcp-en"><summary>英文对照</summary><p>- Provider APIs can concurrently process multiple tool uses and fetch their results in parallel</p></details>

- 谈话保持了一致的请求-答复模式

<details class="mcp-en"><summary>英文对照</summary><p>- The conversation maintains a consistent request-response pattern</p></details>

示例有效序列：

<details class="mcp-en"><summary>英文对照</summary><p>Example valid sequence:</p></details>

1. 用户信息：巴黎和伦敦的天气如何?.

<details class="mcp-en"><summary>英文对照</summary><p>1. User message: "What's the weather like in Paris and London?"</p></details>

2. 助理电文： `ToolUseContent` ( `id: "call_abc123", name: "get_weather", input: {city: "Paris"}` ) + `ToolUseContent` ( `id: "call_def456", name: "get_weather", input: {city: "London"}` ).

<details class="mcp-en"><summary>英文对照</summary><p>2. Assistant message: &#96;ToolUseContent&#96; (&#96;id: "call_abc123", name: "get_weather", input: &#123;city: "Paris"&#125;&#96;) + &#96;ToolUseContent&#96; (&#96;id: "call_def456", name: "get_weather", input: &#123;city: "London"&#125;&#96;)</p></details>

3. 用户信息： `ToolResultContent` ( `toolUseId: "call_abc123", content: "18°C, partly cloudy"` ) + `ToolResultContent` ( `toolUseId: "call_def456", content: "15°C, rainy"` ).

<details class="mcp-en"><summary>英文对照</summary><p>3. User message: &#96;ToolResultContent&#96; (&#96;toolUseId: "call_abc123", content: "18°C, partly cloudy"&#96;) + &#96;ToolResultContent&#96; (&#96;toolUseId: "call_def456", content: "15°C, rainy"&#96;)</p></details>

4. 助理信息：文本回复比较两城市的天气

<details class="mcp-en"><summary>英文对照</summary><p>4. Assistant message: Text response comparing the weather in both cities</p></details>

无效的序列 - 缺少工具结果：

<details class="mcp-en"><summary>英文对照</summary><p>Invalid sequence - missing tool result:</p></details>

1. 用户信息：巴黎和伦敦的天气如何?.

<details class="mcp-en"><summary>英文对照</summary><p>1. User message: "What's the weather like in Paris and London?"</p></details>

2. 助理电文： `ToolUseContent` ( `id: "call_abc123", name: "get_weather", input: {city: "Paris"}` ) + `ToolUseContent` ( `id: "call_def456", name: "get_weather", input: {city: "London"}` ).

<details class="mcp-en"><summary>英文对照</summary><p>2. Assistant message: &#96;ToolUseContent&#96; (&#96;id: "call_abc123", name: "get_weather", input: &#123;city: "Paris"&#125;&#96;) + &#96;ToolUseContent&#96; (&#96;id: "call_def456", name: "get_weather", input: &#123;city: "London"&#125;&#96;)</p></details>

3. 用户信息： `ToolResultContent` ( `toolUseId: "call_abc123", content: "18°C, partly cloudy"` ) QQ 失传结果调用\_def456

<details class="mcp-en"><summary>英文对照</summary><p>3. User message: &#96;ToolResultContent&#96; (&#96;toolUseId: "call_abc123", content: "18°C, partly cloudy"&#96;) ← Missing result for call_def456</p></details>

4. 助理消息：文本响应(无效 - 并非所有工具用途都解决)

<details class="mcp-en"><summary>英文对照</summary><p>4. Assistant message: Text response (invalid - not all tool uses were resolved)</p></details>

## 跨API兼容性

采样规范的设计跨越多个LLM提供者API(Claude,OpenAI，双子座等). 兼容性的关键设计决定：

<details class="mcp-en"><summary>英文对照</summary><p>The sampling specification is designed to work across multiple LLM provider APIs (Claude, OpenAI, Gemini, etc.). Key design decisions for compatibility:</p></details>

### 消息角色

MCP 使用两个角色："用户"和"助手".

<details class="mcp-en"><summary>英文对照</summary><p>MCP uses two roles: "user" and "assistant".</p></details>

工具使用请求在CreatMessageResult中以"助手"的角色发送。 工具结果以"用户"角色在消息中发回。 带有工具结果的信息不能包含其他种类的内容。

<details class="mcp-en"><summary>英文对照</summary><p>Tool use requests are sent in CreateMessageResult with the "assistant" role. Tool results are sent back in messages with the "user" role. Messages with tool results cannot contain other kinds of content.</p></details>

### 工具选择模式

`CreateMessageRequest.params.toolChoice` 控制模型的工具使用能力：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;CreateMessageRequest.params.toolChoice&#96; controls the tool use ability of the model:</p></details>

- `{mode: "auto"}` :模型决定是否使用工具(默认)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;&#123;mode: "auto"&#125;&#96;: Model decides whether to use tools (default)</p></details>

- `{mode: "required"}` :模型 必须 在完成前至少使用一个工具

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;&#123;mode: "required"&#125;&#96;: Model MUST use at least one tool before completing</p></details>

- `{mode: "none"}` :型号 不得 使用任何工具

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;&#123;mode: "none"&#125;&#96;: Model MUST NOT use any tools</p></details>

### 并行工具使用

MCP 允许模型同时使用多个工具请求(返回一个 `ToolUseContent` 的数组). 所有主要提供者API都支持这一点：

<details class="mcp-en"><summary>英文对照</summary><p>MCP allows models to make multiple tool use requests in parallel (returning an array of &#96;ToolUseContent&#96;). All major provider APIs support this:</p></details>

- Claude: 支持本地使用并行工具

<details class="mcp-en"><summary>英文对照</summary><p>- Claude: Supports parallel tool use natively</p></details>

- OpenAI: 支持并行工具调用(可用 `parallel_tool_calls: false` 禁用)

<details class="mcp-en"><summary>英文对照</summary><p>- OpenAI: Supports parallel tool calls (can be disabled with &#96;parallel_tool_calls: false&#96;)</p></details>

- 双子座：支持本地调用并行函数

<details class="mcp-en"><summary>英文对照</summary><p>- Gemini: Supports parallel function calls natively</p></details>

支持功能化并行工具使用的执行包式提供者 可以 将它暴露为扩展，但不属于核心 MCP 规范的一部分。

<details class="mcp-en"><summary>英文对照</summary><p>Implementations wrapping providers that support disabling parallel tool use MAY expose this as an extension, but it is not part of the core MCP specification.</p></details>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Server&#10;    participant Client&#10;    participant User&#10;    participant LLM&#10;&#10;    Note over Server,Client: Server initiates sampling&#10;    Server-&gt;&gt;Client: sampling/createMessage&#10;&#10;    Note over Client,User: Human-in-the-loop review&#10;    Client-&gt;&gt;User: Present request for approval&#10;    User--&gt;&gt;Client: Review and approve/modify&#10;&#10;    Note over Client,LLM: Model interaction&#10;    Client-&gt;&gt;LLM: Forward approved request&#10;    LLM--&gt;&gt;Client: Return generation&#10;&#10;    Note over Client,User: Response review&#10;    Client-&gt;&gt;User: Present response for approval&#10;    User--&gt;&gt;Client: Review and approve/modify&#10;&#10;    Note over Server,Client: Complete request&#10;    Client--&gt;&gt;Server: Return approved response</code></pre>

## 数据类型

### 消息

采样信息可以包含：

<details class="mcp-en"><summary>英文对照</summary><p>Sampling messages can contain:</p></details>

#### 文本内容

*json*

<pre v-pre><code>{&#10;  "type": "text",&#10;  "text": "The message content"&#10;}</code></pre>

#### 图像内容

*json*

<pre v-pre><code>{&#10;  "type": "image",&#10;  "data": "base64-encoded-image-data",&#10;  "mimeType": "image/jpeg"&#10;}</code></pre>

#### 音频内容

*json*

<pre v-pre><code>{&#10;  "type": "audio",&#10;  "data": "base64-encoded-audio-data",&#10;  "mimeType": "audio/wav"&#10;}</code></pre>

### 模式首选项

MCP 中的模型选择需要小心抽象，因为服务器和客户端可能使用不同的AI供应商，并有不同的模型提供。 服务器不能简单地按名称请求特定模型，因为客户端可能无法访问该确切模型，或者可能更喜欢使用不同的提供者的等效模型。

<details class="mcp-en"><summary>英文对照</summary><p>Model selection in MCP requires careful abstraction since servers and clients may use different AI providers with distinct model offerings. A server cannot simply request a specific model by name since the client may not have access to that exact model or may prefer to use a different provider's equivalent model.</p></details>

为了解决这个问题， MCP 实施一个将抽象能力优先级与可选模式提示相结合的偏好系统：

<details class="mcp-en"><summary>英文对照</summary><p>To solve this, MCP implements a preference system that combines abstract capability priorities with optional model hints:</p></details>

#### 能力优先事项

服务器通过三个正常化的优先值(0-1)表达需求：

<details class="mcp-en"><summary>英文对照</summary><p>Servers express their needs through three normalized priority values (0-1):</p></details>

- `costPriority` :将成本降到最低有多重要? 更高的价值更倾向于更便宜的模型。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;costPriority&#96;: How important is minimizing costs? Higher values prefer cheaper models.</p></details>

- `speedPriority` :低潜度有多重要? 更高的值更喜欢更快的模型。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;speedPriority&#96;: How important is low latency? Higher values prefer faster models.</p></details>

- `intelligencePriority` :先进能力有多重要? 更高的价值更倾向于更有能力的模型。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;intelligencePriority&#96;: How important are advanced capabilities? Higher values prefer more capable models.</p></details>

#### 模型提示

优先级帮助根据特性选择模型， `hints` 允许服务器建议特定的模型或模型家族：

<details class="mcp-en"><summary>英文对照</summary><p>While priorities help select models based on characteristics, &#96;hints&#96; allow servers to suggest specific models or model families:</p></details>

- 提示被视作可灵活匹配模型名称的子串

<details class="mcp-en"><summary>英文对照</summary><p>- Hints are treated as substrings that can match model names flexibly</p></details>

- 多个提示按偏好顺序评估

<details class="mcp-en"><summary>英文对照</summary><p>- Multiple hints are evaluated in order of preference</p></details>

- 客户端 可以 地图提示不同供应商的等效模型

<details class="mcp-en"><summary>英文对照</summary><p>- Clients MAY map hints to equivalent models from different providers</p></details>

- 提示是咨询——客户最后选择模型

<details class="mcp-en"><summary>英文对照</summary><p>- Hints are advisory—clients make final model selection</p></details>

例如：

<details class="mcp-en"><summary>英文对照</summary><p>For example:</p></details>

*json*

<pre v-pre><code>{&#10;  "hints": [&#10;    { "name": "claude-3-sonnet" }, // Prefer Sonnet-class models&#10;    { "name": "claude" } // Fall back to any Claude model&#10;  ],&#10;  "costPriority": 0.3, // Cost is less important&#10;  "speedPriority": 0.8, // Speed is very important&#10;  "intelligencePriority": 0.5 // Moderate capability needs&#10;}</code></pre>

客户端处理这些偏好，从它现有的选项中选择一个合适的模型。 例如，如果客户端没有Claude模型的接入权限，而是有双子座，它可能基于类似的能力将音素提示映射到 `gemini-1.5-pro` .

<details class="mcp-en"><summary>英文对照</summary><p>The client processes these preferences to select an appropriate model from its available options. For instance, if the client doesn't have access to Claude models but has Gemini, it might map the sonnet hint to &#96;gemini-1.5-pro&#96; based on similar capabilities.</p></details>

## 错误处理

客户 应该 常见故障的返回错误：

<details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD return errors for common failure cases:</p></details>

- 用户拒绝了采样请求： `-1`

<details class="mcp-en"><summary>英文对照</summary><p>- User rejected sampling request: &#96;-1&#96;</p></details>

- 请求中缺少工具结果： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Tool result missing in request: &#96;-32602&#96; (Invalid params)</p></details>

- 工具结果与其他内容混合： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Tool results mixed with other content: &#96;-32602&#96; (Invalid params)</p></details>

示例错误：

<details class="mcp-en"><summary>英文对照</summary><p>Example errors:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "error": {&#10;    "code": -1,&#10;    "message": "User rejected sampling request"&#10;  }&#10;}</code></pre>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "error": {&#10;    "code": -32602,&#10;    "message": "Tool result missing in request"&#10;  }&#10;}</code></pre>

## 安全注意事项

1. 客户 应该 实施用户批准控制

<details class="mcp-en"><summary>英文对照</summary><p>1. Clients SHOULD implement user approval controls</p></details>

2. 应该 双方验证消息内容

<details class="mcp-en"><summary>英文对照</summary><p>2. Both parties SHOULD validate message content</p></details>

3. 客户 应该 尊重模式首选项提示

<details class="mcp-en"><summary>英文对照</summary><p>3. Clients SHOULD respect model preference hints</p></details>

4. 客户 应该 执行限制费率

<details class="mcp-en"><summary>英文对照</summary><p>4. Clients SHOULD implement rate limiting</p></details>

5. 必须 双方妥善处理敏感数据

<details class="mcp-en"><summary>英文对照</summary><p>5. Both parties MUST handle sensitive data appropriately</p></details>

在采样中使用工具时，应适用其他安全考虑：

<details class="mcp-en"><summary>英文对照</summary><p>When tools are used in sampling, additional security considerations apply:</p></details>

6. 服务器 必须 确保当对一个 `stopReason: "toolUse"` 作出答复时，每个 `ToolUseContent` 项都用一个 `ToolResultContent` 项和匹配 `toolUseId` 进行响应，并且用户消息只包含工具结果(没有其他内容类型).

<details class="mcp-en"><summary>英文对照</summary><p>6. Servers MUST ensure that when replying to a &#96;stopReason: "toolUse"&#96;, each &#96;ToolUseContent&#96; item is responded to with a &#96;ToolResultContent&#96; item with a matching &#96;toolUseId&#96;, and that the user message contains only tool results (no other content types)</p></details>

7. 双方 应该 实施工具循环的重复限制

<details class="mcp-en"><summary>英文对照</summary><p>7. Both parties SHOULD implement iteration limits for tool loops</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
