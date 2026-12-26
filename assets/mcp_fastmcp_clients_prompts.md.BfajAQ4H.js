import{_ as t,o as s,c as o,a2 as a}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"获取提示模板","description":"","frontmatter":{"title":"获取提示模板","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/clients/prompts.md","filePath":"mcp/fastmcp/clients/prompts.md"}'),r={name:"mcp/fastmcp/clients/prompts.md"};function n(p,e,c,i,m,u){return s(),o("div",null,[...e[0]||(e[0]=[a(`<h1 id="获取提示模板" tabindex="-1">获取提示模板 <a class="header-anchor" href="#获取提示模板" aria-label="Permalink to &quot;获取提示模板&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/prompts.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/clients/prompts" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>检索提供了自动参数序列化的信息模板。</p><details class="mcp-en"><summary>英文对照</summary><p>Retrieve rendered message templates with automatic argument serialization.</p></details><p><strong>引入版本</strong>　2.0.0</p><p>需要检索服务器定义的信息模板时使用此软件，用于 LLM 交互。</p><details class="mcp-en"><summary>英文对照</summary><p>Use this when you need to retrieve server-defined message templates for LLM interactions.</p></details><p>提示是被 MCP 服务器提供的可重复使用的消息模板。 他们可以接受参数生成LLM相互作用的个性化消息序列。</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts are reusable message templates exposed by MCP servers. They can accept arguments to generate personalized message sequences for LLM interactions.</p></details><h2 id="基本用法" tabindex="-1">基本用法 <a class="header-anchor" href="#基本用法" aria-label="Permalink to &quot;基本用法&quot;">​</a></h2><p>请求迅速执行 <code>get_prompt()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Request a rendered prompt with <code>get_prompt()</code>:</p></details><p><code>python</code></p><pre><code>async with client:
    # Simple prompt without arguments
    result = await client.get_prompt(&quot;welcome_message&quot;)
    # result -&gt; mcp_types.GetPromptResult

    # Access the generated messages
    for message in result.messages:
        print(f&quot;Role: {message.role}&quot;)
        print(f&quot;Content: {message.content}&quot;)</code></pre><p>传递参数以自定义提示：</p><details class="mcp-en"><summary>英文对照</summary><p>Pass arguments to customize the prompt:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.get_prompt(&quot;user_greeting&quot;, {
        &quot;name&quot;: &quot;Alice&quot;,
        &quot;role&quot;: &quot;administrator&quot;
    })

    for message in result.messages:
        print(f&quot;Generated message: {message.content}&quot;)</code></pre><h2 id="参数序列化" tabindex="-1">参数序列化 <a class="header-anchor" href="#参数序列化" aria-label="Permalink to &quot;参数序列化&quot;">​</a></h2><p><strong>引入版本</strong>　2.9.0</p><p>FastMCP 按照 MCP 规范的要求，将复杂的参数自动序列化到JSON字符串。 您可以直接通过输入对象：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP automatically serializes complex arguments to JSON strings as required by the MCP specification. You can pass typed objects directly:</p></details><p><code>python</code></p><pre><code>from dataclasses import dataclass

@dataclass
class UserData:
    name: str
    age: int

