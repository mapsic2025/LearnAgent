---
title: "采样（Sampling）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 采样（Sampling）

[译文目录](/mcp/official)　/　2025-03-26 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-03-26/client/sampling.mdx)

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

## 能力

支持采样的客户 必须 声明初始化期间的 `sampling` 能力：

[生命周期](/mcp/zh/specification/2025-03-26/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support sampling MUST declare the &#96;sampling&#96; capability during initialization:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "sampling": {}&#10;  }&#10;}</code></pre>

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

示例错误：

<details class="mcp-en"><summary>英文对照</summary><p>Example error:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "error": {&#10;    "code": -1,&#10;    "message": "User rejected sampling request"&#10;  }&#10;}</code></pre>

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

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
