---
title: "获取提示模板"
editLink: false
prev: false
next: false
outline: 2
---

# 获取提示模板

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/prompts.mdx) · [中文站对照](https://fastmcp.cn/clients/prompts)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>检索提供了自动参数序列化的信息模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retrieve rendered message templates with automatic argument serialization.</p></details>

**引入版本**　2.0.0

<p v-pre>需要检索服务器定义的信息模板时使用此软件，用于 LLM 交互。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when you need to retrieve server-defined message templates for LLM interactions.</p></details>

<p v-pre>提示是被 MCP 服务器提供的可重复使用的消息模板。 他们可以接受参数生成LLM相互作用的个性化消息序列。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts are reusable message templates exposed by MCP servers. They can accept arguments to generate personalized message sequences for LLM interactions.</p></details>

## 基本用法

<p v-pre>请求迅速执行 <code>get_prompt()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Request a rendered prompt with <code>get_prompt()</code>:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    # Simple prompt without arguments&#10;    result = await client.get_prompt("welcome_message")&#10;    # result -&gt; mcp_types.GetPromptResult&#10;&#10;    # Access the generated messages&#10;    for message in result.messages:&#10;        print(f"Role: {message.role}")&#10;        print(f"Content: {message.content}")</code></pre>

<p v-pre>传递参数以自定义提示：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass arguments to customize the prompt:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.get_prompt("user_greeting", {&#10;        "name": "Alice",&#10;        "role": "administrator"&#10;    })&#10;&#10;    for message in result.messages:&#10;        print(f"Generated message: {message.content}")</code></pre>

## 参数序列化

**引入版本**　2.9.0

<p v-pre>FastMCP 按照 MCP 规范的要求，将复杂的参数自动序列化到JSON字符串。 您可以直接通过输入对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically serializes complex arguments to JSON strings as required by the MCP specification. You can pass typed objects directly:</p></details>

`python`

<pre v-pre><code>from dataclasses import dataclass&#10;&#10;@dataclass&#10;class UserData:&#10;    name: str&#10;    age: int&#10;&#10;async with client:&#10;    result = await client.get_prompt("analyze_user", {&#10;        "user": UserData(name="Alice", age=30),     # Automatically serialized&#10;        "preferences": {"theme": "dark"},           # Dict serialized&#10;        "scores": [85, 92, 78],                     # List serialized&#10;        "simple_name": "Bob"                        # Strings unchanged&#10;    })</code></pre>

<p v-pre>客户端使用 <code>pydantic_core.to_json()</code> 处理序列化，用于一致的格式。 FastMCP 服务器自动将JSON字符串解离，回到预期类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client handles serialization using <code>pydantic_core.to_json()</code> for consistent formatting. FastMCP servers automatically deserialize these JSON strings back to the expected types.</p></details>

## 与成果合作

<p v-pre><code>get_prompt()</code> 方法返回一个 <code>GetPromptResult</code> ，包含一个消息列表：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>get_prompt()</code> method returns a <code>GetPromptResult</code> containing a list of messages:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.get_prompt("conversation_starter", {"topic": "climate"})&#10;&#10;    for i, message in enumerate(result.messages):&#10;        print(f"Message {i + 1}:")&#10;        print(f"  Role: {message.role}")&#10;        print(f"  Content: {message.content.text if hasattr(message.content, 'text') else message.content}")</code></pre>

<p v-pre>每条即时消息都有角色 <code>user</code> 或 <code>assistant</code> ; MCP 即时消息没有系统角色。 一个提示可以返回一个设置 LLM 任务的单信息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every prompt message has the role <code>user</code> or <code>assistant</code>; MCP prompts have no system role. A prompt can return a single message that sets up the LLM's task:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.get_prompt("system_configuration", {&#10;        "role": "helpful assistant",&#10;        "expertise": "python programming"&#10;    })&#10;&#10;    # Access the returned messages&#10;    message = result.messages[0]&#10;    print(f"Prompt: {message.content}")</code></pre>

<p v-pre>对话模板生成多回合流：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Conversation templates generate multi-turn flows:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.get_prompt("interview_template", {&#10;        "candidate_name": "Alice",&#10;        "position": "Senior Developer"&#10;    })&#10;&#10;    # Multiple messages for a conversation flow&#10;    for message in result.messages:&#10;        print(f"{message.role}: {message.content}")</code></pre>

## 版本选择

**引入版本**　3.0.0

<p v-pre>当服务器提供多个版本的提示时，您可以请求特定版本：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a server exposes multiple versions of a prompt, you can request a specific version:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    # Get the highest version (default)&#10;    result = await client.get_prompt("summarize", {"text": "..."})&#10;&#10;    # Get a specific version&#10;    result_v1 = await client.get_prompt("summarize", {"text": "..."}, version="1.0")</code></pre>

<p v-pre>如何发现可用版本请参见版本探索。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Version Discovery for how to discover available versions.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

## 多服务客户端

<p v-pre>当使用多服务器客户端时，即时名称会与服务器名称前缀，就像工具一样，因此 <code>weather_prompt</code> 在 <code>weather</code> 服务器上变为 <code>weather_weather_prompt</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When using multi-server clients, prompt names are prefixed with the server name, just like tools, so <code>weather_prompt</code> on the <code>weather</code> server becomes <code>weather_weather_prompt</code>:</p></details>

`python`

<pre v-pre><code>async with client:  # Multi-server client&#10;    result1 = await client.get_prompt("weather_weather_prompt", {"city": "London"})&#10;    result2 = await client.get_prompt("assistant_assistant_prompt", {"query": "help"})</code></pre>

## 原始协议访问

<p v-pre>对于完整的控制，使用 <code>get_prompt_mcp()</code> 返回完整的 MCP 协议对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete control, use <code>get_prompt_mcp()</code> which returns the full MCP protocol object:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.get_prompt_mcp("example_prompt", {"arg": "value"})&#10;    # result -&gt; mcp_types.GetPromptResult</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