async with client:
    result = await client.get_prompt(&quot;analyze_user&quot;, {
        &quot;user&quot;: UserData(name=&quot;Alice&quot;, age=30),     # Automatically serialized
        &quot;preferences&quot;: {&quot;theme&quot;: &quot;dark&quot;},           # Dict serialized
        &quot;scores&quot;: [85, 92, 78],                     # List serialized
        &quot;simple_name&quot;: &quot;Bob&quot;                        # Strings unchanged
    })</code></pre><p>客户端使用 <code>pydantic_core.to_json()</code> 处理序列化，用于一致的格式。 FastMCP 服务器自动将JSON字符串解离，回到预期类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The client handles serialization using <code>pydantic_core.to_json()</code> for consistent formatting. FastMCP servers automatically deserialize these JSON strings back to the expected types.</p></details><h2 id="与成果合作" tabindex="-1">与成果合作 <a class="header-anchor" href="#与成果合作" aria-label="Permalink to &quot;与成果合作&quot;">​</a></h2><p><code>get_prompt()</code> 方法返回一个 <code>GetPromptResult</code> ，包含一个消息列表：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>get_prompt()</code> method returns a <code>GetPromptResult</code> containing a list of messages:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.get_prompt(&quot;conversation_starter&quot;, {&quot;topic&quot;: &quot;climate&quot;})

    for i, message in enumerate(result.messages):
        print(f&quot;Message {i + 1}:&quot;)
        print(f&quot;  Role: {message.role}&quot;)
        print(f&quot;  Content: {message.content.text if hasattr(message.content, &#39;text&#39;) else message.content}&quot;)</code></pre><p>每条即时消息都有角色 <code>user</code> 或 <code>assistant</code> ; MCP 即时消息没有系统角色。 一个提示可以返回一个设置 LLM 任务的单信息：</p><details class="mcp-en"><summary>英文对照</summary><p>Every prompt message has the role <code>user</code> or <code>assistant</code>; MCP prompts have no system role. A prompt can return a single message that sets up the LLM&#39;s task:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.get_prompt(&quot;system_configuration&quot;, {
        &quot;role&quot;: &quot;helpful assistant&quot;,
        &quot;expertise&quot;: &quot;python programming&quot;
    })

    # Access the returned messages
    message = result.messages[0]
    print(f&quot;Prompt: {message.content}&quot;)</code></pre><p>对话模板生成多回合流：</p><details class="mcp-en"><summary>英文对照</summary><p>Conversation templates generate multi-turn flows:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.get_prompt(&quot;interview_template&quot;, {
        &quot;candidate_name&quot;: &quot;Alice&quot;,
        &quot;position&quot;: &quot;Senior Developer&quot;
    })

    # Multiple messages for a conversation flow
    for message in result.messages:
        print(f&quot;{message.role}: {message.content}&quot;)</code></pre><h2 id="版本选择" tabindex="-1">版本选择 <a class="header-anchor" href="#版本选择" aria-label="Permalink to &quot;版本选择&quot;">​</a></h2><p><strong>引入版本</strong>　3.0.0</p><p>当服务器提供多个版本的提示时，您可以请求特定版本：</p><details class="mcp-en"><summary>英文对照</summary><p>When a server exposes multiple versions of a prompt, you can request a specific version:</p></details><p><code>python</code></p><pre><code>async with client:
    # Get the highest version (default)
    result = await client.get_prompt(&quot;summarize&quot;, {&quot;text&quot;: &quot;...&quot;})

    # Get a specific version
    result_v1 = await client.get_prompt(&quot;summarize&quot;, {&quot;text&quot;: &quot;...&quot;}, version=&quot;1.0&quot;)</code></pre><p>如何发现可用版本请参见版本探索。</p><details class="mcp-en"><summary>英文对照</summary><p>See Version Discovery for how to discover available versions.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/versioning.html">组件版本管理</a></p><h2 id="多服务客户端" tabindex="-1">多服务客户端 <a class="header-anchor" href="#多服务客户端" aria-label="Permalink to &quot;多服务客户端&quot;">​</a></h2><p>当使用多服务器客户端时，即时名称会与服务器名称前缀，就像工具一样，因此 <code>weather_prompt</code> 在 <code>weather</code> 服务器上变为 <code>weather_weather_prompt</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>When using multi-server clients, prompt names are prefixed with the server name, just like tools, so <code>weather_prompt</code> on the <code>weather</code> server becomes <code>weather_weather_prompt</code>:</p></details><p><code>python</code></p><pre><code>async with client:  # Multi-server client
    result1 = await client.get_prompt(&quot;weather_weather_prompt&quot;, {&quot;city&quot;: &quot;London&quot;})
    result2 = await client.get_prompt(&quot;assistant_assistant_prompt&quot;, {&quot;query&quot;: &quot;help&quot;})</code></pre><h2 id="原始协议访问" tabindex="-1">原始协议访问 <a class="header-anchor" href="#原始协议访问" aria-label="Permalink to &quot;原始协议访问&quot;">​</a></h2><p>对于完整的控制，使用 <code>get_prompt_mcp()</code> 返回完整的 MCP 协议对象：</p><details class="mcp-en"><summary>英文对照</summary><p>For complete control, use <code>get_prompt_mcp()</code> which returns the full MCP protocol object:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.get_prompt_mcp(&quot;example_prompt&quot;, {&quot;arg&quot;: &quot;value&quot;})
    # result -&gt; mcp_types.GetPromptResult</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,61)])])}const q=t(r,[["render",n]]);export{d as __pageData,q as default};
