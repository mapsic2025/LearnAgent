---
title: "大模型采样"
editLink: false
prev: false
next: false
outline: 2
---

# 大模型采样

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/sampling.mdx) · [中文站对照](https://fastmcp.cn/clients/sampling)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>回答服务器对 LLM 完成的要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Answer a server's request for an LLM completion.</p></details>

**引入版本**　2.0.0

<p v-pre>当服务器要求您的客户端代表它运行 LLM 补全时使用此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when a server asks your client to run an LLM completion on its behalf.</p></details>

<p v-pre>采样是服务器借你的模型的方式 服务器与其自己持有API密钥，不如描述它想要完成的信息，并请求你运行这些消息——你选择模型，支付符号。 你那边的安排是一功能一个采样处理器当你创建客户端时注册</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sampling is how a server borrows your model. Rather than hold an API key of its own, the server describes the messages it wants completed and asks you to run them — you pick the model, and you pay for the tokens. Your side of that arrangement is one function, a sampling handler, registered when you create the client.</p></details>

<p v-pre>处理器接收服务器想要完成的对话，它所要求的参数，以及请求上下文，其中包含关于调用的元数据。 返回生成的文本作为字符串， FastMCP 将它包在协议的结果中给您;返回一个 <code>CreateMessageResult</code> 自己，当您想要报告真实的模型名称或手回内容时，它不是文本。 如果处理器提升，客户端会将错误发回替换完成，服务器的工具会决定如何处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The handler receives the conversation the server wants completed, the parameters it asked for, and a request context carrying metadata about the call. Return the generated text as a string and FastMCP wraps it in the protocol's result for you; return a <code>CreateMessageResult</code> yourself when you want to report the real model name or hand back content that isn't text. If the handler raises, the client sends the error back in place of a completion and the server's tool decides what to do about it.</p></details>

## 处理器模板

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.sampling import RequestContext, SamplingMessage, SamplingParams&#10;from mcp_types import TextContent&#10;&#10;&#10;async def sampling_handler(&#10;    messages: list[SamplingMessage],&#10;    params: SamplingParams,&#10;    context: RequestContext,&#10;) -&gt; str:&#10;    """Run the server's messages against your LLM and return the completion."""&#10;    conversation = [&#10;        f"{message.role}: {message.content.text}"&#10;        for message in messages&#10;        if isinstance(message.content, TextContent)&#10;    ]&#10;    system_prompt = params.system_prompt or "You are a helpful assistant."&#10;&#10;    # Call your LLM here with `conversation` and `system_prompt`.&#10;    return "Generated response based on the messages"&#10;&#10;&#10;client = Client(Path("my_mcp_server.py"), sampling_handler=sampling_handler)</code></pre>

<p v-pre>客户端用这个处理器回答，然而服务器要求完成。 默认 <code>mode="auto"</code> 谈判服务器所讲的任意协议时代，一个处理器覆盖一个时代可以使用的两种路线——参见Request Routes.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client answers with this handler however the server asks for a completion. The default <code>mode="auto"</code> negotiates whichever protocol era the server speaks, and one handler covers both of the routes an era can use — see Request Routes.</p></details>

## 处理器参数

<p v-pre>服务器发送的所有信息都出现在前两个参数中。 消息是要完成的对讲;参数是服务器希望它完成的方式。 你决定要尊重多少，因为客户拥有模型——你的供应商不能表达的偏好是你的忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Everything the server sends arrives in the first two arguments. The messages are the conversation to complete; the parameters are how the server would like it completed. You decide how much of that to honor, since the client owns the model — a preference your provider cannot express is yours to ignore.</p></details>

#### SamplingMessage

<p v-pre><code>ResponseField name="role" type='Literal["user", "assistant"]'</code></p>

<p v-pre>信息的作用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The role of the message</p></details>

<p v-pre><code>ResponseField name="content" type="TextContent | ImageContent | AudioContent | ToolUseContent | ToolResultContent | list[...]"</code></p>

<p v-pre>消息的内容：一个内容块或列表。 <code>TextContent</code> 有一个 <code>.text</code> 属性;工具使用和工具结果块只出现在携带工具的请求中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The content of the message: one content block or a list of them. <code>TextContent</code> has a <code>.text</code> attribute; tool-use and tool-result blocks appear only in requests that carry tools.</p></details>

#### SamplingParams

<p v-pre><code>ResponseField name="system_prompt" type="str | None"</code></p>

<p v-pre>可选系统提示服务器要使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional system prompt the server wants to use</p></details>

<p v-pre><code>ResponseField name="model_preferences" type="ModelPreferences | None"</code></p>

<p v-pre>服务器对模型选择的偏好(物品、成本/速度/情报优先事项)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server preferences for model selection (hints, cost/speed/intelligence priorities)</p></details>

<p v-pre><code>ResponseField name="temperature" type="float | None"</code></p>

<p v-pre>采样温度</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sampling temperature</p></details>

<p v-pre><code>ResponseField name="max_tokens" type="int"</code></p>

<p v-pre>生成的最大符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Maximum tokens to generate</p></details>

<p v-pre><code>ResponseField name="stop_sequences" type="list[str] | None"</code></p>

<p v-pre>停止采样序列</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stop sequences for sampling</p></details>

<p v-pre><code>ResponseField name="tools" type="list[Tool] | None"</code></p>

<p v-pre>采样时 LLM 可用的工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools the LLM can use during sampling</p></details>

<p v-pre><code>ResponseField name="tool_choice" type="ToolChoice | None"</code></p>

<p v-pre>工具使用行为;其 <code>mode</code> 是 <code>auto</code> , <code>required</code> ，或 <code>none</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool usage behavior; its <code>mode</code> is <code>auto</code>, <code>required</code>, or <code>none</code></p></details>

## 内建的处理器

<p v-pre>写给供应商自己很少值得 FastMCP OpenAI,Anthropic，以及Google双子座的船舶操作员，他们执行完整的采样API，工具使用包括，并将协议的参数翻译为每个供应商自己的。 给一个默认模型并把它通过在那里，你的操作员会去。 当需要跨供应商的路由，缓存，或供应商 FastMCP 时，写自定义处理器不覆盖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Writing the provider call yourself is rarely worth it. FastMCP ships handlers for OpenAI, Anthropic, and Google Gemini that implement the full sampling API, tool use included, and translate the protocol's parameters into each provider's own. Give one a default model and pass it where your own handler would go. Write a custom handler when you need routing across providers, caching, or a provider FastMCP does not cover.</p></details>

### OpenAI 处理器

**引入版本**　2.11.0

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.sampling.handlers.openai import OpenAISamplingHandler&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    sampling_handler=OpenAISamplingHandler(default_model="gpt-4o"),&#10;)</code></pre>

<p v-pre>将处理器指向任何OpenAI兼容的API，包括本地的模型服务器，方法是通过自己的提供者客户端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Point the handler at any OpenAI-compatible API, including a local model server, by passing your own provider client:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.sampling.handlers.openai import OpenAISamplingHandler&#10;from openai import AsyncOpenAI&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    sampling_handler=OpenAISamplingHandler(&#10;        default_model="llama-3.1-70b",&#10;        client=AsyncOpenAI(base_url="http://localhost:8000/v1"),&#10;    ),&#10;)</code></pre>

**说明**

<p v-pre>安装 OpenAI 处理器 <code>pip install 'fastmcp[openai]'</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install the OpenAI handler with <code>pip install 'fastmcp[openai]'</code>.</p></details>

### 自动处理器

**引入版本**　2.14.1

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.sampling.handlers.anthropic import AnthropicSamplingHandler&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    sampling_handler=AnthropicSamplingHandler(default_model="claude-sonnet-4-5"),&#10;)</code></pre>

**说明**

<p v-pre>安装 Anthropic 处理器 <code>pip install 'fastmcp[anthropic]'</code> 。 处理器支持Anthropic SDK 048.0至1.x.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install the Anthropic handler with <code>pip install 'fastmcp[anthropic]'</code>. The handler supports Anthropic SDK 0.48.0 through 1.x.</p></details>

<p v-pre>当升级到Anthropic SDK 1.x时，自定义的HTTP客户端传递到 <code>AsyncAnthropic</code> 必须使用 <code>httpx2</code> 而不是 <code>httpx</code> . 见Anthropic的SDK融合变化的移民指南。 处理器继续转发一个明确要求的温度，包括零，用于支持它的模型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When upgrading to Anthropic SDK 1.x, custom HTTP clients passed to <code>AsyncAnthropic</code> must use <code>httpx2</code> instead of <code>httpx</code>. See Anthropic's migration guide for changes to SDK integrations. The handler continues to forward an explicitly requested temperature, including zero, for models that support it.</p></details>

[migration guide](https://github.com/anthropics/anthropic-sdk-python/blob/main/MIGRATION.md)

### 谷歌双子座处理器

**引入版本**　3.1.0

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.sampling.handlers.google_genai import GoogleGenaiSamplingHandler&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    sampling_handler=GoogleGenaiSamplingHandler(default_model="gemini-2.0-flash"),&#10;)</code></pre>

**说明**

<p v-pre>安装谷歌双子座处理器 <code>pip install 'fastmcp[gemini]'</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install the Google Gemini handler with <code>pip install 'fastmcp[gemini]'</code>.</p></details>

<p v-pre>这些处理器的来源是写自己作品的最佳参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The source of these handlers is the best reference for writing your own.</p></details>

[source of these handlers](https://github.com/PrefectHQ/fastmcp/tree/main/fastmcp_slim/fastmcp/client/sampling/handlers)

## 工具使用

<p v-pre>采样请求可以携带工具。 当它发生时，你的处理器会把它们传递到模型中，然后返回任何返回，工具调用包含的——服务器会执行工具本身，如果需要另一转，会发出后续的采样请求，并附上结果。 你的操作员从来不会运行工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A sampling request can carry tools. When it does, your handler passes them to the model and returns whatever comes back, tool calls included — the server executes the tools itself and sends a follow-up sampling request with the results if it needs another turn. Your handler never runs a tool.</p></details>

<p v-pre>注册 a <code>sampling_handler</code> 只发布基本的采样广告，协议允许服务器只向一个声明 <code>sampling.tools</code> 能力的客户端发送工具。 当您的操作员可以像内置操作员那样将工具传递到它的模型时，用 <code>sampling_capabilities</code> 宣布：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Registering a <code>sampling_handler</code> advertises basic sampling only, and the protocol lets a server send tools only to a client that declares the <code>sampling.tools</code> capability. When your handler can pass tools to its model, as the built-in handlers can, declare it with <code>sampling_capabilities</code>:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.sampling.handlers.openai import OpenAISamplingHandler&#10;from mcp_types import SamplingCapability, SamplingToolsCapability&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    sampling_handler=OpenAISamplingHandler(default_model="gpt-4o"),&#10;    sampling_capabilities=SamplingCapability(tools=SamplingToolsCapability()),&#10;)</code></pre>

## 请求路由

<p v-pre>服务器通过两个途径到达您的处理器，而哪个程序要适用取决于协议时代，协议的连接。 握手时代服务器在工具运行时将一个 <code>sampling/createMessage</code> 请求推向开放会话，等待回复。 现代( <code>2026-07-28</code> )连接没有这样的通道，因此工具结束其回合时返回一个完成请求;客户端从您的处理器中回答，并再次以附加的结果调用工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Servers reach your handler by two routes, and which one applies depends on the protocol era the connection negotiated. A handshake-era server pushes a <code>sampling/createMessage</code> request down the open session while a tool is running and waits for the reply. A modern (<code>2026-07-28</code>) connection has no such channel, so the tool ends its round by returning a request for a completion instead; the client answers from your handler and calls the tool again with the result attached.</p></details>

<p v-pre>一个注册都涵盖这两个方面，所以这个很少是你配置的东西——它只有在你定了一个时代时才重要，因为 <code>mode="legacy"</code> 是唯一一个带一个被推请求的路线。 参见协议谈判，如何选择时代，并测试服务器下如何发布这些请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One registration covers both, so this is rarely something you configure — it matters only when you pin an era, since <code>mode="legacy"</code> is the sole route that carries a pushed request. See protocol negotiation for how the era is chosen, and Sampling under Servers for how a server issues these requests.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client) · [采样](/mcp/fastmcp/servers/sampling)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
