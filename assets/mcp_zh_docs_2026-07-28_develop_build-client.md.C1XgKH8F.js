import{_ as t,a as s}from"./chunks/quickstart-dotnet-client.mpWZgPkx.js";import{_ as a,o,c as n,a2 as l}from"./chunks/framework.B3-UceDD.js";const q=JSON.parse('{"title":"构建 MCP 客户端","description":"","frontmatter":{"title":"构建 MCP 客户端","outline":2,"prev":false,"next":false,"editLink":false},"headers":[],"relativePath":"mcp/zh/docs/2026-07-28/develop/build-client.md","filePath":"mcp/zh/docs/2026-07-28/develop/build-client.md"}'),r={name:"mcp/zh/docs/2026-07-28/develop/build-client.md"};function i(c,e,u,p,m,d){return o(),n("div",null,[...e[0]||(e[0]=[l(`<h1 id="构建-mcp-客户端" tabindex="-1">构建 MCP 客户端 <a class="header-anchor" href="#构建-mcp-客户端" aria-label="Permalink to &quot;构建 MCP 客户端&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2026-07-28 · 正式版　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/develop/build-client.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Build an MCP client</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><div class="tip custom-block"><p class="custom-block-title">LearnAgent 提示</p><p>以下为上游的多语言示例，部分操作需要模型服务或联网。只想在本地练习 Python，可先做<a href="/LearnAgent/mcp/python.html">模拟 CloudWatch 实验</a>。</p></div><p>动手开发可以接入 MCP 服务器的客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>Get started building your own client that can integrate with all MCP servers.</p></details><p>本教程将构建一个由大语言模型驱动、能连接 MCP 服务器的聊天机器人客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>In this tutorial, you&#39;ll learn how to build an LLM-powered chatbot client that connects to MCP servers.</p></details><p>开始之前，建议先阅读构建 MCP 服务器的教程，了解客户端和服务器如何通信。</p><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/develop/build-server.html">构建 MCP 服务器</a></p><details class="mcp-en"><summary>英文对照</summary><p>Before you begin, it helps to have gone through our Build an MCP Server tutorial so you can understand how clients and servers communicate.</p></details><h4 id="python" tabindex="-1">Python <a class="header-anchor" href="#python" aria-label="Permalink to &quot;Python&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-python" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>一台运行 macOS、Windows 或 Linux 的计算机。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- macOS, Windows, or Linux computer</p></details><ul><li>已安装 Python 3.11 或更高版本。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Python 3.11 or higher installed</p></details><ul><li>已安装最新版 <code>uv</code>。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Latest version of \`uv\` installed</p></details><ul><li>必须使用 Python MCP SDK 2.4.0 或更高版本，参见 SDK 文档。</li></ul><p><a href="https://github.com/modelcontextprotocol/python-sdk" target="_blank" rel="noreferrer">Python MCP SDK</a> · <a href="https://py.sdk.modelcontextprotocol.io/" target="_blank" rel="noreferrer">SDK documentation</a></p><details class="mcp-en"><summary>英文对照</summary><p>- You must use the Python MCP SDK 2.4.0 or higher (see the SDK documentation)</p></details><h2 id="配置开发环境" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先用 <code>uv</code> 创建 Python 项目。</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a new Python project with \`uv\`:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create project directory
uv init mcp-client
cd mcp-client

# Create virtual environment
uv venv

# Activate virtual environment
source .venv/bin/activate

# Install required packages
uv add mcp anthropic python-dotenv

# Create our main file
touch client.py</code></pre><p><em>powershell Windows</em></p><pre><code># Create project directory
uv init mcp-client
cd mcp-client

# Create virtual environment
uv venv

# Activate virtual environment
.venv\\Scripts\\activate

# Install required packages
uv add mcp anthropic python-dotenv

# Create our main file
new-item client.py</code></pre><h2 id="配置-api-密钥" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要从 Claude Console 获取 Anthropic API 密钥。</p><p><a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noreferrer">Claude Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Claude Console.</p></details><p>创建 <code>.env</code> 文件存放密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`.env\` file to store it:</p></details><p><em>bash</em></p><pre><code>echo &quot;ANTHROPIC_API_KEY=your-api-key-goes-here&quot; &gt; .env</code></pre><p>把 <code>.env</code> 加到 <code>.gitignore</code> 中。</p><details class="mcp-en"><summary>英文对照</summary><p>Add \`.env\` to your \`.gitignore\`:</p></details><p><em>bash</em></p><pre><code>echo &quot;.env&quot; &gt;&gt; .gitignore</code></pre><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="导入依赖与初始化" tabindex="-1">导入依赖与初始化 <a class="header-anchor" href="#导入依赖与初始化" aria-label="Permalink to &quot;导入依赖与初始化&quot;">​</a></h3><p>首先在客户端代码中导入依赖并定义常量。</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s set up our imports and constants in \`client.py\`:</p></details><p><em>python</em></p><pre><code>import asyncio
import json
import os
import signal
import sys
from contextlib import AsyncExitStack

from anthropic import Anthropic
from dotenv import load_dotenv
from mcp import Client, MCPError, StdioServerParameters
from mcp_types import CallToolResult, EmbeddedResource, ImageContent, Implementation, TextContent, TextResourceContents

load_dotenv()  # load environment variables from .env

ANTHROPIC_MODEL = &quot;claude-haiku-5-5&quot;
# The model thinks adaptively unless told otherwise, and max_tokens caps thinking
# plus the reply, so leave room for both.
MAX_TOKENS = 10000
MAX_TOOL_TURNS = 10
SYSTEM_PROMPT = &quot;You are a helpful assistant. Use the available tools when they help answer the question.&quot;
# Image types the Messages API accepts.
SUPPORTED_IMAGE_TYPES = {&quot;image/jpeg&quot;, &quot;image/png&quot;, &quot;image/gif&quot;, &quot;image/webp&quot;}</code></pre><p><code>mcp_types</code> 包含协议的类型定义，安装 <code>mcp</code> 时会一同安装。</p><details class="mcp-en"><summary>英文对照</summary><p>\`mcp_types\` holds the protocol&#39;s types. It is installed along with \`mcp\`.</p></details><h3 id="客户端基本结构" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>接下来创建一个类，保存与服务器的连接。</p><details class="mcp-en"><summary>英文对照</summary><p>Next, let&#39;s create the class that holds the connection and the conversation:</p></details><p><em>python</em></p><pre><code>class MCPClient:
    def __init__(self):
        # Initialize session and client objects
        self.client: Client | None = None
        self.exit_stack = AsyncExitStack()
        self._anthropic: Anthropic | None = None
        self.tools: list[dict] = []
        self.messages: list[dict] = []

    @property
    def anthropic(self) -&gt; Anthropic:
        &quot;&quot;&quot;Lazy-initialize Anthropic client when needed&quot;&quot;&quot;
        if self._anthropic is None:
            self._anthropic = Anthropic(api_key=os.getenv(&quot;ANTHROPIC_API_KEY&quot;))
        return self._anthropic</code></pre><p>程序通过同一个 <code>Client</code> 对象与服务器通信。列出工具和调用工具都是这个对象的方法。<code>messages</code> 保存对话，让 Claude 能够回答后续问题。</p><details class="mcp-en"><summary>英文对照</summary><p>\`Client\` is the single object your program talks to the server through. Listing the tools and calling one are both methods on it. \`messages\` holds the conversation, so Claude can answer follow-up questions.</p></details><p>接下来各节中的方法都应写在这个类里。</p><details class="mcp-en"><summary>英文对照</summary><p>The methods in the following sections go inside the \`MCPClient\` class, so indent them one level when you add them.</p></details><h3 id="管理服务器连接" tabindex="-1">管理服务器连接 <a class="header-anchor" href="#管理服务器连接" aria-label="Permalink to &quot;管理服务器连接&quot;">​</a></h3><p>接下来添加连接服务器的方法。</p><details class="mcp-en"><summary>英文对照</summary><p>Next, we&#39;ll add the method that connects to a server:</p></details><p><em>python</em></p><pre><code>async def connect_to_server(self, server_command: list[str]):
    &quot;&quot;&quot;Connect to an MCP server

    Args:
        server_command: The command that starts the server, and its arguments
    &quot;&quot;&quot;
    server_params = StdioServerParameters(command=server_command[0], args=server_command[1:])

    # Client launches the command itself when given StdioServerParameters.
    # &quot;auto&quot;, the SDK&#39;s default, probes server/discover, falling back to the
    # 2025-11-25 handshake.
    self.client = await self.exit_stack.enter_async_context(
        Client(
            server_params,
            mode=&quot;auto&quot;,
            client_info=Implementation(name=&quot;mcp-client-python&quot;, version=&quot;1.0.0&quot;),
        )
    )

    # The tools are listed once, here; this client doesn&#39;t follow later changes.
    response = await self.client.list_tools()
    self.tools = [
        {&quot;name&quot;: tool.name, &quot;description&quot;: tool.description, &quot;input_schema&quot;: tool.input_schema}
        for tool in response.tools
    ]
    print(
        f&quot;\\nConnected over protocol {self.client.protocol_version} with tools:&quot;,
        [tool.name for tool in response.tools],
    )</code></pre><p><code>StdioServerParameters</code> 描述启动服务器的命令。<code>Client</code> 根据该配置把服务器作为子进程启动，通过 stdio 通信并确定协议版本。方法返回后，<code>AsyncExitStack</code> 仍保持连接，直到 <code>cleanup</code> 将它关闭。</p><details class="mcp-en"><summary>英文对照</summary><p>\`StdioServerParameters\` describes the command that starts the server. Given one, \`Client\` launches the server as a subprocess, talks to it over stdio, and agrees a protocol version with it. The \`AsyncExitStack\` keeps the connection open after this method returns, until \`cleanup\` closes it.</p></details><h3 id="转换工具结果" tabindex="-1">转换工具结果 <a class="header-anchor" href="#转换工具结果" aria-label="Permalink to &quot;转换工具结果&quot;">​</a></h3><p>MCP 和Messages API使用不同的内容块，因此在它去Claude之前，一个工具结果必须转换。 将此函数添加到 <code>MCPClient</code> 类上：</p><details class="mcp-en"><summary>英文对照</summary><p>MCP and the Messages API use different content blocks, so a tool result has to be converted before it goes to Claude. Add this function above the \`MCPClient\` class:</p></details><p><em>python</em></p><pre><code>def tool_result_content(result: CallToolResult) -&gt; list[dict]:
    &quot;&quot;&quot;Translate an MCP tool result into content for an Anthropic tool_result.

    MCP and Anthropic content blocks differ, so each kind is converted. A kind
    the model cannot take becomes a placeholder rather than vanishing, so the
    model knows something was there.
    &quot;&quot;&quot;
    content: list[dict] = []
    for block in result.content:
        if isinstance(block, TextContent):
            content.append({&quot;type&quot;: &quot;text&quot;, &quot;text&quot;: block.text})
        elif isinstance(block, ImageContent) and block.mime_type in SUPPORTED_IMAGE_TYPES:
            content.append(
                {
                    &quot;type&quot;: &quot;image&quot;,
                    &quot;source&quot;: {&quot;type&quot;: &quot;base64&quot;, &quot;media_type&quot;: block.mime_type, &quot;data&quot;: block.data},
                }
            )
        elif isinstance(block, EmbeddedResource) and isinstance(block.resource, TextResourceContents):
            content.append({&quot;type&quot;: &quot;text&quot;, &quot;text&quot;: block.resource.text})
        else:
            content.append({&quot;type&quot;: &quot;text&quot;, &quot;text&quot;: f&quot;[unsupported result type: {block.type}]&quot;})

    content = [block for block in content if block.get(&quot;text&quot;) != &quot;&quot;]
    has_text = any(isinstance(block, TextContent) and block.text for block in result.content)
    if result.structured_content is not None and not has_text:
        content.append({&quot;type&quot;: &quot;text&quot;, &quot;text&quot;: json.dumps(result.structured_content)})

    return content</code></pre><p>文本和辅助图像被传递，文本资源成为其文本。 其它任何东西，如音频，都成为占位符。 空文本被丢弃，因为消息 API 拒绝空文本块。 如果结果有结构化的内容但没有文本，Claude会得到结构化的内容作为JSON.</p><details class="mcp-en"><summary>英文对照</summary><p>Text and supported images are passed on, and a text resource becomes its text. Anything else, such as audio, becomes a placeholder. Empty text is dropped, because the Messages API rejects empty text blocks. If a result has structured content but no text, Claude gets the structured content as JSON.</p></details><h3 id="查询处理逻辑" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在让我们加入处理查询和处理工具调用的核心功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s add the core functionality for processing queries and handling tool calls:</p></details><p><em>python</em></p><pre><code>async def process_query(self, query: str) -&gt; str:
    &quot;&quot;&quot;Process a query using Claude and available tools&quot;&quot;&quot;
    history_length = len(self.messages)
    self.messages.append({&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: query})

    final_text = []

    for turn in range(MAX_TOOL_TURNS + 1):
        response = self.anthropic.messages.create(
            model=ANTHROPIC_MODEL,
            max_tokens=MAX_TOKENS,
            system=SYSTEM_PROMPT,
            messages=self.messages,
            tools=self.tools,
        )

        if response.stop_reason == &quot;refusal&quot;:
            # Drop the refused query so a follow-up doesn&#39;t send it again.
            del self.messages[history_length:]
            final_text.append(&quot;[The model declined to answer; the query is not kept in history]&quot;)
            break

        final_text.extend(content.text for content in response.content if content.type == &quot;text&quot;)

        if response.stop_reason == &quot;max_tokens&quot;:
            final_text.append(&quot;[Reply cut off at the max_tokens limit]&quot;)
            break
        if response.stop_reason != &quot;tool_use&quot;:
            # The API rejects an empty assistant message, so an empty reply isn&#39;t kept.
            if response.content:
                self.messages.append({&quot;role&quot;: &quot;assistant&quot;, &quot;content&quot;: response.content})
            break
        if turn == MAX_TOOL_TURNS:
            final_text.append(f&quot;[Stopped after {MAX_TOOL_TURNS} tool-use turns]&quot;)
            break

        tool_results = []
        for tool_use in (content for content in response.content if content.type == &quot;tool_use&quot;):
            final_text.append(f&quot;[Calling tool {tool_use.name} with args {tool_use.input}]&quot;)
            try:
                # call_tool validates the result against the declared schema.
                result = await self.client.call_tool(tool_use.name, tool_use.input)
            except MCPError as error:
                # A rejected call is the model&#39;s mistake to correct, so it goes
                # back as a failed tool_result rather than ending the query.
                # Every tool_use still needs a matching result.
                final_text.append(f&quot;[{tool_use.name} failed: {error}]&quot;)
                tool_results.append(
                    {
                        &quot;type&quot;: &quot;tool_result&quot;,
                        &quot;tool_use_id&quot;: tool_use.id,
                        &quot;content&quot;: f&quot;Tool call {tool_use.name} failed: {error}&quot;,
                        &quot;is_error&quot;: True,
                    }
                )
                continue

            # structured_content is data the application can use directly.
            if isinstance(result.structured_content, list):
                final_text.append(f&quot;[{tool_use.name} returned {len(result.structured_content)} items]&quot;)

            tool_results.append(
                {
                    &quot;type&quot;: &quot;tool_result&quot;,
                    &quot;tool_use_id&quot;: tool_use.id,
                    &quot;content&quot;: tool_result_content(result),
                    &quot;is_error&quot;: bool(result.is_error),
                }
            )

        self.messages.append({&quot;role&quot;: &quot;assistant&quot;, &quot;content&quot;: response.content})
        self.messages.append({&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: tool_results})

    return &quot;\\n&quot;.join(final_text)</code></pre><p>方法将对话发送给Claude，并在Claude要求工具的同时循环。 每个转弯都像Claude返回时一样重播助理消息，包括思维块，并在一个用户消息中回答其全部 <code>tool_use</code> 块。 API拒绝对话两人不排队。</p><details class="mcp-en"><summary>英文对照</summary><p>The method sends the conversation to Claude and loops while Claude asks for tools. Each turn replays the assistant message exactly as Claude returned it, thinking blocks included, and answers all of its \`tool_use\` blocks in a single user message. The Messages API rejects a conversation where those two do not line up.</p></details><p><code>stop_reason</code> 说Claude为何停下来，客户处理每个案件：</p><details class="mcp-en"><summary>英文对照</summary><p>\`stop_reason\` says why Claude stopped, and the client handles each case:</p></details><ul><li><code>tool_use</code> :Claude想调用工具。 客户端运行它们并延续循环，最多为 <code>MAX_TOOL_TURNS</code> 发。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`tool_use\`: Claude wants to call tools. The client runs them and continues the loop, for up to \`MAX_TOOL_TURNS\` rounds.</p></details><ul><li><code>max_tokens</code> :答复被断。 客户端出示部分回复，表示不完整，且不保留在谈话中。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`max_tokens\`: the reply was cut off. The client shows the partial reply, says that it is incomplete, and doesn&#39;t keep it in the conversation.</p></details><ul><li><code>refusal</code> :Claude拒绝回答。 客户端如此表示，并删除对话中的查询。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`refusal\`: Claude declined to answer. The client says so, and removes the query from the conversation.</p></details><p>-其他的，通常 <code>end_turn</code> :客户端将答复视为完整。</p><details class="mcp-en"><summary>英文对照</summary><p>- Anything else, usually \`end_turn\`: the client treats the reply as complete.</p></details><p>没有这些检查，拒绝或断层答复可能看起来是空洞的答案。</p><details class="mcp-en"><summary>英文对照</summary><p>Without these checks, a refused or cut-off reply could look like an empty answer.</p></details><p>工具调用可以有两种方式失败。 如果工具本身失败， <code>call_tool</code> 返回一个结果，并设定 <code>is_error</code> 。 如果调用没有通过，例如因为服务器拒绝或连接关闭， <code>call_tool</code> 会提高一个 <code>MCPError</code> . 两者都作为失败的工具结果回到Claude，这样它就可以自我纠正，再试一次。 如果结果与工具的输出方案不匹配， <code>call_tool</code> 会引起不同的错误，从而结束查询，并显示给用户。</p><details class="mcp-en"><summary>英文对照</summary><p>A tool call can fail in two ways. If the tool itself fails, \`call_tool\` returns a result with \`is_error\` set. If the call doesn&#39;t go through, for example because the server rejects it or the connection closes, \`call_tool\` raises an \`MCPError\`. Both go back to Claude as a failed tool result, so it can correct itself and try again. If a result doesn&#39;t match the tool&#39;s output schema, \`call_tool\` raises a different error, which ends the query and is shown to the user.</p></details><h3 id="交互式聊天界面" tabindex="-1">交互式聊天界面 <a class="header-anchor" href="#交互式聊天界面" aria-label="Permalink to &quot;交互式聊天界面&quot;">​</a></h3><p>现在我们要添加聊天循环和清理功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now we&#39;ll add the chat loop and cleanup functionality:</p></details><p><em>python</em></p><pre><code>async def chat_loop(self):
    &quot;&quot;&quot;Run an interactive chat loop&quot;&quot;&quot;
    print(&quot;\\nMCP Client Started!&quot;)
    print(&quot;Type your queries, &#39;clear&#39; to forget the conversation, or &#39;quit&#39; to exit.&quot;)

    while True:
        # input() blocks, so keep it off the event loop.
        try:
            query = (await asyncio.to_thread(input, &quot;\\nQuery: &quot;)).strip()
        except EOFError:
            break

        if query.lower() == &quot;quit&quot;:
            break
        if not query:
            continue
        if query.lower() == &quot;clear&quot;:
            self.messages.clear()
            print(&quot;\\nConversation cleared.&quot;)
            continue

        history_length = len(self.messages)
        try:
            response = await self.process_query(query)
            print(&quot;\\n&quot; + response)
        except Exception as e:
            # Drop the failed query so a follow-up doesn&#39;t send it again.
            del self.messages[history_length:]
            print(f&quot;\\nError: {str(e)}&quot;)</code></pre><p><em>python</em></p><pre><code>async def cleanup(self):
    &quot;&quot;&quot;Clean up resources&quot;&quot;&quot;
    await self.exit_stack.aclose()</code></pre><p><code>input()</code> 块，所以它运行在工作进程的线上。 这使得事件循环在您输入时可以自由服务连接。</p><details class="mcp-en"><summary>英文对照</summary><p>\`input()\` blocks, so it runs on a worker thread. That keeps the event loop free to service the connection while you type.</p></details><h3 id="主要入口" tabindex="-1">主要入口 <a class="header-anchor" href="#主要入口" aria-label="Permalink to &quot;主要入口&quot;">​</a></h3><p>最后，我们补充一下主要执行逻辑，课外：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, we&#39;ll add the main execution logic, outside the class:</p></details><p><em>python</em></p><pre><code>async def main():
    if len(sys.argv) &lt; 2:
        print(&quot;Usage: uv run client.py &lt;server_command&gt; [args...]&quot;, file=sys.stderr)
        sys.exit(1)

    client = MCPClient()
    try:
        await client.connect_to_server(sys.argv[1:])

        # Check if we have a valid API key to continue
        api_key = os.getenv(&quot;ANTHROPIC_API_KEY&quot;)
        if not api_key:
            print(&quot;\\nNo ANTHROPIC_API_KEY found. To query these tools with Claude, set your API key:&quot;)
            print(&quot;  export ANTHROPIC_API_KEY=your-api-key-here&quot;)
            return

        await client.chat_loop()
    finally:
        await client.cleanup()


if __name__ == &quot;__main__&quot;:
    # Ctrl-C exits at once; otherwise Python waits for the thread blocked in input().
    signal.signal(signal.SIGINT, signal.SIG_DFL)
    asyncio.run(main())</code></pre><p>没有API密钥，客户端仍然连接并列出服务器的工具，这样就可以先检查连接。</p><details class="mcp-en"><summary>英文对照</summary><p>Without an API key, the client still connects and lists the server&#39;s tools, so you can check the connection first.</p></details><p>您可以在这里找到完整的文件 <code>client.py</code> 。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-python/client.py" target="_blank" rel="noreferrer">here</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete \`client.py\` file here.</p></details><h2 id="关键组件详解" tabindex="-1">关键组件详解 <a class="header-anchor" href="#关键组件详解" aria-label="Permalink to &quot;关键组件详解&quot;">​</a></h2><h3 id="_1-客户端初始化" tabindex="-1">1. 客户端初始化 <a class="header-anchor" href="#_1-客户端初始化" aria-label="Permalink to &quot;1. 客户端初始化&quot;">​</a></h3><ul><li><code>MCPClient</code> 班级持有连接，工具列表和对话</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`MCPClient\` class holds the connection, the tool list and the conversation</p></details><ul><li>Anthropic客户端只有在最初需要时才会创建，因此 MCP 连接在没有API密钥的情况下工作</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The Anthropic client is created only when it is first needed, so the MCP connection works without an API key</p></details><h3 id="_2-服务器连接" tabindex="-1">2. 服务器连接 <a class="header-anchor" href="#_2-服务器连接" aria-label="Permalink to &quot;2. 服务器连接&quot;">​</a></h3><ul><li>接受启动 stdio 服务器的任何命令，并接受其参数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Accepts any command that starts a stdio server, with its arguments</p></details><ul><li>启动服务器作为子进程</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Launches the server as a subprocess</p></details><ul><li>使用双方支持的最新协议版本，回到 <code>2025-11-25</code> 对旧服务器的握手</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses the newest protocol version that both sides support, falling back to the \`2025-11-25\` handshake for older servers</p></details><ul><li>打开连接后列出可用的工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Lists the available tools once the connection is open</p></details><h3 id="_3-查询处理" tabindex="-1">3. 查询处理 <a class="header-anchor" href="#_3-查询处理" aria-label="Permalink to &quot;3. 查询处理&quot;">​</a></h3><ul><li>继续谈话，所以后续问题的工作</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Keeps the conversation, so follow-up questions work</p></details><ul><li>运行每个工具调用一个转弯，然后回答他们全部在一个消息中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Runs every tool call of a turn, then answers them all in one message</p></details><ul><li>继续循环，而Claude要求工具，直到 <code>MAX_TOOL_TURNS</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Keeps looping while Claude asks for tools, up to \`MAX_TOOL_TURNS\`</p></details><ul><li>检查 <code>stop_reason</code> 报告停产和拒绝答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Checks \`stop_reason\` to report cut-off and refused replies</p></details><h3 id="_4-交互式接口" tabindex="-1">4. 交互式接口 <a class="header-anchor" href="#_4-交互式接口" aria-label="Permalink to &quot;4. 交互式接口&quot;">​</a></h3><ul><li>提供简单的命令行接口</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provides a simple command-line interface</p></details><ul><li><code>clear</code> 开始新的对话， <code>quit</code> 退出</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`clear\` starts a new conversation, and \`quit\` exits</p></details><ul><li>报告失败的查询而不结束会话</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- A failing query is reported without ending the session</p></details><h3 id="_5-资源管理" tabindex="-1">5. 资源管理 <a class="header-anchor" href="#_5-资源管理" aria-label="Permalink to &quot;5. 资源管理&quot;">​</a></h3><ul><li><code>cleanup</code> 关闭连接并关闭服务器子进程</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`cleanup\` closes the connection and shuts the server subprocess down</p></details><ul><li><code>main</code> 在一个 <code>finally</code> 块中调用，所以它也运行在错误之后</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`main\` calls it in a \`finally\` block, so it also runs after an error</p></details><ul><li>Ctrl -C立刻阻止客户</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Ctrl-C stops the client at once</p></details><h2 id="常见定制项" tabindex="-1">常见定制项 <a class="header-anchor" href="#常见定制项" aria-label="Permalink to &quot;常见定制项&quot;">​</a></h2><ol><li>工具处理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Tool Handling</p></details><ul><li>修改 <code>process_query()</code> 处理特定工具类型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Modify \`process_query()\` to handle specific tool types</p></details><ul><li>调整 <code>MAX_TOOL_TURNS</code> ，允许每次查询多或少轮工具调用</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Adjust \`MAX_TOOL_TURNS\` to allow more or fewer rounds of tool calls per query</p></details><ul><li>添加工具调用时的自定义错误处理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add custom error handling for tool calls</p></details><ul><li>实施针对具体工具的响应格式</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement tool-specific response formatting</p></details><ol start="2"><li>响应处理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Response Processing</p></details><ul><li>定制工具结果格式化方法</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Customize how tool results are formatted</p></details><ul><li>添加响应过滤或转换</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add response filtering or transformation</p></details><ul><li>实施自定义记录</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement custom logging</p></details><ol start="3"><li>用户界面</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. User Interface</p></details><ul><li>添加图形用户界面或网络界面</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add a GUI or web interface</p></details><ul><li>执行丰富的控制台输出</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement rich console output</p></details><ul><li>添加命令历史或自动补全</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add command history or auto-completion</p></details><h2 id="运行客户端" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>要运行客户端，请通过启动服务器的命令：</p><details class="mcp-en"><summary>英文对照</summary><p>To run your client, pass it the command that starts the server:</p></details><p><em>bash</em></p><pre><code>uv run client.py uv --directory /path/to/server run server.py # Python server
uv run client.py node /path/to/build/index.js # Node.js server</code></pre><p><strong>说明</strong></p><p>如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： <code>uv run client.py uv --directory .../quickstart-resources/weather-server-python run weather.py</code></p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-python" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, your command might look something like this: \`uv run client.py uv --directory .../quickstart-resources/weather-server-python run weather.py\`</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>启动服务器并连接到它</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Start the server and connect to it</p></details><ol start="2"><li>列出可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><p>以下是一个实例，说明如果连接到服务器上的天气服务器，它应该是什么样子：快速启动：</p><details class="mcp-en"><summary>英文对照</summary><p>Here&#39;s an example of what it should look like if connected to the weather server from the server quickstart:</p></details><p><img src="`+t+`" alt="示意图"></p><h2 id="工作原理" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>当您提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details><ol><li>客户端在谈话中添加了您的查询</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client adds your query to the conversation</p></details><ol start="2"><li>谈话连同工具描述一起送到Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. The conversation is sent to Claude along with the tool descriptions</p></details><ol start="3"><li>Claude决定使用哪些工具(如果有的话)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details><ol start="4"><li>客户端通过服务器执行任何请求的工具调用</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details><ol start="5"><li>结果被送回Claude，步骤3到5重复，而Claude不断要求工具，直到 <code>MAX_TOOL_TURNS</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude, and steps 3 to 5 repeat while Claude keeps asking for tools, up to \`MAX_TOOL_TURNS\`</p></details><ol start="6"><li>Claude给出了自然语言的响应</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details><ol start="7"><li>反应会显示给你</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details><h2 id="最佳实践" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>检查 <code>result.is_error</code> ，因为一个失败的工具返回一个结果而不是提高</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Check \`result.is_error\`, because a failing tool returns a result rather than raising</p></details><ul><li>检查 <code>stop_reason</code> ，所以断句或拒绝答复不会被误认为是完整的</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Check \`stop_reason\`, so a cut-off or refused reply is not mistaken for a complete one</p></details><ul><li>保持工具循环封顶，这样一个永远无法解决的查询仍然返回</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Keep the tool loop capped so a query that never settles still returns</p></details><ul><li>提供有意义的错误信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details><ul><li>处理连接问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details><ol start="2"><li>资源管理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Resource Management</p></details><ul><li>总是关闭连接，例如在 <code>finally</code> 块中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Always close the connection, for example in a \`finally\` block</p></details><p>-只要需要服务器就打开</p><details class="mcp-en"><summary>英文对照</summary><p>- Keep it open for as long as you need the server</p></details><ul><li>处理服务器断开</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handle server disconnections</p></details><ol start="3"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Security</p></details><ul><li>安全存储 API 密钥 <code>.env</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in \`.env\`</p></details><ul><li>验证服务器的响应</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate server responses</p></details><ul><li>工具权限要小心</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with tool permissions</p></details><ol start="4"><li>工具名称</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Tool Names</p></details><ul><li>工具名称可按此处指定的格式验证</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/tools.html">工具（Tools）</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Tool names can be validated according to the format specified here</p></details><p>-如果工具名称符合指定格式，则不应失败 MCP 客户端的验证</p><details class="mcp-en"><summary>英文对照</summary><p>- If a tool name conforms to the specified format, it should not fail validation by an MCP client</p></details><h2 id="排查问题" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器命令问题" tabindex="-1">服务器命令问题 <a class="header-anchor" href="#服务器命令问题" aria-label="Permalink to &quot;服务器命令问题&quot;">​</a></h3><ul><li>自己运行服务器命令，检查它是否启动</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Run the server command on its own first, to check that it starts</p></details><p>-如果相对路径不起作用，使用绝对路径</p><details class="mcp-en"><summary>英文对照</summary><p>- Use absolute paths if relative paths aren&#39;t working</p></details><p>-对于一个 Python 是一个 <code>uv</code> 项目的服务器，使用 <code>uv --directory &lt;folder&gt; run &lt;file&gt;</code> ，使其运行时具有自己的依赖性</p><details class="mcp-en"><summary>英文对照</summary><p>- For a Python server that is a \`uv\` project, use \`uv --directory &lt;folder&gt; run &lt;file&gt;\`, so that it runs with its own dependencies</p></details><p>-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)</p><details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\\\) in the path</p></details><p>正确使用的实例：</p><details class="mcp-en"><summary>英文对照</summary><p>Example of correct usage:</p></details><p><em>bash</em></p><pre><code># Relative path
uv run client.py uv --directory ./weather run weather.py

# Absolute path
uv run client.py uv --directory /Users/username/projects/weather run weather.py

# Windows path (either format works)
uv run client.py uv --directory C:/projects/weather run weather.py
uv run client.py uv --directory C:\\\\projects\\\\weather run weather.py</code></pre><h3 id="反应时间" tabindex="-1">反应时间 <a class="header-anchor" href="#反应时间" aria-label="Permalink to &quot;反应时间&quot;">​</a></h3><ul><li>第一次反应可能要30秒才能回来</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details><p>-这是正常的，而且发生的时候：</p><details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details><ul><li>服务器初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details><ul><li>Claude处理查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details><ul><li>工具正在执行中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details><p>-随后的反应通常更快</p><details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details><p>-在最初等待期间不要打断这一过程</p><details class="mcp-en"><summary>英文对照</summary><p>- Don&#39;t interrupt the process during this initial waiting period</p></details><h3 id="常见错误消息" tabindex="-1">常见错误消息 <a class="header-anchor" href="#常见错误消息" aria-label="Permalink to &quot;常见错误消息&quot;">​</a></h3><p>若见：</p><details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details><ul><li><code>FileNotFoundError</code> :确保命令( <code>uv</code> , <code>node</code> )可用。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`FileNotFoundError\`: Ensure the command (\`uv\`, \`node\`) is available</p></details><ul><li><code>Connection closed</code> :检查您的服务器路径，并直接运行服务器命令，以查看是否启动</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Connection closed\`: Check your server path, and run the server command directly to see whether it starts</p></details><ul><li><code>Tool execution failed</code> :验证工具所需的环境变量已设定</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool execution failed\`: Verify the tool&#39;s required environment variables are set</p></details><ul><li><code>Timeout error</code> :考虑在 <code>Client</code> 上提高 <code>read_timeout_seconds</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Timeout error\`: Consider raising \`read_timeout_seconds\` on the \`Client\`</p></details><h4 id="typescript" tabindex="-1">TypeScript <a class="header-anchor" href="#typescript" aria-label="Permalink to &quot;TypeScript&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-typescript" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-1" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-1" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>一台运行 macOS、Windows 或 Linux 的计算机。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- macOS, Windows, or Linux computer</p></details><ul><li>安装20个或以上的节点</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Node.js 20 or higher installed</p></details><ul><li>安装最新版本的 <code>npm</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Latest version of \`npm\` installed</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><h2 id="配置开发环境-1" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-1" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，让我们创造和建立我们的项目：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s create and set up our project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create project directory
mkdir mcp-client-typescript
cd mcp-client-typescript

# Initialize npm project
npm init -y

# Install dependencies
npm install @anthropic-ai/sdk @modelcontextprotocol/client dotenv

# Install dev dependencies
npm install -D @types/node typescript

# Create source file
touch index.ts</code></pre><p><em>powershell Windows</em></p><pre><code># Create project directory
md mcp-client-typescript
cd mcp-client-typescript

# Initialize npm project
npm init -y

# Install dependencies
npm install @anthropic-ai/sdk @modelcontextprotocol/client dotenv

# Install dev dependencies
npm install -D @types/node typescript

# Create source file
new-item index.ts</code></pre><p>更新您的 <code>package.json</code> 设置 <code>type: &quot;module&quot;</code> 和一个构建脚本：</p><details class="mcp-en"><summary>英文对照</summary><p>Update your \`package.json\` to set \`type: &quot;module&quot;\` and a build script:</p></details><p><em>json package.json</em></p><pre><code>{
  &quot;type&quot;: &quot;module&quot;,
  &quot;scripts&quot;: {
    &quot;build&quot;: &quot;tsc &amp;&amp; node -e \\&quot;require(&#39;fs&#39;).chmodSync(&#39;build/index.js&#39;, &#39;755&#39;)\\&quot;&quot;
  }
}</code></pre><p>在您的工程根中创建一个 <code>tsconfig.json</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`tsconfig.json\` in the root of your project:</p></details><p><em>json tsconfig.json</em></p><pre><code>{
  &quot;compilerOptions&quot;: {
    &quot;target&quot;: &quot;ES2022&quot;,
    &quot;module&quot;: &quot;Node16&quot;,
    &quot;moduleResolution&quot;: &quot;Node16&quot;,
    &quot;types&quot;: [&quot;node&quot;],
    &quot;outDir&quot;: &quot;./build&quot;,
    &quot;rootDir&quot;: &quot;./&quot;,
    &quot;strict&quot;: true,
    &quot;esModuleInterop&quot;: true,
    &quot;skipLibCheck&quot;: true,
    &quot;forceConsistentCasingInFileNames&quot;: true
  },
  &quot;include&quot;: [&quot;index.ts&quot;],
  &quot;exclude&quot;: [&quot;node_modules&quot;]
}</code></pre><h2 id="配置-api-密钥-1" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-1" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要从 Claude Console 获取 Anthropic API 密钥。</p><p><a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noreferrer">Claude Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Claude Console.</p></details><p>创建 <code>.env</code> 文件存放密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`.env\` file to store it:</p></details><p><em>bash</em></p><pre><code>echo &quot;ANTHROPIC_API_KEY=&lt;your key here&gt;&quot; &gt; .env</code></pre><p>把 <code>.env</code> 加到 <code>.gitignore</code> 中。</p><details class="mcp-en"><summary>英文对照</summary><p>Add \`.env\` to your \`.gitignore\`:</p></details><p><em>bash</em></p><pre><code>echo &quot;.env&quot; &gt;&gt; .gitignore</code></pre><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端-1" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-1" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="客户端基本结构-1" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构-1" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>首先，让我们建立进口，并在 <code>index.ts</code> 中创建基本的客户类：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s set up our imports and create the basic client class in \`index.ts\`:</p></details><p><em>typescript</em></p><pre><code>import { Anthropic } from &quot;@anthropic-ai/sdk&quot;;
import {
  ContentBlockParam,
  MessageParam,
  Tool,
  ToolResultBlockParam,
  ToolUseBlock,
} from &quot;@anthropic-ai/sdk/resources/messages/messages.mjs&quot;;
import { Client } from &quot;@modelcontextprotocol/client&quot;;
import { StdioClientTransport } from &quot;@modelcontextprotocol/client/stdio&quot;;
import readline from &quot;readline/promises&quot;;
import dotenv from &quot;dotenv&quot;;

dotenv.config();

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
if (!ANTHROPIC_API_KEY) {
  throw new Error(&quot;ANTHROPIC_API_KEY is not set&quot;);
}

const MODEL = &quot;claude-haiku-5-5&quot;;
// The model thinks adaptively unless told otherwise, and max_tokens caps
// thinking plus the reply, so leave room for both.
const MAX_TOKENS = 10000;
const MAX_TOOL_TURNS = 10;

class MCPClient {
  private mcp: Client;
  private anthropic: Anthropic;
  private transport: StdioClientTransport | null = null;
  private tools: Tool[] = [];

  constructor() {
    this.anthropic = new Anthropic({
      apiKey: ANTHROPIC_API_KEY,
    });
    // &#39;auto&#39; probes server/discover, falling back to the 2025-11-25 handshake.
    // The SDK&#39;s default is &#39;legacy&#39;.
    this.mcp = new Client(
      { name: &quot;mcp-client-cli&quot;, version: &quot;1.0.0&quot; },
      { versionNegotiation: { mode: &quot;auto&quot; } },
    );
  }
  // methods will go here
}</code></pre><h3 id="管理服务器连接-1" tabindex="-1">管理服务器连接 <a class="header-anchor" href="#管理服务器连接-1" aria-label="Permalink to &quot;管理服务器连接&quot;">​</a></h3><p>接下来，我们将实施连接到一个 MCP 服务器的方法：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, we&#39;ll implement the method to connect to an MCP server:</p></details><p><em>typescript</em></p><pre><code>async connectToServer(serverScriptPath: string) {
  try {
    const isJs = serverScriptPath.endsWith(&quot;.js&quot;);
    const isPy = serverScriptPath.endsWith(&quot;.py&quot;);
    if (!isJs &amp;&amp; !isPy) {
      throw new Error(&quot;Server script must be a .js or .py file&quot;);
    }
    const command = isPy
      ? process.platform === &quot;win32&quot;
        ? &quot;python&quot;
        : &quot;python3&quot;
      : process.execPath;

    this.transport = new StdioClientTransport({
      command,
      args: [serverScriptPath],
    });
    await this.mcp.connect(this.transport);

    const toolsResult = await this.mcp.listTools();
    this.tools = toolsResult.tools.map((tool) =&gt; {
      return {
        name: tool.name,
        description: tool.description,
        input_schema: tool.inputSchema,
      };
    });
    console.log(
      &quot;Connected to server with tools:&quot;,
      this.tools.map(({ name }) =&gt; name)
    );
  } catch (e) {
    console.log(&quot;Failed to connect to MCP server: &quot;, e);
    throw e;
  }
}</code></pre><h3 id="查询处理逻辑-1" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑-1" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在让我们加入处理查询和处理工具调用的核心功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s add the core functionality for processing queries and handling tool calls:</p></details><p><em>typescript</em></p><pre><code>async processQuery(query: string) {
  const messages: MessageParam[] = [
    {
      role: &quot;user&quot;,
      content: query,
    },
  ];

  let response = await this.anthropic.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    messages,
    tools: this.tools,
  });

  const finalText: string[] = [];

  for (let turn = 0; turn &lt; MAX_TOOL_TURNS; turn++) {
    const toolUses: ToolUseBlock[] = [];

    for (const block of response.content) {
      if (block.type === &quot;text&quot;) {
        finalText.push(block.text);
      } else if (block.type === &quot;tool_use&quot;) {
        toolUses.push(block);
      }
    }

    if (toolUses.length === 0) {
      return finalText.join(&quot;\\n&quot;);
    }

    const toolResults: ToolResultBlockParam[] = [];
    for (const toolUse of toolUses) {
      const toolArgs = toolUse.input as { [x: string]: unknown } | undefined;
      finalText.push(
        \`[Calling tool \${toolUse.name} with args \${JSON.stringify(toolArgs)}]\`
      );

      const result = await this.mcp.callTool({
        name: toolUse.name,
        arguments: toolArgs,
      });

      toolResults.push({
        type: &quot;tool_result&quot;,
        tool_use_id: toolUse.id,
        content: result.content
          .filter((block) =&gt; block.type === &quot;text&quot;)
          .map((block) =&gt; block.text)
          .join(&quot;\\n&quot;),
        is_error: result.isError === true,
      });
    }

    messages.push({
      role: &quot;assistant&quot;,
      content: response.content as unknown as ContentBlockParam[],
    });
    messages.push({ role: &quot;user&quot;, content: toolResults });

    response = await this.anthropic.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages,
      tools: this.tools,
    });
  }

  // The turn cap was hit. Keep the last response&#39;s text. If it asked for
  // more tools, say they were not run.
  let wantsTools = false;
  for (const block of response.content) {
    if (block.type === &quot;text&quot;) {
      finalText.push(block.text);
    } else if (block.type === &quot;tool_use&quot;) {
      wantsTools = true;
    }
  }
  if (wantsTools) {
    finalText.push(\`[Stopped after \${MAX_TOOL_TURNS} tool-use turns]\`);
  }
  return finalText.join(&quot;\\n&quot;);
}</code></pre><p>每个转弯在调用服务器前收集每个 <code>tool_use</code> 块，然后将整个助手按返回时(包括思维块)向后发送，然后一个用户消息每个调用时会持有一个 <code>tool_result</code> 块。 <code>callTool</code> 返回一个 <code>CallToolResult</code> ，其 <code>content</code> 是块列表，这就是为什么代码在读 <code>.text</code> 前缩窄为 <code>text</code> 块的原因。 失败的工具不会扔到这里：它用 <code>isError</code> 设定来回答，然后将国旗传到 <code>is_error</code> ，让Claude读到信息，尝试其他的东西。 每一份请求都携带 <code>tools</code> ，因此Claude可以不停地调用工具直到得到答案，最多可以有 <code>MAX_TOOL_TURNS</code> 发。</p><details class="mcp-en"><summary>英文对照</summary><p>Each turn collects every \`tool_use\` block before calling the server, then sends the whole assistant turn back as returned (thinking blocks included) followed by one user message holding a \`tool_result\` block per call. \`callTool\` returns a \`CallToolResult\` whose \`content\` is a list of blocks, which is why the code narrows to \`text\` blocks before reading \`.text\`. A tool that fails does not throw here: it answers with \`isError\` set, and passing that flag on as \`is_error\` lets Claude read the message and try something else. Every request carries \`tools\`, so Claude can keep calling tools until it has an answer, up to \`MAX_TOOL_TURNS\` rounds.</p></details><h3 id="交互式聊天界面-1" tabindex="-1">交互式聊天界面 <a class="header-anchor" href="#交互式聊天界面-1" aria-label="Permalink to &quot;交互式聊天界面&quot;">​</a></h3><p>现在我们要添加聊天循环和清理功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now we&#39;ll add the chat loop and cleanup functionality:</p></details><p><em>typescript</em></p><pre><code>async chatLoop() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  // rl.question() doesn&#39;t reject on stdin EOF on its own. Wire its close
  // event to an AbortSignal so EOF (Ctrl-D) and SIGINT both unblock it.
  const ac = new AbortController();
  const onClose = () =&gt; ac.abort();
  rl.on(&quot;close&quot;, onClose);
  const onSigint = () =&gt; rl.close();
  process.once(&quot;SIGINT&quot;, onSigint);

  try {
    console.log(&quot;\\nMCP Client Started!&quot;);
    console.log(&quot;Type your queries or &#39;quit&#39; to exit.&quot;);

    while (true) {
      let message: string;
      try {
        message = await rl.question(&quot;\\nQuery: &quot;, { signal: ac.signal });
      } catch {
        break;
      }

      if (message.toLowerCase() === &quot;quit&quot;) {
        break;
      }
      const response = await this.processQuery(message);
      console.log(&quot;\\n&quot; + response);
    }
  } finally {
    process.off(&quot;SIGINT&quot;, onSigint);
    rl.off(&quot;close&quot;, onClose);
    rl.close();
  }
}

async cleanup() {
  await this.mcp.close();
}</code></pre><p>关闭stdin(Ctrl-D)或按下 Ctrl-C 中止待决 <code>rl.question()</code> 并断开循环，所以客户端到达 <code>cleanup()</code> ，并带有状态 0 退出，而不是以 <code>ERR_USE_AFTER_CLOSE</code> 失败。</p><details class="mcp-en"><summary>英文对照</summary><p>Closing stdin (Ctrl-D) or pressing Ctrl-C aborts the pending \`rl.question()\` and breaks out of the loop, so the client reaches \`cleanup()\` and exits with status 0 instead of failing with \`ERR_USE_AFTER_CLOSE\`.</p></details><h3 id="主要入口-1" tabindex="-1">主要入口 <a class="header-anchor" href="#主要入口-1" aria-label="Permalink to &quot;主要入口&quot;">​</a></h3><p>最后，我们补充主要执行逻辑：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, we&#39;ll add the main execution logic:</p></details><p><em>typescript</em></p><pre><code>async function main() {
  if (process.argv.length &lt; 3) {
    console.log(&quot;Usage: node build/index.js &lt;path_to_server_script&gt;&quot;);
    return;
  }
  const mcpClient = new MCPClient();
  try {
    await mcpClient.connectToServer(process.argv[2]);
    await mcpClient.chatLoop();
  } catch (e) {
    console.error(&quot;Error:&quot;, e);
    await mcpClient.cleanup();
    process.exit(1);
  } finally {
    await mcpClient.cleanup();
    process.exit(0);
  }
}

main();</code></pre><h2 id="运行客户端-1" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端-1" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>用任何 MCP 服务器运行客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details><p><em>bash</em></p><pre><code># Build TypeScript
npm run build

# Run the client
node build/index.js path/to/server.py # python server
node build/index.js path/to/build/index.js # node server</code></pre><p><strong>说明</strong></p><p>如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： <code>node build/index.js .../quickstart-resources/weather-server-typescript/build/index.js</code></p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-typescript" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, your command might look something like this: \`node build/index.js .../quickstart-resources/weather-server-typescript/build/index.js\`</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>连接到指定的服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details><ol start="2"><li>列出可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><h2 id="工作原理-1" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理-1" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>当您提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details><ol><li>客户端从服务器获取可用的工具列表</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details><ol start="2"><li>您的查询随工具描述一起发送给 Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details><ol start="3"><li>Claude决定使用哪些工具(如果有的话)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details><ol start="4"><li>客户端通过服务器执行每个请求的工具调用</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The client executes every requested tool call through the server</p></details><ol start="5"><li>助手转身，所有工具结果都回Claude，一次请求，工具再次附着</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. The assistant turn and all tool results go back to Claude in one request, with the tools attached again</p></details><ol start="6"><li>Claude要么请求更多的工具(循环允许最多 <code>MAX_TOOL_TURNS</code> 个回合)，要么提供自然语言响应</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Claude either requests more tools (the loop allows up to \`MAX_TOOL_TURNS\` rounds) or provides a natural language response</p></details><ol start="7"><li>反应会显示给你</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details><h2 id="最佳实践-1" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-1" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>使用 TypeScript 的类型系统来更好地检测错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use TypeScript&#39;s type system for better error detection</p></details><ul><li>检查 <code>result.isError</code> 而不是期待一个失败的工具扔出</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Check \`result.isError\` rather than expecting a failing tool to throw</p></details><ul><li>提供有意义的错误信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details><ul><li>处理连接问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details><ol start="2"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Security</p></details><ul><li>安全存储 API 密钥 <code>.env</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in \`.env\`</p></details><ul><li>验证服务器的响应</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate server responses</p></details><ul><li>工具权限要小心</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with tool permissions</p></details><h2 id="排查问题-1" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题-1" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器路径问题" tabindex="-1">服务器路径问题 <a class="header-anchor" href="#服务器路径问题" aria-label="Permalink to &quot;服务器路径问题&quot;">​</a></h3><ul><li>双检查您服务器脚本的路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details><p>-如果相对路径不起作用，则使用绝对路径</p><details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn&#39;t working</p></details><p>-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)</p><details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\\\) in the path</p></details><ul><li>验证服务器文件有正确的扩展名(.js for Node.js或。py for Python )</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.js for Node.js or .py for Python)</p></details><p>正确路径使用示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details><p><em>bash</em></p><pre><code># Relative path
node build/index.js ./server/build/index.js

# Absolute path
node build/index.js /Users/username/projects/mcp-server/build/index.js

# Windows path (either format works)
node build/index.js C:/projects/mcp-server/build/index.js
node build/index.js C:\\\\projects\\\\mcp-server\\\\build\\\\index.js</code></pre><h3 id="反应时间-1" tabindex="-1">反应时间 <a class="header-anchor" href="#反应时间-1" aria-label="Permalink to &quot;反应时间&quot;">​</a></h3><ul><li>第一次反应可能要30秒才能回来</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details><p>-这是正常的，而且发生的时候：</p><details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details><ul><li>服务器初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details><ul><li>Claude处理查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details><ul><li>工具正在执行中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details><p>-随后的反应通常更快</p><details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details><p>-在最初等待期间不要打断这一过程</p><details class="mcp-en"><summary>英文对照</summary><p>- Don&#39;t interrupt the process during this initial waiting period</p></details><h3 id="常见错误消息-1" tabindex="-1">常见错误消息 <a class="header-anchor" href="#常见错误消息-1" aria-label="Permalink to &quot;常见错误消息&quot;">​</a></h3><p>若见：</p><details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details><ul><li><code>Error: Cannot find module</code> :检查您的构建文件夹并确保 TypeScript 汇编成功</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Error: Cannot find module\`: Check your build folder and ensure TypeScript compilation succeeded</p></details><ul><li><code>Connection closed</code> :检查您的服务器路径，并直接运行服务器命令，以查看是否启动</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Connection closed\`: Check your server path, and run the server command directly to see whether it starts</p></details><ul><li><code>Tool execution failed</code> :验证工具所需的环境变量已设定</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool execution failed\`: Verify the tool&#39;s required environment variables are set</p></details><ul><li><code>ANTHROPIC_API_KEY is not set</code> :检查您的。env文件和环境变量</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`ANTHROPIC_API_KEY is not set\`: Check your .env file and environment variables</p></details><ul><li><code>TypeError</code> :确保您使用正确的类型来进行工具参数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`TypeError\`: Ensure you&#39;re using the correct types for tool arguments</p></details><ul><li><code>BadRequestError</code> :确保您有足够的信用额度访问 Anthropic API</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`BadRequestError\`: Ensure you have enough credits to access the Anthropic API</p></details><h4 id="java" tabindex="-1">Java <a class="header-anchor" href="#java" aria-label="Permalink to &quot;Java&quot;">​</a></h4><p><strong>说明</strong></p><p>这个客户端使用 MCP 协议版本 2025-11-25 ，由Java SDK的最新稳定发布支持。 它连接到接受该版本的服务器，但不能连接到只接受 2026-07-28 的服务器。 见向后兼容性。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/versioning.html">版本选择与向后兼容</a></p><details class="mcp-en"><summary>英文对照</summary><p>This client uses MCP protocol version 2025-11-25, as supported by the latest stable release of the Java SDK. It connects to servers that accept that version, but not to servers that accept only 2026-07-28. See backward compatibility.</p></details><p><strong>说明</strong></p><p>这是基于Spring AI MCP 的快速启动演示。自动配置和启动启动器。 要学习如何手动创建同步和async MCP 客户端，请查阅Java SDK客户端文档。</p><p><a href="https://java.sdk.modelcontextprotocol.io/" target="_blank" rel="noreferrer">Java SDK Client</a></p><details class="mcp-en"><summary>英文对照</summary><p>This is a quickstart demo based on Spring AI MCP auto-configuration and boot starters. To learn how to create sync and async MCP Clients manually, consult the Java SDK Client documentation.</p></details><p>这个例子说明了如何构建一个交互式聊天器，将Spring AI的 模型上下文协议 ( MCP )与勇敢搜索 MCP 服务器结合。 该应用程序创建了一个对话界面，由Anthropic的Claude AI模型提供动力，可以通过Brave Search进行互联网搜索，使得自然语言与实时网络数据互动成为可能。 您可以在此找到此教程的完整代码。</p><p><a href="https://github.com/modelcontextprotocol/servers-archived/tree/main/src/brave-search" target="_blank" rel="noreferrer">Brave Search MCP Server</a> · <a href="https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/web-search/brave-chatbot" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>This example demonstrates how to build an interactive chatbot that combines Spring AI&#39;s Model Context Protocol (MCP) with the Brave Search MCP Server. The application creates a conversational interface powered by Anthropic&#39;s Claude AI model that can perform internet searches through Brave Search, enabling natural language interactions with real-time web data. You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-2" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-2" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>Java17级或以上</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Java 17 or higher</p></details><p>-马文3.6+</p><details class="mcp-en"><summary>英文对照</summary><p>- Maven 3.6+</p></details><ul><li><p>npm</p></li><li><p>API 自动键(克洛德)</p></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><ul><li>勇敢的搜索 API 密钥</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Brave Search API key</p></details><h2 id="配置开发环境-2" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-2" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><ol><li>安装 npm，包括 <code>npx</code> 。</li></ol><p><a href="https://docs.npmjs.com/downloading-and-installing-node-js-and-npm" target="_blank" rel="noreferrer">npm</a></p><details class="mcp-en"><summary>英文对照</summary><p>1. Install npm, which includes \`npx\`.</p></details><ol start="2"><li>清除仓库：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Clone the repository:</p></details><p><em>bash</em></p><pre><code>git clone https://github.com/spring-projects/spring-ai-examples.git
cd spring-ai-examples/model-context-protocol/web-search/brave-chatbot</code></pre><ol start="3"><li>设置您的 API 密钥：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Set up your API keys:</p></details><p><em>bash</em></p><pre><code>export ANTHROPIC_API_KEY=&#39;your-anthropic-api-key-here&#39;
export BRAVE_API_KEY=&#39;your-brave-api-key-here&#39;</code></pre><ol start="4"><li>构建应用程序：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Build the application:</p></details><p><em>bash</em></p><pre><code>./mvnw clean install</code></pre><ol start="5"><li>使用 Maven 运行应用程序：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Run the application using Maven:</p></details><p><em>bash</em></p><pre><code>./mvnw spring-boot:run</code></pre><p><strong>警告</strong></p><p>确保你的 <code>ANTHROPIC_API_KEY</code> 和 <code>BRAVE_API_KEY</code> 钥匙的安全!</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` and \`BRAVE_API_KEY\` keys secure!</p></details><h2 id="工作原理-2" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理-2" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>该应用程序通过多个组件将Spring AI与勇者搜索 MCP 服务器整合：</p><details class="mcp-en"><summary>英文对照</summary><p>The application integrates Spring AI with the Brave Search MCP server through several components:</p></details><h3 id="mcp-客户端配置" tabindex="-1">MCP 客户端配置 <a class="header-anchor" href="#mcp-客户端配置" aria-label="Permalink to &quot;MCP 客户端配置&quot;">​</a></h3><ol><li>需要的 pom.xml 依赖性：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Required dependencies in pom.xml:</p></details><p><em>xml</em></p><pre><code>&lt;dependency&gt;
    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;
    &lt;artifactId&gt;spring-ai-starter-mcp-client&lt;/artifactId&gt;
&lt;/dependency&gt;
&lt;dependency&gt;
    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;
    &lt;artifactId&gt;spring-ai-starter-model-anthropic&lt;/artifactId&gt;
&lt;/dependency&gt;</code></pre><ol start="2"><li>应用程序属性( application. yml):</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Application properties (application.yml):</p></details><p><em>yml</em></p><pre><code>spring:
  ai:
    mcp:
      client:
        enabled: true
        name: brave-search-client
        version: 1.0.0
        type: SYNC
        request-timeout: 20s
        stdio:
          servers-configuration: classpath:/mcp-servers-config.json
        toolcallback:
          enabled: true
    anthropic:
      api-key: \${ANTHROPIC_API_KEY}</code></pre><p>这激活了 <code>spring-ai-starter-mcp-client</code> ，以根据提供的服务器配置创建一个或多个 <code>McpClient</code> s. <code>spring.ai.mcp.client.toolcallback.enabled=true</code> 属性可以使工具回调机制，自动将所有 MCP 工具登记为Spring AI工具。 它默认是启用的。</p><details class="mcp-en"><summary>英文对照</summary><p>This activates the \`spring-ai-starter-mcp-client\` to create one or more \`McpClient\`s based on the provided server configuration. The \`spring.ai.mcp.client.toolcallback.enabled=true\` property enables the tool callback mechanism, that automatically registers all MCP tool as spring ai tools. It is enabled by default.</p></details><ol start="3"><li>MCP 服务器配置 ( <code>mcp-servers-config.json</code> ):</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. MCP Server Configuration (\`mcp-servers-config.json\`):</p></details><p><em>json</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;brave-search&quot;: {
      &quot;command&quot;: &quot;npx&quot;,
      &quot;args&quot;: [&quot;-y&quot;, &quot;@modelcontextprotocol/server-brave-search@0.6.2&quot;],
      &quot;env&quot;: {
        &quot;BRAVE_API_KEY&quot;: &quot;&lt;PUT YOUR BRAVE API KEY&gt;&quot;
      }
    }
  }
}</code></pre><h3 id="聊天执行" tabindex="-1">聊天执行 <a class="header-anchor" href="#聊天执行" aria-label="Permalink to &quot;聊天执行&quot;">​</a></h3><p>聊天器使用Spring AI的聊天集成 MCP 工具执行：</p><details class="mcp-en"><summary>英文对照</summary><p>The chatbot is implemented using Spring AI&#39;s ChatClient with MCP tool integration:</p></details><p><em>java</em></p><pre><code>var chatClient = chatClientBuilder
    .defaultSystem(&quot;You are useful assistant, expert in AI and Java.&quot;)
    .defaultTools(SyncMcpToolCallbackProvider.builder().mcpClients(mcpSyncClients).build())
    .defaultAdvisors(MessageChatMemoryAdvisor.builder(MessageWindowChatMemory.builder().build()).build())
    .build();</code></pre><p>主要特点：</p><details class="mcp-en"><summary>英文对照</summary><p>Key features:</p></details><ul><li>使用Claude AI模型来理解自然语言</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses Claude AI model for natural language understanding</p></details><p>-通过 MCP 整合勇者搜索，以建立实时网络搜索能力</p><details class="mcp-en"><summary>英文对照</summary><p>- Integrates Brave Search through MCP for real-time web search capabilities</p></details><ul><li>使用Message WindowChat Memory维持对话记忆</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Maintains conversation memory using MessageWindowChatMemory</p></details><p>-作为交互式命令行应用程序运行</p><details class="mcp-en"><summary>英文对照</summary><p>- Runs as an interactive command-line application</p></details><h3 id="构建和运行" tabindex="-1">构建和运行 <a class="header-anchor" href="#构建和运行" aria-label="Permalink to &quot;构建和运行&quot;">​</a></h3><p><em>bash</em></p><pre><code>./mvnw clean install
java -jar ./target/ai-mcp-brave-chatbot-0.0.1-SNAPSHOT.jar</code></pre><p>或</p><details class="mcp-en"><summary>英文对照</summary><p>or</p></details><p><em>bash</em></p><pre><code>./mvnw spring-boot:run</code></pre><p>应用程序将启动一个交互式聊天会话，以便您提问。 聊天组在需要从互联网上找到信息时会使用勇者搜索来回答您的询问。</p><details class="mcp-en"><summary>英文对照</summary><p>The application will start an interactive chat session where you can ask questions. The chatbot will use Brave Search when it needs to find information from the internet to answer your queries.</p></details><p>聊天员可以：</p><details class="mcp-en"><summary>英文对照</summary><p>The chatbot can:</p></details><ul><li>利用内在知识回答问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Answer questions using its built-in knowledge</p></details><ul><li>必要时使用勇敢的搜索进行网页搜索</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Perform web searches when needed using Brave Search</p></details><ul><li>记住谈话中以前的信息的背景</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Remember context from previous messages in the conversation</p></details><ul><li>综合多种来源的信息，以提供全面答案</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Combine information from multiple sources to provide comprehensive answers</p></details><h3 id="高级配置" tabindex="-1">高级配置 <a class="header-anchor" href="#高级配置" aria-label="Permalink to &quot;高级配置&quot;">​</a></h3><p>MCP 客户端支持额外的配置选项：</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP client supports additional configuration options:</p></details><p>-通过 <code>McpClientCustomizer&lt;McpClient.SyncSpec&gt;</code> 或 <code>McpClientCustomizer&lt;McpClient.AsyncSpec&gt;</code> 豆类客户定制</p><details class="mcp-en"><summary>英文对照</summary><p>- Client customization through \`McpClientCustomizer&lt;McpClient.SyncSpec&gt;\` or \`McpClientCustomizer&lt;McpClient.AsyncSpec&gt;\` beans</p></details><ul><li>具有多种传输类型的多个客户： <code>STDIO</code> 和 Streamable HTTP</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Multiple clients with multiple transport types: \`STDIO\` and Streamable HTTP</p></details><ul><li>与Spring AI的工具执行框架相结合</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Integration with Spring AI&#39;s tool execution framework</p></details><ul><li>客户自动初始化和生命周期管理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Automatic client initialization and lifecycle management</p></details><p>要连接到一个远程 MCP 服务器，请在 Streamable HTTP 上配置连接 URL:</p><details class="mcp-en"><summary>英文对照</summary><p>To connect to a remote MCP server over Streamable HTTP, configure a connection URL:</p></details><p><em>properties</em></p><pre><code>spring.ai.mcp.client.streamable-http.connections.server1.url=http://localhost:8080</code></pre><p>对于基于WebFlux的应用程序，您可以使用WebFlux启动器代替：</p><details class="mcp-en"><summary>英文对照</summary><p>For WebFlux-based applications, you can use the WebFlux starter instead:</p></details><p><em>xml</em></p><pre><code>&lt;dependency&gt;
    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;
    &lt;artifactId&gt;spring-ai-starter-mcp-client-webflux&lt;/artifactId&gt;
&lt;/dependency&gt;</code></pre><p>这提供了类似的功能，但采用了基于WebFlux的 Streamable HTTP 传输执行，推荐用于生产部署。</p><details class="mcp-en"><summary>英文对照</summary><p>This provides similar functionality but uses a WebFlux-based Streamable HTTP transport implementation, recommended for production deployments.</p></details><h4 id="kotlin" tabindex="-1">Kotlin <a class="header-anchor" href="#kotlin" aria-label="Permalink to &quot;Kotlin&quot;">​</a></h4><p><strong>说明</strong></p><p>这个客户端使用 MCP 协议版本 2025-11-25 ，支持最新稳定发行的 Kotlin SDK. 它连接到接受该版本的服务器，但不能连接到只接受 2026-07-28 的服务器。 见向后兼容性。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/versioning.html">版本选择与向后兼容</a></p><details class="mcp-en"><summary>英文对照</summary><p>This client uses MCP protocol version 2025-11-25, as supported by the latest stable release of the Kotlin SDK. It connects to servers that accept that version, but not to servers that accept only 2026-07-28. See backward compatibility.</p></details><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/kotlin-sdk/tree/main/samples/kotlin-mcp-client" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-3" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-3" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>17号或17号以上</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- JDK 17 or higher</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><h2 id="配置开发环境-3" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-3" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，我们安装 <code>java</code> 和 <code>gradle</code> 如果你还没有安装。 您可以从Oracle JDK官方网站下载 <code>java</code> . 验证您的 <code>java</code> 安装：</p><p><a href="https://www.oracle.com/java/technologies/downloads/" target="_blank" rel="noreferrer">official Oracle JDK website</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s install \`java\` and \`gradle\` if you haven&#39;t already. You can download \`java\` from official Oracle JDK website. Verify your \`java\` installation:</p></details><p><em>bash</em></p><pre><code>java --version</code></pre><p>现在，让我们创建和设置你的项目：</p><details class="mcp-en"><summary>英文对照</summary><p>Now, let&#39;s create and set up your project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create a new directory for our project
mkdir kotlin-mcp-client
cd kotlin-mcp-client

# Initialize a new kotlin project
gradle init</code></pre><p><em>powershell Windows</em></p><pre><code># Create a new directory for our project
md kotlin-mcp-client
cd kotlin-mcp-client
# Initialize a new kotlin project
gradle init</code></pre><p>运行 <code>gradle init</code> 后，选择应用程序作为项目类型， Kotlin 作为编程语言。</p><details class="mcp-en"><summary>英文对照</summary><p>After running \`gradle init\`, select Application as the project type, Kotlin as the programming language.</p></details><p>或者，您可以使用 IntelliJ EIDO 工程向导创建一个 Kotlin 应用程序。</p><p><a href="https://kotlinlang.org/docs/jvm-get-started.html" target="_blank" rel="noreferrer">IntelliJ IDEA project wizard</a></p><details class="mcp-en"><summary>英文对照</summary><p>Alternatively, you can create a Kotlin application using the IntelliJ IDEA project wizard.</p></details><p>在创建项目后，将您 <code>build.gradle.kts</code> 的内容替换为：</p><details class="mcp-en"><summary>英文对照</summary><p>After creating the project, replace the contents of your \`build.gradle.kts\` with:</p></details><p><em>kotlin build.gradle.kts</em></p><pre><code>// Check latest versions at https://github.com/modelcontextprotocol/kotlin-sdk/releases
val mcpVersion = &quot;0.16.0&quot;
val ktorVersion = &quot;3.2.3&quot;
val anthropicVersion = &quot;2.15.0&quot;
val slf4jVersion = &quot;2.0.17&quot;

plugins {
    kotlin(&quot;jvm&quot;) version &quot;2.3.20&quot;
    id(&quot;com.gradleup.shadow&quot;) version &quot;8.3.9&quot;
    application
}

version = &quot;0.1.0&quot;

repositories {
    mavenCentral()
}

application {
    mainClass.set(&quot;MainKt&quot;)
}

dependencies {
    implementation(&quot;io.modelcontextprotocol:kotlin-sdk:$mcpVersion&quot;)
    implementation(&quot;io.ktor:ktor-client-cio:$ktorVersion&quot;)
    implementation(&quot;com.anthropic:anthropic-java:$anthropicVersion&quot;)
    implementation(&quot;org.slf4j:slf4j-simple:$slf4jVersion&quot;)
}</code></pre><p>校验所有设置是否正确：</p><details class="mcp-en"><summary>英文对照</summary><p>Verify that everything is set up correctly:</p></details><p><em>bash</em></p><pre><code>./gradlew build</code></pre><h2 id="配置-api-密钥-2" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-2" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要从 Claude Console 获取 Anthropic API 密钥。</p><p><a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noreferrer">Claude Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Claude Console.</p></details><p>设置您的 API 密钥：</p><details class="mcp-en"><summary>英文对照</summary><p>Set up your API key:</p></details><p><em>bash</em></p><pre><code>export ANTHROPIC_API_KEY=&#39;your-anthropic-api-key-here&#39;</code></pre><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端-2" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-2" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="客户端基本结构-2" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构-2" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>首先，让我们创建基本的客户类：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s create the basic client class:</p></details><p><em>kotlin</em></p><pre><code>private const val MODEL = &quot;claude-haiku-5-5&quot;
// The model thinks adaptively unless told otherwise, and max_tokens caps thinking
// plus the reply, so leave room for both.
private const val MAX_TOKENS = 10_000L
private const val MAX_TOOL_TURNS = 10

class MCPClient(apiKey: String) : AutoCloseable {
    private val anthropic = AnthropicOkHttpClient.builder()
        .apiKey(apiKey)
        .build()

  private val mcp: Client = Client(
        clientInfo = Implementation(name = &quot;mcp-client-cli&quot;, version = &quot;1.0.0&quot;)
  )
    private var serverProcess: Process? = null
    private lateinit var tools: List&lt;ToolUnion&gt;

    // methods will go here

    override fun close() {
        runBlocking {
            mcp.close()
        }
        serverProcess?.destroy()
        anthropic.close()
    }
}</code></pre><h3 id="管理服务器连接-2" tabindex="-1">管理服务器连接 <a class="header-anchor" href="#管理服务器连接-2" aria-label="Permalink to &quot;管理服务器连接&quot;">​</a></h3><p>接下来，我们将实施连接到一个 MCP 服务器的方法：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, we&#39;ll implement the method to connect to an MCP server:</p></details><p><em>kotlin</em></p><pre><code>suspend fun connectToServer(serverScriptPath: String) {
    val command = buildList {
        when (serverScriptPath.substringAfterLast(&quot;.&quot;)) {
            &quot;js&quot; -&gt; add(&quot;node&quot;)
            &quot;py&quot; -&gt; add(if (System.getProperty(&quot;os.name&quot;).lowercase().contains(&quot;win&quot;)) &quot;python&quot; else &quot;python3&quot;)
            &quot;jar&quot; -&gt; addAll(listOf(&quot;java&quot;, &quot;-jar&quot;))
            else -&gt; throw IllegalArgumentException(&quot;Server script must be a .js, .py or .jar file&quot;)
        }
        add(serverScriptPath)
    }

    val process = ProcessBuilder(command).start()
    serverProcess = process

    val transport = StdioClientTransport(
        input = process.inputStream.asSource().buffered(),
        output = process.outputStream.asSink().buffered(),
    )

    mcp.connect(transport)

    val toolsResult = mcp.listTools()
    tools = toolsResult.tools.map { tool -&gt;
        ToolUnion.ofTool(
            Tool.builder()
                .name(tool.name)
                .description(tool.description ?: &quot;&quot;)
                .inputSchema(
                    Tool.InputSchema.builder()
                        .type(JsonValue.from(tool.inputSchema.type))
                        .properties(tool.inputSchema.properties?.toJsonValue() ?: EmptyJsonObject.toJsonValue())
                        .putAdditionalProperty(&quot;required&quot;, JsonValue.from(tool.inputSchema.required))
                        .build(),
                )
                .build(),
        )
    }
    println(&quot;Connected to server with tools: \${tools.joinToString(&quot;, &quot;) { it.tool().get().name() }}&quot;)
}</code></pre><h4 id="jsonobject-to-jsonvalue-帮助者" tabindex="-1">JsonObject.to JsonValue () 帮助者 <a class="header-anchor" href="#jsonobject-to-jsonvalue-帮助者" aria-label="Permalink to &quot;JsonObject.to JsonValue () 帮助者&quot;">​</a></h4><p>这个帮助器将 kotlinx.serialization <code>JsonObject</code> 转换为 Anthropic SDK <code>JsonValue</code> 使用 Jackson:</p><details class="mcp-en"><summary>英文对照</summary><p>This helper converts a kotlinx.serialization \`JsonObject\` to an Anthropic SDK \`JsonValue\` using Jackson:</p></details><p><em>kotlin</em></p><pre><code>private fun JsonObject.toJsonValue(): JsonValue {
    val mapper = ObjectMapper()
    val node = mapper.readTree(this.toString())
    return JsonValue.fromJsonNode(node)
}</code></pre><h3 id="查询处理逻辑-2" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑-2" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在，让我们添加处理查询和处理工具调用的核心功能。 Claude可以一次请求几个工具，并在读完结果后可以要求更多，所以客户端运行一个循环：它执行每一个请求的工具，将所有结果都送回一个消息，并重复到Claude没有工具调用或 <code>MAX_TOOL_TURNS</code> 的回答被达到为止：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s add the core functionality for processing queries and handling tool calls. Claude can request several tools in one turn and can request more after reading their results, so the client runs a loop: it executes every requested tool, sends all of the results back in one message, and repeats until Claude answers without tool calls or \`MAX_TOOL_TURNS\` is reached:</p></details><p><em>kotlin</em></p><pre><code>suspend fun processQuery(query: String): String {
    val messages = mutableListOf(
        MessageParam.builder()
            .role(MessageParam.Role.USER)
            .content(query)
            .build(),
    )

    var response = anthropic.messages().create(
        MessageCreateParams.builder()
            .model(MODEL)
            .maxTokens(MAX_TOKENS)
            .messages(messages)
            .tools(tools)
            .build(),
    )

    val finalText = mutableListOf&lt;String&gt;()

    repeat(MAX_TOOL_TURNS) {
        val toolUses = mutableListOf&lt;ToolUseBlock&gt;()
        response.content().forEach { block -&gt;
            when {
                block.isText() -&gt; finalText.add(block.text().get().text())
                block.isToolUse() -&gt; toolUses.add(block.toolUse().get())
            }
        }

        if (toolUses.isEmpty()) return finalText.joinToString(&quot;\\n&quot;)

        val toolResults = toolUses.map { toolUse -&gt;
            val toolArgs = toolUse._input().convert(object : TypeReference&lt;Map&lt;String, JsonValue&gt;&gt;() {})
            finalText.add(&quot;[Calling tool \${toolUse.name()} with args $toolArgs]&quot;)

            val result = mcp.callTool(
                name = toolUse.name(),
                arguments = toolArgs ?: emptyMap(),
            )

            // content is a list of block types, so forward only the text ones. MCP
            // and Anthropic block shapes differ, so other kinds need converting.
            ContentBlockParam.ofToolResult(
                ToolResultBlockParam.builder()
                    .toolUseId(toolUse.id())
                    .content(result.content.filterIsInstance&lt;TextContent&gt;().joinToString(&quot;\\n&quot;) { it.text })
                    .apply { if (result.isError == true) isError(true) }
                    .build(),
            )
        }

        // Replay the full assistant turn, tool_use blocks included, then send
        // every tool result of this turn in one user message.
        messages.add(
            MessageParam.builder()
                .role(MessageParam.Role.ASSISTANT)
                .contentOfBlockParams(response.content().map { it.toParam() })
                .build(),
        )
        messages.add(
            MessageParam.builder()
                .role(MessageParam.Role.USER)
                .contentOfBlockParams(toolResults)
                .build(),
        )

        response = anthropic.messages().create(
            MessageCreateParams.builder()
                .model(MODEL)
                .maxTokens(MAX_TOKENS)
                .messages(messages)
                .tools(tools)
                .build(),
        )
    }

    // The turn cap was hit. Keep the last response&#39;s text. If it asked for
    // more tools, say they were not run.
    var wantsTools = false
    response.content().forEach { block -&gt;
        when {
            block.isText() -&gt; finalText.add(block.text().get().text())
            block.isToolUse() -&gt; wantsTools = true
        }
    }
    if (wantsTools) finalText.add(&quot;[Stopped after $MAX_TOOL_TURNS tool-use turns]&quot;)

    return finalText.joinToString(&quot;\\n&quot;)
}</code></pre><p><code>callTool</code> 返回 a <code>CallToolResult</code> . 它 <code>content</code> 是一个块列表，这就是为什么代码在读 <code>.text</code> 前缩窄到 <code>TextContent</code> . 一个失败的工具不会扔到这里：它用 <code>isError</code> 设定来回答，然后通过 <code>ToolResultBlockParam</code> 将国旗传递给Claude，让Claude读下信息，尝试其他的东西。 每个工具结果都携带 <code>tool_use</code> 的 <code>id</code> 块解答，助手转回完全如返回，因此对话对下一个调用仍然有效。</p><details class="mcp-en"><summary>英文对照</summary><p>\`callTool\` returns a \`CallToolResult\`. Its \`content\` is a list of blocks, which is why the code narrows to \`TextContent\` before reading \`.text\`. A tool that fails does not throw here: it answers with \`isError\` set, and passing that flag on through \`ToolResultBlockParam\` lets Claude read the message and try something else. Every tool result carries the \`id\` of the \`tool_use\` block it answers, and the assistant turn goes back exactly as returned, so the conversation stays valid for the next call.</p></details><h3 id="交互式聊天" tabindex="-1">交互式聊天 <a class="header-anchor" href="#交互式聊天" aria-label="Permalink to &quot;交互式聊天&quot;">​</a></h3><p>我们再加一个聊天圈：</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll add the chat loop:</p></details><p><em>kotlin</em></p><pre><code>suspend fun chatLoop() {
    println(&quot;\\nMCP Client Started!&quot;)
    println(&quot;Type your queries or &#39;quit&#39; to exit.&quot;)

    while (true) {
        print(&quot;\\nQuery: &quot;)
        val message = readlnOrNull() ?: break
        if (message.trim().lowercase() == &quot;quit&quot;) break

        try {
            val response = processQuery(message)
            println(&quot;\\n$response&quot;)
        } catch (e: Exception) {
            println(&quot;\\nError: \${e.message}&quot;)
        }
    }
}</code></pre><h3 id="主要切入点" tabindex="-1">主要切入点 <a class="header-anchor" href="#主要切入点" aria-label="Permalink to &quot;主要切入点&quot;">​</a></h3><p>最后，我们再增加主要执行功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, we&#39;ll add the main execution function:</p></details><p><em>kotlin</em></p><pre><code>fun main(args: Array&lt;String&gt;) = runBlocking {
    require(args.isNotEmpty()) { &quot;Usage: java -jar &lt;path&gt; &lt;path_to_server_script&gt;&quot; }

    val apiKey = System.getenv(&quot;ANTHROPIC_API_KEY&quot;)
    require(!apiKey.isNullOrBlank()) { &quot;ANTHROPIC_API_KEY environment variable is not set&quot; }

    val client = MCPClient(apiKey)
    client.use {
        client.connectToServer(args.first())
        client.chatLoop()
    }
}</code></pre><h2 id="运行客户端-2" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端-2" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>用任何 MCP 服务器运行客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details><p><em>bash</em></p><pre><code>./gradlew build

# Run the client
java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar path/to/server.jar # JVM server
java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar path/to/server.py  # Python server
java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar path/to/build/index.js # Node server</code></pre><p>或者，您可以直接使用 Gradle 运行：</p><details class="mcp-en"><summary>英文对照</summary><p>Alternatively, you can run directly with Gradle:</p></details><p><em>bash</em></p><pre><code>./gradlew run --args=&quot;path/to/server.jar&quot;</code></pre><p><strong>说明</strong></p><p>如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： <code>java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar .../samples/weather-stdio-server/build/libs/weather-stdio-server-0.1.0-all.jar</code></p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, your command might look something like this: \`java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar .../samples/weather-stdio-server/build/libs/weather-stdio-server-0.1.0-all.jar\`</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>连接到指定的服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details><ol start="2"><li>列出可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><h2 id="工作原理-3" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理-3" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>以下是一个高层次的工作流程计划：</p><details class="mcp-en"><summary>英文对照</summary><p>Here&#39;s a high-level workflow schema:</p></details><p><em>mermaid</em></p><pre><code>---
config:
    theme: neutral
---
sequenceDiagram
    actor User
    participant Client
    participant Claude
    participant MCP_Server as MCP Server
    participant Tools

    User-&gt;&gt;Client: Send query
    Client&lt;&lt;-&gt;&gt;MCP_Server: Get available tools
    Client-&gt;&gt;Claude: Send query with tool descriptions
    loop Until Claude answers without tool_use blocks, or MAX_TOOL_TURNS is reached
        Claude--&gt;&gt;Client: Return tool_use blocks
        Client-&gt;&gt;MCP_Server: Request every tool execution
        MCP_Server-&gt;&gt;Tools: Execute chosen tools
        Tools--&gt;&gt;MCP_Server: Return results
        MCP_Server--&gt;&gt;Client: Send results
        Client-&gt;&gt;Claude: Replay assistant turn, send all tool results in one message
    end
    Claude--&gt;&gt;Client: Provide final response
    Client--&gt;&gt;User: Display response</code></pre><p>当您提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details><ol><li>客户端从服务器获取可用的工具列表</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details><ol start="2"><li>您的查询随工具描述一起发送给 Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details><ol start="3"><li>Claude决定使用哪些工具(如果有的话)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details><ol start="4"><li>客户端通过服务器执行每个请求的工具调用，并转发任何失败的调用的 <code>isError</code> 旗</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The client executes every requested tool call through the server and forwards the \`isError\` flag of any call that failed</p></details><ol start="5"><li>客户端重放助手转身，并将所有工具结果以一个消息的形式发回Claude，并再次附上工具描述</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. The client replays the assistant turn and sends all tool results back to Claude in one message, with the tool descriptions attached again</p></details><ol start="6"><li>步骤3至步骤5 重复，直到Claude回答时没有工具调用或 <code>MAX_TOOL_TURNS</code> 被达到</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Steps 3 to 5 repeat until Claude answers without tool calls or \`MAX_TOOL_TURNS\` is reached</p></details><ol start="7"><li>反应会显示给你</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details><h2 id="最佳实践-2" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-2" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>检查 <code>result.isError</code> 每个工具结果，并用 <code>isError(true)</code> 转发，因为一个失败的工具用那面参数回答，而不是扔</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Check \`result.isError\` on every tool result and forward it with \`isError(true)\`, since a failing tool answers with that flag instead of throwing</p></details><ul><li>保持 <code>MAX_TOOL_TURNS</code> 使运行，不断请求工具停止可见消息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Keep \`MAX_TOOL_TURNS\` in place so a run that keeps requesting tools stops with a visible message</p></details><ul><li>利用 Kotlin 的型号系统，明确模拟错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Leverage Kotlin&#39;s type system to model errors explicitly</p></details><ul><li>可能例外时，将外部工具和API调用区块 <code>try-catch</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Wrap external tool and API calls in \`try-catch\` blocks when exceptions are possible</p></details><ul><li>提供明确和有意义的错误信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide clear and meaningful error messages</p></details><ul><li>处理网络超时和连接问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handle network timeouts and connection issues gracefully</p></details><ol start="2"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Security</p></details><ul><li>安全存储 API 密钥和秘密 <code>local.properties</code> ，环境变量，或秘密管理器</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys and secrets securely in \`local.properties\`, environment variables, or secret managers</p></details><ul><li>验证所有外部反应，以避免意外或不安全的数据使用</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate all external responses to avoid unexpected or unsafe data usage</p></details><p>-在使用工具时，要谨慎，有权限和信任界限</p><details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with permissions and trust boundaries when using tools</p></details><ol start="3"><li>环境</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Environment</p></details><p>-通过环境变量而不是硬编码设定 <code>ANTHROPIC_API_KEY</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Set \`ANTHROPIC_API_KEY\` through environment variables rather than hardcoding</p></details><ul><li>使用 <code>.env</code> 适当 <code>.gitignore</code> 规则的文件，用于本地发展</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`.env\` files with appropriate \`.gitignore\` rules for local development</p></details><h2 id="排查问题-2" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题-2" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器路径问题-1" tabindex="-1">服务器路径问题 <a class="header-anchor" href="#服务器路径问题-1" aria-label="Permalink to &quot;服务器路径问题&quot;">​</a></h3><ul><li>双检查您服务器脚本的路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details><p>-如果相对路径不起作用，则使用绝对路径</p><details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn&#39;t working</p></details><p>-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)</p><details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\\\) in the path</p></details><p>-确保安装所需的运行时间(Java的java,Node.js的npm，或uv的 Python )</p><details class="mcp-en"><summary>英文对照</summary><p>- Make sure that the required runtime is installed (java for Java, npm for Node.js, or uv for Python)</p></details><ul><li>验证服务器文件有正确的扩展名(Java的。jar，节点的。js或。py的 Python )</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.jar for Java, .js for Node.js or .py for Python)</p></details><p>正确路径使用示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details><p><em>bash</em></p><pre><code># Relative path
java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar ./server/build/libs/server.jar

# Absolute path
java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar /Users/username/projects/mcp-server/build/libs/server.jar

# Windows path (either format works)
java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar C:/projects/mcp-server/build/libs/server.jar
java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar C:\\\\projects\\\\mcp-server\\\\build\\\\libs\\\\server.jar</code></pre><h3 id="构建问题" tabindex="-1">构建问题 <a class="header-anchor" href="#构建问题" aria-label="Permalink to &quot;构建问题&quot;">​</a></h3><ul><li>使用 <code>./gradlew build</code> 或 <code>./gradlew shadowJar</code> (不是 <code>./gradlew jar</code> ) 创建带有所有依赖性的阴影 JAR</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`./gradlew build\` or \`./gradlew shadowJar\` (not \`./gradlew jar\`) to create the shadow JAR with all dependencies</p></details><p>-如果您得到 JDK 版本错误，请确保您安装的 JDK是 17 或更高版本</p><details class="mcp-en"><summary>英文对照</summary><p>- If you get JDK version errors, ensure your installed JDK is version 17 or higher</p></details><h3 id="反应时间-2" tabindex="-1">反应时间 <a class="header-anchor" href="#反应时间-2" aria-label="Permalink to &quot;反应时间&quot;">​</a></h3><ul><li>第一次反应可能要30秒才能回来</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details><p>-这是正常的，而且发生的时候：</p><details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details><ul><li>服务器初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details><ul><li>Claude处理查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details><ul><li>工具正在执行中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details><p>-随后的反应通常更快</p><details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details><p>-在最初等待期间不要打断这一过程</p><details class="mcp-en"><summary>英文对照</summary><p>- Don&#39;t interrupt the process during this initial waiting period</p></details><h3 id="常见错误消息-2" tabindex="-1">常见错误消息 <a class="header-anchor" href="#常见错误消息-2" aria-label="Permalink to &quot;常见错误消息&quot;">​</a></h3><p>若见：</p><details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details><ul><li><code>Connection closed</code> :检查您的服务器路径，并直接运行服务器命令，以查看是否启动</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Connection closed\`: Check your server path, and run the server command directly to see whether it starts</p></details><ul><li><code>Tool execution failed</code> :验证工具所需的环境变量已设定</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool execution failed\`: Verify the tool&#39;s required environment variables are set</p></details><ul><li><code>[Stopped after 10 tool-use turns]</code> :Claude在 <code>MAX_TOOL_TURNS</code> 耗尽时仍在请求工具，所以提高盖子或缩小查询范围。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`[Stopped after 10 tool-use turns]\`: Claude was still requesting tools when \`MAX_TOOL_TURNS\` ran out, so raise the cap or narrow the query</p></details><ul><li><code>ANTHROPIC_API_KEY is not set</code> :检查您的环境变量</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`ANTHROPIC_API_KEY is not set\`: Check your environment variables</p></details><h4 id="c" tabindex="-1">C# <a class="header-anchor" href="#c" aria-label="Permalink to &quot;C\\#&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/csharp-sdk/tree/main/samples/QuickstartClient" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-4" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-4" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>10.0或以上网络</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- .NET 10.0 or higher</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><ul><li>视窗、Linux或macOS</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Windows, Linux, or macOS</p></details><h2 id="配置开发环境-4" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-4" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，创建一个新的。NET项目：</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a new .NET project:</p></details><p><em>bash</em></p><pre><code>dotnet new console -n QuickstartClient
cd QuickstartClient</code></pre><p>然后，在您的项目中添加所需的依赖性：</p><details class="mcp-en"><summary>英文对照</summary><p>Then, add the required dependencies to your project:</p></details><p><em>bash</em></p><pre><code>dotnet add package ModelContextProtocol
dotnet add package Anthropic
dotnet add package Microsoft.Extensions.Hosting
dotnet add package Microsoft.Extensions.AI</code></pre><h2 id="配置-api-密钥-3" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-3" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要从 Claude Console 获取 Anthropic API 密钥。</p><p><a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noreferrer">Claude Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Claude Console.</p></details><p><em>bash</em></p><pre><code>dotnet user-secrets init
dotnet user-secrets set &quot;ANTHROPIC_API_KEY&quot; &quot;&lt;your key here&gt;&quot;</code></pre><h2 id="创建客户端-3" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-3" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="客户端基本结构-3" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构-3" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>首先，让我们在文件中设置基本的客户类 <code>Program.cs</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s setup the basic client class in the file \`Program.cs\`:</p></details><p><em>csharp</em></p><pre><code>using Anthropic;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;
using ModelContextProtocol.Client;

var builder = Host.CreateApplicationBuilder(args);

builder.Configuration
    .AddEnvironmentVariables()
    .AddUserSecrets&lt;Program&gt;();</code></pre><p>这创造了一个。NET控制台应用程序的起始，该程序可以从用户机密读取API密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>This creates the beginnings of a .NET console application that can read the API key from user secrets.</p></details><p>接下来，我们将设置 MCP 客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, we&#39;ll setup the MCP Client:</p></details><p><em>csharp</em></p><pre><code>var (command, arguments) = GetCommandAndArguments(args);

var clientTransport = new StdioClientTransport(new()
{
    Name = &quot;Demo Server&quot;,
    Command = command,
    Arguments = arguments,
});

await using var mcpClient = await McpClient.CreateAsync(clientTransport);

var tools = await mcpClient.ListToolsAsync();
foreach (var tool in tools)
{
    Console.WriteLine($&quot;Connected to server with tools: {tool.Name}&quot;);
}</code></pre><p>在 <code>Program.cs</code> 文件末尾添加此函数：</p><details class="mcp-en"><summary>英文对照</summary><p>Add this function at the end of the \`Program.cs\` file:</p></details><p><em>csharp</em></p><pre><code>static (string command, string[] arguments) GetCommandAndArguments(string[] args)
{
    return args switch
    {
        [var script] when script.EndsWith(&quot;.py&quot;) =&gt; (&quot;python&quot;, args),
        [var script] when script.EndsWith(&quot;.js&quot;) =&gt; (&quot;node&quot;, args),
        [var script] when Directory.Exists(script) || (File.Exists(script) &amp;&amp; script.EndsWith(&quot;.csproj&quot;)) =&gt; (&quot;dotnet&quot;, [&quot;run&quot;, &quot;--project&quot;, script, &quot;--no-build&quot;]),
        _ =&gt; throw new NotSupportedException(&quot;An unsupported server script was provided. Supported scripts are .py, .js, or .csproj&quot;)
    };
}</code></pre><p>这创造了一个 MCP 客户端，将连接到作为命令行参数提供的服务器。 然后它列出连接服务器上可用的工具。</p><details class="mcp-en"><summary>英文对照</summary><p>This creates an MCP client that will connect to a server that is provided as a command line argument. It then lists the available tools from the connected server.</p></details><h3 id="查询处理逻辑-3" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑-3" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在让我们加入处理查询和处理工具调用的核心功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s add the core functionality for processing queries and handling tool calls:</p></details><p><em>csharp</em></p><pre><code>using var anthropicClient = new AnthropicClient(new() { ApiKey = builder.Configuration[&quot;ANTHROPIC_API_KEY&quot;] })
    .AsIChatClient(&quot;claude-haiku-5-5&quot;)
    .AsBuilder()
    .UseFunctionInvocation()
    .Build();

var options = new ChatOptions
{
    MaxOutputTokens = 10000,
    Tools = [.. tools]
};

Console.ForegroundColor = ConsoleColor.Green;
Console.WriteLine(&quot;MCP Client Started!&quot;);
Console.ResetColor();

PromptForInput();
while(Console.ReadLine() is string query &amp;&amp; !&quot;exit&quot;.Equals(query, StringComparison.OrdinalIgnoreCase))
{
    if (string.IsNullOrWhiteSpace(query))
    {
        PromptForInput();
        continue;
    }

    await foreach (var message in anthropicClient.GetStreamingResponseAsync(query, options))
    {
        Console.Write(message);
    }
    Console.WriteLine();

    PromptForInput();
}

static void PromptForInput()
{
    Console.WriteLine(&quot;Enter a command (or &#39;exit&#39; to quit):&quot;);
    Console.ForegroundColor = ConsoleColor.Cyan;
    Console.Write(&quot;&gt; &quot;);
    Console.ResetColor();
}</code></pre><h2 id="关键组件详解-1" tabindex="-1">关键组件详解 <a class="header-anchor" href="#关键组件详解-1" aria-label="Permalink to &quot;关键组件详解&quot;">​</a></h2><h3 id="_1-客户端初始化-1" tabindex="-1">1. 客户端初始化 <a class="header-anchor" href="#_1-客户端初始化-1" aria-label="Permalink to &quot;1. 客户端初始化&quot;">​</a></h3><p>-客户端初始化使用 <code>McpClient.CreateAsync()</code> ，它设置了传输类型和命令来运行服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>- The client is initialized using \`McpClient.CreateAsync()\`, which sets up the transport type and command to run the server.</p></details><h3 id="_2-服务器连接-1" tabindex="-1">2. 服务器连接 <a class="header-anchor" href="#_2-服务器连接-1" aria-label="Permalink to &quot;2. 服务器连接&quot;">​</a></h3><ul><li>支持 Python ,Node.js，和。NET服务器。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Supports Python, Node.js, and .NET servers.</p></details><ul><li>服务器开始使用参数中指定的命令。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server is started using the command specified in the arguments.</p></details><ul><li>用于与服务器通信的配置 stdio 。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Configures to use stdio for communication with the server.</p></details><ul><li>启动会话和可用工具。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Initializes the session and available tools.</p></details><h3 id="_3-查询处理-1" tabindex="-1">3. 查询处理 <a class="header-anchor" href="#_3-查询处理-1" aria-label="Permalink to &quot;3. 查询处理&quot;">​</a></h3><ul><li>微软的Leverages Microsoft.Extensions.AI的聊天客户端。</li></ul><p><a href="https://learn.microsoft.com/dotnet/ai/ai-extensions" target="_blank" rel="noreferrer">Microsoft.Extensions.AI</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Leverages Microsoft.Extensions.AI for the chat client.</p></details><ul><li>配置 <code>IChatClient</code> 以使用自动工具(功能)引用。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Configures the \`IChatClient\` to use automatic tool (function) invocation.</p></details><ul><li>客户端读取用户输入，并发送给Claude.</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The client reads user input and sends it to Claude.</p></details><p>-当Claude要求工具时，客户端在服务器上调用，并将结果发回Claude.</p><details class="mcp-en"><summary>英文对照</summary><p>- When Claude asks for a tool, the client calls it on the server and sends the result back to Claude.</p></details><p>-客户端显示Claude对用户的回应。</p><details class="mcp-en"><summary>英文对照</summary><p>- The client displays Claude&#39;s response to the user.</p></details><h2 id="运行客户端-3" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端-3" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>用任何 MCP 服务器运行客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details><p><em>bash</em></p><pre><code>dotnet run -- path/to/server.csproj # dotnet server
dotnet run -- path/to/server.py # python server
dotnet run -- path/to/server.js # node server</code></pre><p><strong>说明</strong></p><p>如果你继续从服务器快速启动的天气辅导，你的命令可能看起来是这样： <code>dotnet run -- path/to/QuickstartWeatherServer</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, your command might look something like this: \`dotnet run -- path/to/QuickstartWeatherServer\`.</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>连接到指定的服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details><ol start="2"><li>列出可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><ol start="4"><li>完成时退出会话</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Exit the session when done</p></details><p>以下是一个实例，说明如果连接到天气服务器的快速启动，它应该是什么样子：</p><details class="mcp-en"><summary>英文对照</summary><p>Here&#39;s an example of what it should look like if connected to the weather server quickstart:</p></details><p><img src="`+s+`" alt="示意图"></p><h4 id="ruby" tabindex="-1">Ruby <a class="header-anchor" href="#ruby" aria-label="Permalink to &quot;Ruby&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-ruby" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-5" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-5" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>一台运行 macOS、Windows 或 Linux 的计算机。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- macOS, Windows, or Linux computer</p></details><ul><li>Ruby 3.2.0或更高安装(Anthropic SDK要求)</li></ul><p><a href="https://github.com/anthropics/anthropic-sdk-ruby" target="_blank" rel="noreferrer">Anthropic SDK</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Ruby 3.2.0 or higher installed (required by the Anthropic SDK)</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><h2 id="配置开发环境-5" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-5" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，创建一个新的Ruby项目：</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a new Ruby project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create project directory
mkdir mcp-client
cd mcp-client

# Create a Gemfile
bundle init

# Add required dependencies
bundle add anthropic dotenv mcp

# Create our main file
touch client.rb</code></pre><p><em>powershell Windows</em></p><pre><code># Create project directory
mkdir mcp-client
cd mcp-client

# Create a Gemfile
bundle init

# Add required dependencies
bundle add anthropic dotenv mcp

# Create our main file
new-item client.rb</code></pre><h2 id="配置-api-密钥-4" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-4" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要从 Claude Console 获取 Anthropic API 密钥。</p><p><a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noreferrer">Claude Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Claude Console.</p></details><p>创建 <code>.env</code> 文件存放密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`.env\` file to store it:</p></details><p><em>bash</em></p><pre><code>echo &quot;ANTHROPIC_API_KEY=your-api-key-goes-here&quot; &gt; .env</code></pre><p>把 <code>.env</code> 加到 <code>.gitignore</code> 中。</p><details class="mcp-en"><summary>英文对照</summary><p>Add \`.env\` to your \`.gitignore\`:</p></details><p><em>bash</em></p><pre><code>echo &quot;.env&quot; &gt;&gt; .gitignore</code></pre><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端-4" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-4" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="客户端基本结构-4" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构-4" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>首先，让我们建立我们的要求并创建基本的客户阶层：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s set up our requires and create the basic client class:</p></details><p><em>ruby</em></p><pre><code>require &quot;anthropic&quot;
require &quot;dotenv/load&quot;
require &quot;json&quot;
require &quot;mcp&quot;

class MCPClient
  ANTHROPIC_MODEL = &quot;claude-haiku-5-5&quot;
  # The model thinks adaptively unless told otherwise, and max_tokens caps thinking
  # plus the reply, so leave room for both.
  MAX_TOKENS = 10000
  MAX_TOOL_TURNS = 10

  def initialize
    @mcp_client = nil
    @transport = nil
    @anthropic_client = nil
  end

  # methods will go here
end</code></pre><h3 id="管理服务器连接-3" tabindex="-1">管理服务器连接 <a class="header-anchor" href="#管理服务器连接-3" aria-label="Permalink to &quot;管理服务器连接&quot;">​</a></h3><p>接下来，我们将实施连接到一个 MCP 服务器的方法：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, we&#39;ll implement the method to connect to an MCP server:</p></details><p><em>ruby</em></p><pre><code>def connect_to_server(server_script_path)
  command = case File.extname(server_script_path)
  when &quot;.rb&quot;
    &quot;ruby&quot;
  when &quot;.py&quot;
    &quot;python3&quot;
  when &quot;.js&quot;
    &quot;node&quot;
  else
    raise ArgumentError, &quot;Server script must be a .rb, .py, or .js file.&quot;
  end

  @transport = MCP::Client::Stdio.new(command: command, args: [server_script_path])
  @mcp_client = MCP::Client.new(transport: @transport)
  @mcp_client.connect

  tool_names = @mcp_client.tools.map(&amp;:name)
  puts &quot;\\nConnected to server with tools: #{tool_names}&quot;
end</code></pre><h3 id="查询处理逻辑-4" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑-4" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在，让我们添加处理查询和处理工具调用的核心功能。 每一个回合都运行着Claude要求的每一个工具，把所有结果都用一个信息送回，并用工具附加给Claude打调用，直到Claude没有工具调用或 <code>MAX_TOOL_TURNS</code> 被到达：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s add the core functionality for processing queries and handling tool calls. Each turn runs every tool Claude asks for, sends all of the results back in one message, and calls Claude again with the tools attached, until Claude answers without a tool call or \`MAX_TOOL_TURNS\` is reached:</p></details><p><em>ruby</em></p><pre><code>def process_query(query)
  messages = [{ role: &quot;user&quot;, content: query }]

  available_tools = @mcp_client.tools.map do |tool|
    { name: tool.name, description: tool.description, input_schema: tool.input_schema }
  end

  final_text = []

  # Initial Claude API call with tools.
  response = chat(messages, available_tools)

  # Keep calling tools until Claude answers without one, up to a cap.
  MAX_TOOL_TURNS.times do
    tool_uses = []
    response.content.each do |block|
      case block
      when Anthropic::Models::TextBlock
        final_text &lt;&lt; block.text
      when Anthropic::Models::ToolUseBlock
        tool_uses &lt;&lt; block
      end
    end

    return final_text.join(&quot;\\n&quot;) if tool_uses.empty?

    # Execute every tool call in this response and collect the results.
    tool_results = tool_uses.map do |tool_use|
      result = @mcp_client.call_tool(name: tool_use.name, arguments: tool_use.input)
      final_text &lt;&lt; &quot;[Calling tool #{tool_use.name} with args #{tool_use.input.to_json}]&quot;

      is_error = result.dig(&quot;result&quot;, &quot;isError&quot;) == true

      # content is a list of block types, so forward only the text ones.
      tool_result_content = result.dig(&quot;result&quot;, &quot;content&quot;)
      result_text = if tool_result_content.is_a?(Array)
        tool_result_content.filter_map { |content_item| content_item[&quot;text&quot;] }.join(&quot;\\n&quot;)
      else
        tool_result_content.to_s
      end

      { type: &quot;tool_result&quot;, tool_use_id: tool_use.id, content: result_text, is_error: is_error }
    end

    # Append the assistant&#39;s response and all tool results, in one user
    # message, to the history. Every tool_use needs a matching tool_result.
    messages &lt;&lt; { role: &quot;assistant&quot;, content: assistant_content(response) }
    messages &lt;&lt; { role: &quot;user&quot;, content: tool_results }

    response = chat(messages, available_tools)
  end

  # The turn cap was hit. Keep the last response&#39;s text. If it asked for
  # more tools, say they were not run.
  response.content.each do |block|
    final_text &lt;&lt; block.text if block.is_a?(Anthropic::Models::TextBlock)
  end
  if response.content.any?(Anthropic::Models::ToolUseBlock)
    final_text &lt;&lt; &quot;[Stopped after #{MAX_TOOL_TURNS} tool-use turns]&quot;
  end
  final_text.join(&quot;\\n&quot;)
end</code></pre><h3 id="交互式聊天界面-2" tabindex="-1">交互式聊天界面 <a class="header-anchor" href="#交互式聊天界面-2" aria-label="Permalink to &quot;交互式聊天界面&quot;">​</a></h3><p>现在我们将加入聊天循环和清理功能，然后是 <code>process_query</code> 所依赖的私人帮助者：</p><details class="mcp-en"><summary>英文对照</summary><p>Now we&#39;ll add the chat loop and cleanup functionality, followed by the private helpers that \`process_query\` relies on:</p></details><p><em>ruby</em></p><pre><code>def chat_loop
  puts &lt;&lt;~MESSAGE
    MCP Client Started!
    Type your queries or &#39;quit&#39; to exit.
  MESSAGE

  loop do
    print &quot;\\nQuery: &quot;
    line = $stdin.gets
    break if line.nil?

    query = line.chomp.strip
    break if query.downcase == &quot;quit&quot;
    next if query.empty?

    begin
      response = process_query(query)
      puts &quot;\\n#{response}&quot;
    rescue =&gt; e
      puts &quot;\\nError: #{e.message}&quot;
    end
  end
end

def cleanup
  @transport&amp;.close
end

private

# Convert a response&#39;s content blocks back into request parameters. Thinking
# blocks must go back unchanged, signature included, or the API rejects the
# follow-up request.
def assistant_content(response)
  response.content.filter_map do |block|
    case block
    when Anthropic::Models::TextBlock
      { type: &quot;text&quot;, text: block.text }
    when Anthropic::Models::ToolUseBlock
      { type: &quot;tool_use&quot;, id: block.id, name: block.name, input: block.input }
    when Anthropic::Models::ThinkingBlock
      { type: &quot;thinking&quot;, thinking: block.thinking, signature: block.signature }
    when Anthropic::Models::RedactedThinkingBlock
      { type: &quot;redacted_thinking&quot;, data: block.data }
    end
  end
end

# Tools are passed on every call so Claude can keep calling them across turns.
def chat(messages, tools)
  anthropic_client.messages.create(
    model: ANTHROPIC_MODEL,
    max_tokens: MAX_TOKENS,
    messages: messages,
    tools: tools
  )
end

def anthropic_client
  @anthropic_client ||= Anthropic::Client.new(api_key: ENV[&quot;ANTHROPIC_API_KEY&quot;])
end</code></pre><h3 id="主要入口-2" tabindex="-1">主要入口 <a class="header-anchor" href="#主要入口-2" aria-label="Permalink to &quot;主要入口&quot;">​</a></h3><p>最后，我们补充主要执行逻辑：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, we&#39;ll add the main execution logic:</p></details><p><em>ruby</em></p><pre><code>if ARGV.empty?
  puts &quot;Usage: ruby client.rb &lt;path_to_server_script&gt;&quot;
  exit 1
end

client = MCPClient.new

begin
  client.connect_to_server(ARGV[0])

  api_key = ENV[&quot;ANTHROPIC_API_KEY&quot;]
  if api_key.nil? || api_key.empty?
    puts &lt;&lt;~MESSAGE
      No ANTHROPIC_API_KEY found. To query these tools with Claude, set your API key:
        export ANTHROPIC_API_KEY=your-api-key-here
    MESSAGE
    exit
  end

  client.chat_loop
rescue =&gt; e
  puts &quot;Error: #{e.message}&quot;
  exit 1
ensure
  client.cleanup
end</code></pre><p>您可以在这里找到完整的文件 <code>client.rb</code> 。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-ruby/client.rb" target="_blank" rel="noreferrer">here</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete \`client.rb\` file here.</p></details><h2 id="关键组件详解-2" tabindex="-1">关键组件详解 <a class="header-anchor" href="#关键组件详解-2" aria-label="Permalink to &quot;关键组件详解&quot;">​</a></h2><h3 id="_1-客户端初始化-2" tabindex="-1">1. 客户端初始化 <a class="header-anchor" href="#_1-客户端初始化-2" aria-label="Permalink to &quot;1. 客户端初始化&quot;">​</a></h3><ul><li><code>MCPClient</code> 类初始化，零参考懒惰设置</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`MCPClient\` class initializes with nil references for lazy setup</p></details><ul><li>使用Anthropic客户端通过 <code>anthropic_client</code> 方法懒化初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The Anthropic client is lazily initialized via the \`anthropic_client\` method</p></details><ul><li><code>dotenv</code> 从 <code>.env</code> 装入环境变量</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`dotenv\` to load environment variables from \`.env\`</p></details><h3 id="_2-服务器连接-2" tabindex="-1">2. 服务器连接 <a class="header-anchor" href="#_2-服务器连接-2" aria-label="Permalink to &quot;2. 服务器连接&quot;">​</a></h3><ul><li>支持Ruby, Python ，和Node.js服务器</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Supports Ruby, Python, and Node.js servers</p></details><ul><li>用于确定服务器脚本类型 <code>File.extname</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`File.extname\` to determine the server script type</p></details><ul><li>stdio 传输的 <code>MCP::Client::Stdio</code> 用途</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`MCP::Client::Stdio\` for stdio transport</p></details><ul><li>初始化 MCP 客户端并列出可用的工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Initializes the MCP client and lists available tools</p></details><h3 id="_3-查询处理-2" tabindex="-1">3. 查询处理 <a class="header-anchor" href="#_3-查询处理-2" aria-label="Permalink to &quot;3. 查询处理&quot;">​</a></h3><ul><li>地图 MCP 工具到Anthropic工具格式 ( <code>name</code> , <code>description</code> , <code>input_schema</code> )</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Maps MCP tools to Anthropic tool format (\`name\`, \`description\`, \`input_schema\`)</p></details><ul><li>用于 <code>Anthropic::Models::TextBlock</code> 和 <code>Anthropic::Models::ToolUseBlock</code> 匹配图案</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`Anthropic::Models::TextBlock\` and \`Anthropic::Models::ToolUseBlock\` for pattern matching</p></details><ul><li>循环最多 <code>MAX_TOOL_TURNS</code> 次，运行每个响应中每个工具调用</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Loops up to \`MAX_TOOL_TURNS\` times, running every tool call in each response</p></details><p>-通过执行工具调用 <code>@mcp_client.call_tool</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Executes tool calls via \`@mcp_client.call_tool\`</p></details><ul><li>提取工具结果内容与 <code>result.dig(&quot;result&quot;, &quot;content&quot;)</code> 和错误标记与 <code>result.dig(&quot;result&quot;, &quot;isError&quot;)</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Extracts tool result content with \`result.dig(&quot;result&quot;, &quot;content&quot;)\` and the error flag with \`result.dig(&quot;result&quot;, &quot;isError&quot;)\`</p></details><ul><li>将所有转动的 <code>tool_result</code> 块以单一用户信息发送，每个块都带有其 <code>tool_use_id</code> 和 <code>is_error</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Sends all of a turn&#39;s \`tool_result\` blocks in a single user message, each with its \`tool_use_id\` and \`is_error\`</p></details><p>重播助手转身 <code>assistant_content</code> ，绕行思维块与他们的签名完好无损</p><details class="mcp-en"><summary>英文对照</summary><p>- Replays the assistant turn with \`assistant_content\`, which round-trips thinking blocks with their signatures intact</p></details><ul><li>使用 <code>chat</code> 帮助器，每一次API调用都通过 <code>tools</code> 和 <code>MAX_TOKENS</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses the \`chat\` helper, which passes \`tools\` and \`MAX_TOKENS\` on every API call</p></details><h3 id="_4-交互式接口-1" tabindex="-1">4. 交互式接口 <a class="header-anchor" href="#_4-交互式接口-1" aria-label="Permalink to &quot;4. 交互式接口&quot;">​</a></h3><ul><li>提供简单的命令行接口</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provides a simple command-line interface</p></details><ul><li>处理用户输入和显示回复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handles user input and displays responses</p></details><ul><li>跳过空查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Skips empty queries</p></details><ul><li>包括基本错误处理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Includes basic error handling</p></details><h3 id="_5-资源管理-1" tabindex="-1">5. 资源管理 <a class="header-anchor" href="#_5-资源管理-1" aria-label="Permalink to &quot;5. 资源管理&quot;">​</a></h3><p>-通过 <code>begin</code> . <code>ensure</code> 对传输进行适当清理</p><details class="mcp-en"><summary>英文对照</summary><p>- Proper cleanup of the transport via \`begin\`...\`ensure\`</p></details><ul><li>顶级 <code>rescue</code> 处理错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Top-level \`rescue\` for error handling</p></details><ul><li>服务器连接后 API 密钥验证</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- API key validation after server connection</p></details><h2 id="运行客户端-4" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端-4" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>用任何 MCP 服务器运行客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details><p><em>bash</em></p><pre><code>bundle exec ruby client.rb path/to/server.rb # ruby server
bundle exec ruby client.rb path/to/server.py # python server
bundle exec ruby client.rb path/to/build/index.js # node server</code></pre><p><strong>说明</strong></p><p>如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： <code>bundle exec ruby client.rb /path/to/weather-server-ruby/weather.rb</code></p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-ruby" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, your command might look something like this: \`bundle exec ruby client.rb /path/to/weather-server-ruby/weather.rb\`</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>连接到指定的服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details><ol start="2"><li>列出可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><h2 id="工作原理-4" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理-4" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>当您提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details><ol><li>客户端从服务器获取可用的工具列表</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details><ol start="2"><li>您的查询随工具描述一起发送给 Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details><ol start="3"><li>Claude决定使用哪些工具(如果有的话)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details><ol start="4"><li>客户端通过服务器执行每个请求的工具调用</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The client executes every requested tool call through the server</p></details><ol start="5"><li>助手转弯，所有工具结果都送回Claude，工具又被附着</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. The assistant turn and all tool results are sent back to Claude, with the tools attached again</p></details><ol start="6"><li>步骤3至步骤5重复，直到Claude没有工具调用或 <code>MAX_TOOL_TURNS</code> 的回答被达到</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Steps 3 to 5 repeat until Claude answers without a tool call or \`MAX_TOOL_TURNS\` is reached</p></details><ol start="7"><li>Claude给出了自然语言的响应</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. Claude provides a natural language response</p></details><ol start="8"><li>反应会显示给你</li></ol><details class="mcp-en"><summary>英文对照</summary><p>8. The response is displayed to you</p></details><h2 id="最佳实践-3" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-3" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>包装工具调用 <code>begin</code> ... <code>rescue</code> 块</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Wrap tool calls in \`begin\`...\`rescue\` blocks</p></details><ul><li>检查 <code>isError</code> 每个工具的结果，并转发为 <code>is_error</code> 而不是期待一个失败的工具来提升</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Check \`isError\` on each tool result and forward it as \`is_error\` rather than expecting a failing tool to raise</p></details><ul><li>提供有意义的错误信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details><ul><li>处理连接问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details><ol start="2"><li>资源管理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Resource Management</p></details><ul><li>完成后总是关闭传输</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Always close the transport when done</p></details><ul><li>使用 <code>begin</code> ... <code>ensure</code> 进行适当的清理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`begin\`...\`ensure\` for proper cleanup</p></details><ul><li>Cap工具使用转动与 <code>MAX_TOOL_TURNS</code> 所以一个查询不能无限循环</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Cap tool-use turns with \`MAX_TOOL_TURNS\` so one query cannot loop indefinitely</p></details><ul><li>处理服务器断开</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handle server disconnections</p></details><ol start="3"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Security</p></details><ul><li>安全存储 API 密钥 <code>.env</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in \`.env\`</p></details><ul><li>验证服务器的响应</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate server responses</p></details><ul><li>工具权限要小心</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with tool permissions</p></details><ol start="4"><li>工具名称</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Tool Names</p></details><ul><li>工具名称可按此处指定的格式验证</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/tools.html">工具（Tools）</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Tool names can be validated according to the format specified here</p></details><p>-如果工具名称符合指定格式，则不应失败 MCP 客户端的验证</p><details class="mcp-en"><summary>英文对照</summary><p>- If a tool name conforms to the specified format, it should not fail validation by an MCP client</p></details><h2 id="排查问题-3" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题-3" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器路径问题-2" tabindex="-1">服务器路径问题 <a class="header-anchor" href="#服务器路径问题-2" aria-label="Permalink to &quot;服务器路径问题&quot;">​</a></h3><ul><li>双检查您服务器脚本的路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details><p>-如果相对路径不起作用，则使用绝对路径</p><details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn&#39;t working</p></details><p>-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)</p><details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\\\) in the path</p></details><ul><li>验证服务器文件有正确的扩展名(.py for Python ,.js for Node.js，或。rb for Ruby)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.py for Python, .js for Node.js, or .rb for Ruby)</p></details><p>正确路径使用示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details><p><em>bash</em></p><pre><code># Relative path
bundle exec ruby client.rb ./server/weather.rb

# Absolute path
bundle exec ruby client.rb /Users/username/projects/mcp-server/weather.rb

# Windows path (either format works)
bundle exec ruby client.rb C:/projects/mcp-server/weather.rb
bundle exec ruby client.rb C:\\\\projects\\\\mcp-server\\\\weather.rb</code></pre><h3 id="反应时间-3" tabindex="-1">反应时间 <a class="header-anchor" href="#反应时间-3" aria-label="Permalink to &quot;反应时间&quot;">​</a></h3><ul><li>第一次反应可能要30秒才能回来</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details><p>-这是正常的，而且发生的时候：</p><details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details><ul><li>服务器初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details><ul><li>Claude处理查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details><ul><li>工具正在执行中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details><p>-随后的反应通常更快</p><details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details><p>-在最初等待期间不要打断这一过程</p><details class="mcp-en"><summary>英文对照</summary><p>- Don&#39;t interrupt the process during this initial waiting period</p></details><h3 id="常见错误消息-3" tabindex="-1">常见错误消息 <a class="header-anchor" href="#常见错误消息-3" aria-label="Permalink to &quot;常见错误消息&quot;">​</a></h3><p>若见：</p><details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details><ul><li><code>Failed to spawn server process</code> :确保命令( <code>ruby</code> , <code>python3</code> , <code>node</code> )可用。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Failed to spawn server process\`: Ensure the command (\`ruby\`, \`python3\`, \`node\`) is available</p></details><ul><li><code>Server process has exited</code> 或 <code>Failed to write to server process</code> : 检查您的服务器路径，直接运行服务器命令，以查看它是否启动</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Server process has exited\` or \`Failed to write to server process\`: Check your server path, and run the server command directly to see whether it starts</p></details><ul><li><code>Tool execution failed</code> :验证工具所需的环境变量已设定</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool execution failed\`: Verify the tool&#39;s required environment variables are set</p></details><ul><li><code>Anthropic::Errors::AuthenticationError</code> :检查您的 <code>.env</code> 文件是否有效 <code>ANTHROPIC_API_KEY</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Anthropic::Errors::AuthenticationError\`: Check your \`.env\` file has a valid \`ANTHROPIC_API_KEY\`</p></details><ul><li><code>[Stopped after 10 tool-use turns]</code> :Claude不断要求工具，所以客户端在 <code>MAX_TOOL_TURNS</code> 停下来，并退回了迄今为止收集的文本。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`[Stopped after 10 tool-use turns]\`: Claude kept asking for tools, so the client stopped at \`MAX_TOOL_TURNS\` and returned the text collected so far</p></details><h4 id="rust" tabindex="-1">Rust <a class="header-anchor" href="#rust" aria-label="Permalink to &quot;Rust&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-rust" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-6" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-6" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>1.88或更新的粗糙和货运</li></ul><p><a href="https://www.rust-lang.org/tools/install" target="_blank" rel="noreferrer">Rust and Cargo</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Rust and Cargo 1.88 or newer</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><ul><li>A Python ，节点js，或可执行的 MCP 服务器连接到</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- A Python, Node.js, or executable MCP server to connect to</p></details><h2 id="配置开发环境-6" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-6" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，创建一个新的 Rust项目：</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a new Rust project:</p></details><p><em>bash</em></p><pre><code>cargo new mcp-client-rust
cd mcp-client-rust</code></pre><p>将 <code>Cargo.toml</code> 的内容改为：</p><details class="mcp-en"><summary>英文对照</summary><p>Replace the contents of \`Cargo.toml\` with the following:</p></details><p><em>toml Cargo.toml</em></p><pre><code>[package]
name = &quot;mcp-client-rust&quot;
version = &quot;0.1.0&quot;
edition = &quot;2024&quot;

[dependencies]
anyhow = &quot;1.0.104&quot;
jsonschema = &quot;0.59&quot;
# Only the client half of rmcp is needed, over a child-process stdio transport.
rmcp = { version = &quot;3.4&quot;, features = [
    &quot;client&quot;,
    &quot;transport-io&quot;,
    &quot;transport-child-process&quot;,
], default-features = false }
# The Messages API is called directly, which keeps the provider&#39;s content
# blocks verbatim. That matters for signed thinking blocks; see request_model.
reqwest = { version = &quot;0.13&quot;, features = [&quot;json&quot;] }
serde = { version = &quot;1.0&quot;, features = [&quot;derive&quot;] }
serde_json = &quot;1.0.151&quot;
tokio = { version = &quot;1.53&quot;, features = [&quot;full&quot;] }
dotenvy = &quot;0.15.7&quot;</code></pre><p><code>rmcp</code> 箱型提供Rust MCP SDK和孩子-过程 stdio 传输。 仅启用其客户端的一半。 客户端直接用 <code>reqwest</code> 调用消息API. 调用API直接保留每份回复逐字片的内容块，当回复包含一个签名的思维块时，这很重要。 <code>jsonschema</code> 箱对结构化工具结果进行验证，以一个工具宣布的策略为对照。</p><p><a href="https://github.com/modelcontextprotocol/rust-sdk" target="_blank" rel="noreferrer">rmcp</a> · <a href="https://docs.anthropic.com/en/api/messages" target="_blank" rel="noreferrer">Messages API</a> · <a href="https://docs.rs/reqwest" target="_blank" rel="noreferrer">reqwest</a> · <a href="https://docs.rs/jsonschema" target="_blank" rel="noreferrer">jsonschema</a></p><details class="mcp-en"><summary>英文对照</summary><p>The \`rmcp\` crate provides the Rust MCP SDK and the child-process stdio transport. Only its client half is enabled. The client calls the Messages API directly with \`reqwest\`. Calling the API directly keeps the content blocks of each reply verbatim, which matters when a reply contains a signed thinking block. The \`jsonschema\` crate validates structured tool results against the schema a tool declares.</p></details><h2 id="配置-api-密钥-5" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-5" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要从 Claude Console 获取 Anthropic API 密钥。</p><p><a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noreferrer">Claude Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Claude Console.</p></details><p>创建 <code>.env</code> 文件存放密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`.env\` file to store it:</p></details><p><em>bash</em></p><pre><code>echo &quot;ANTHROPIC_API_KEY=your-api-key-goes-here&quot; &gt; .env</code></pre><p>把 <code>.env</code> 加到 <code>.gitignore</code> 中。</p><details class="mcp-en"><summary>英文对照</summary><p>Add \`.env\` to your \`.gitignore\`:</p></details><p><em>bash</em></p><pre><code>echo &quot;.env&quot; &gt;&gt; .gitignore</code></pre><p>当文件存在时客户端加载 <code>.env</code> . 外传 <code>ANTHROPIC_API_KEY</code> 在壳中也起作用。</p><details class="mcp-en"><summary>英文对照</summary><p>The client loads \`.env\` when the file exists. Exporting \`ANTHROPIC_API_KEY\` in the shell works as well.</p></details><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端-5" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-5" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><p>打开 <code>src/main.rs</code> ，并替换其内容，通过以下各节进行工作。</p><details class="mcp-en"><summary>英文对照</summary><p>Open \`src/main.rs\` and replace its contents as you work through the following sections.</p></details><h3 id="进口和客户结构" tabindex="-1">进口和客户结构 <a class="header-anchor" href="#进口和客户结构" aria-label="Permalink to &quot;进口和客户结构&quot;">​</a></h3><p>首先，增加进口和常数：</p><details class="mcp-en"><summary>英文对照</summary><p>First, add the imports and constants:</p></details><p><em>rust</em></p><pre><code>use anyhow::{Context, Result, bail};
use jsonschema::Validator;
use rmcp::model::{
    CallToolRequestParams, CallToolResult, ClientCapabilities, ClientConfig, Implementation,
    ProtocolVersion, Tool as McpTool,
};
use rmcp::service::{ClientLifecycleMode, ClientServiceExt, RoleClient, RunningService};
use rmcp::transport::TokioChildProcess;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::HashMap;
use std::time::Duration;
use tokio::io::{self, AsyncBufReadExt, BufReader};
use tokio::process::Command;

const MODEL_ANTHROPIC: &amp;str = &quot;claude-haiku-5-5&quot;;
/// The model may think before answering, and max_tokens caps thinking
/// plus the reply, so leave room for both.
const MAX_TOKENS: u32 = 10000;
const MAX_TOOL_TURNS: usize = 10;

const ANTHROPIC_API_BASE: &amp;str = &quot;https://api.anthropic.com&quot;;
const ANTHROPIC_VERSION: &amp;str = &quot;2023-06-01&quot;;
const REQUEST_TIMEOUT: Duration = Duration::from_secs(120);</code></pre><p><code>MAX_TOKENS</code> 将思维和回答一起封顶。 <code>MAX_TOOL_TURNS</code> 限定一个查询可能要用多少轮工具调用。 <code>REQUEST_TIMEOUT</code> 适用于发送到Messages API的每个请求。</p><details class="mcp-en"><summary>英文对照</summary><p>\`MAX_TOKENS\` caps the thinking and the reply together. \`MAX_TOOL_TURNS\` bounds how many rounds of tool calls one query may take. \`REQUEST_TIMEOUT\` applies to each request sent to the Messages API.</p></details><p>下，添加消息 API 和客户端结构的类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, add the types for the Messages API and the client structure:</p></details><p><em>rust</em></p><pre><code>/// One turn of the conversation, as the Messages API takes it.
///
/// \`content\` is a list of raw blocks rather than typed ones on purpose. An
/// assistant turn is fed straight back on the next request, and Claude requires
/// the blocks it sent to return unchanged -- a thinking block&#39;s \`signature\`
/// included. Reserialising through a narrower type would drop whatever it does
/// not model.
#[derive(Serialize, Clone)]
struct Message {
    role: &amp;&#39;static str,
    content: Vec&lt;Value&gt;,
}

impl Message {
    fn user(content: Vec&lt;Value&gt;) -&gt; Self {
        Message {
            role: &quot;user&quot;,
            content,
        }
    }

    fn assistant(content: Vec&lt;Value&gt;) -&gt; Self {
        Message {
            role: &quot;assistant&quot;,
            content,
        }
    }
}

/// A tool as the Messages API declares it, converted from an MCP tool.
#[derive(Serialize, Clone)]
struct ToolDefinition {
    name: String,
    #[serde(skip_serializing_if = &quot;Option::is_none&quot;)]
    description: Option&lt;String&gt;,
    input_schema: Value,
}

#[derive(Serialize)]
struct MessagesRequest&lt;&#39;a&gt; {
    model: &amp;&#39;a str,
    max_tokens: u32,
    messages: &amp;&#39;a [Message],
    tools: &amp;&#39;a [ToolDefinition],
}

#[derive(Deserialize)]
struct MessagesResponse {
    content: Vec&lt;Value&gt;,
}

/// The \`type\` of a content block, when it has one.
fn block_type(block: &amp;Value) -&gt; &amp;str {
    block
        .get(&quot;type&quot;)
        .and_then(Value::as_str)
        .unwrap_or_default()
}

struct MCPClient {
    http: reqwest::Client,
    session: Option&lt;RunningService&lt;RoleClient, ClientConfig&gt;&gt;,
    tools: Vec&lt;ToolDefinition&gt;,
    /// Compiled \`outputSchema\` per tool name. rmcp does not validate results,
    /// so this client does it with the \`jsonschema\` crate.
    output_schemas: HashMap&lt;String, Validator&gt;,
}</code></pre><p><code>Message</code> 持有一个转弯的内涵块为原始 <code>serde_json::Value</code> s. 助手在下一个请求时会回到API，没有改变，任何思维障碍及其 <code>signature</code> 完整。 <code>ToolDefinition</code> 是一个工具，因为Messages API宣布了它。 <code>MCPClient</code> 保留 HTTP 客户端，活动 MCP 会话，Messages API 格式中的工具，以及每个工具一个编译的确认符，宣布一个 <code>outputSchema</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>\`Message\` holds the content blocks of one turn as raw \`serde_json::Value\`s. An assistant turn goes back to the API unchanged on the next request, with any thinking block and its \`signature\` intact. \`ToolDefinition\` is a tool as the Messages API declares it. \`MCPClient\` keeps the HTTP client, the active MCP session, the tools in Messages API form, and one compiled validator per tool that declares an \`outputSchema\`.</p></details><h3 id="客户端初始化" tabindex="-1">客户端初始化 <a class="header-anchor" href="#客户端初始化" aria-label="Permalink to &quot;客户端初始化&quot;">​</a></h3><p>接下来，用构造器打开 <code>impl MCPClient</code> 块。 以下各节中的方法都走在这个块内，这个块在 <code>cleanup</code> 之后关闭：:</p><details class="mcp-en"><summary>英文对照</summary><p>Next, open the \`impl MCPClient\` block with the constructor. The methods in the following sections go inside this block, which closes after \`cleanup\`:</p></details><p><em>rust</em></p><pre><code>impl MCPClient {
    fn new() -&gt; Result&lt;Self&gt; {
        Ok(MCPClient {
            http: reqwest::Client::builder()
                .timeout(REQUEST_TIMEOUT)
                .build()
                .context(&quot;Failed to build HTTP client&quot;)?,
            session: None,
            tools: Vec::new(),
            output_schemas: HashMap::new(),
        })
    }</code></pre><p><code>new</code> 与请求超时一起构建一个 <code>reqwest::Client</code> . API密钥在发送请求时会稍后读取，因此连接到服务器，并列出其工具在不带一个的情况下工作。</p><details class="mcp-en"><summary>英文对照</summary><p>\`new\` builds a \`reqwest::Client\` with the request timeout. The API key is read later, when a request is sent, so connecting to a server and listing its tools works without one.</p></details><h3 id="验证结构化工具输出" tabindex="-1">验证结构化工具输出 <a class="header-anchor" href="#验证结构化工具输出" aria-label="Permalink to &quot;验证结构化工具输出&quot;">​</a></h3><p>在 <code>impl MCPClient</code> 块内添加此方法：</p><details class="mcp-en"><summary>英文对照</summary><p>Add this method inside the \`impl MCPClient\` block:</p></details><p><em>rust</em></p><pre><code>/// Check a result against its tool&#39;s declared \`outputSchema\`. Error results
/// are exempt: they carry a message, not data.
fn validate_tool_output(&amp;self, name: &amp;str, result: &amp;CallToolResult) -&gt; Result&lt;()&gt; {
    let Some(validator) = self.output_schemas.get(name) else {
        return Ok(());
    };
    if result.is_error.unwrap_or(false) {
        return Ok(());
    }
    let Some(structured) = &amp;result.structured_content else {
        bail!(&quot;Tool {name} declares an output schema but returned no structured content&quot;);
    };
    if let Err(error) = validator.validate(structured) {
        bail!(&quot;Structured content from tool {name} does not match its output schema: {error}&quot;);
    }
    Ok(())
}</code></pre><p>一个工具可能声明一个 <code>outputSchema</code> ，规范要求客户端验证 <code>structuredContent</code> 与之相对。rmcp没有这样做，因此客户端保留一个编译 <code>jsonschema::Validator</code> 每个工具，并检查每个成功的结果。 与 <code>is_error</code> 设定的结果包含一个消息，所以它可以免责。 一个宣布一个计划并返回没有结构化内容的工具会被报告为错误。</p><details class="mcp-en"><summary>英文对照</summary><p>A tool may declare an \`outputSchema\`, and the specification asks clients to validate \`structuredContent\` against it. rmcp does not do this, so the client keeps a compiled \`jsonschema::Validator\` per tool and checks each successful result. A result with \`is_error\` set carries a message, so it is exempt. A tool that declares a schema and returns no structured content is reported as an error.</p></details><h3 id="管理服务器连接-4" tabindex="-1">管理服务器连接 <a class="header-anchor" href="#管理服务器连接-4" aria-label="Permalink to &quot;管理服务器连接&quot;">​</a></h3><p>在 <code>impl MCPClient</code> 块内添加此方法：</p><details class="mcp-en"><summary>英文对照</summary><p>Add this method inside the \`impl MCPClient\` block:</p></details><p><em>rust</em></p><pre><code>async fn connect_to_server(&amp;mut self, server_args: &amp;[String]) -&gt; Result&lt;()&gt; {
    if self.session.is_some() {
        bail!(&quot;Client is already connected to a server&quot;);
    }

    let mut command = Command::new(&amp;server_args[0]);
    command.args(&amp;server_args[1..]);

    let process = TokioChildProcess::new(command)
        .with_context(|| format!(&quot;Failed to spawn server process for {:?}&quot;, server_args))?;

    // Without a ClientConfig the client would report rmcp&#39;s own crate name
    // and version rather than its own.
    let config = ClientConfig::new(
        ClientCapabilities::default(),
        Implementation::new(&quot;mcp-client-rust&quot;, &quot;1.0.0&quot;),
    );

    // \`Auto\` probes server/discover and falls back to the 2025-11-25
    // initialize handshake, matching the Python and TypeScript clients.
    // \`serve\` alone would only ever do the legacy handshake, under which a
    // server cannot offer this era&#39;s features -- an array-rooted
    // \`outputSchema\`, for one, which get_alerts uses.
    let session = config
        .serve_with_lifecycle(
            process,
            ClientLifecycleMode::Auto {
                preferred_versions: vec![ProtocolVersion::V_2026_07_28],
                legacy_version: Some(ProtocolVersion::V_2025_11_25),
            },
        )
        .await?;

    let rmcp_tools = session
        .list_all_tools()
        .await
        .context(&quot;Unable to list tools from server&quot;)?;

    let tool_names: Vec&lt;String&gt; = rmcp_tools
        .iter()
        .map(|tool| tool.name.to_string())
        .collect();

    let protocol_version = session
        .peer_info()
        .map(|info| info.protocol_version.to_string())
        .unwrap_or_else(|| &quot;unknown&quot;.to_string());
    println!(&quot;Connected over protocol {protocol_version} with tools: {tool_names:?}&quot;);

    // An outputSchema root may be any JSON Schema, not just an object.
    for tool in &amp;rmcp_tools {
        let Some(schema) = &amp;tool.output_schema else {
            continue;
        };
        let schema = Value::Object(schema.as_ref().clone());
        let validator = Validator::new(&amp;schema).with_context(|| {
            format!(&quot;Failed to compile output schema of tool {}&quot;, tool.name)
        })?;
        self.output_schemas.insert(tool.name.to_string(), validator);
    }

    self.tools = convert_tools(&amp;rmcp_tools);
    self.session = Some(session);
    Ok(())
}</code></pre><p>这种方法：</p><details class="mcp-en"><summary>英文对照</summary><p>This method:</p></details><ol><li>使用命令行上提供的指令和参数启动服务器为子进程</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Starts the server as a child process using the command and arguments supplied on the command line</p></details><ol start="2"><li><code>mcp-client-rust</code> 通过 <code>ClientConfig</code> 给客户点名</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Names the client \`mcp-client-rust\` through a \`ClientConfig\`</p></details><ol start="3"><li>与 <code>serve_with_lifecycle</code> 和 <code>ClientLifecycleMode::Auto</code> 谈判协议，该协议为 <code>2026-07-28</code> 探测 <code>server/discover</code> ，并回到 <code>2025-11-25</code> <code>initialize</code> 握手</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Negotiates the protocol with \`serve_with_lifecycle\` and \`ClientLifecycleMode::Auto\`, which probes \`server/discover\` for \`2026-07-28\` and falls back to the \`2025-11-25\` \`initialize\` handshake</p></details><ol start="4"><li>列出服务器所广告的所有工具，并用工具名称打印协议版本</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Lists all tools advertised by the server and prints the negotiated protocol version with the tool names</p></details><ol start="5"><li>从每个工具的 <code>outputSchema</code> 编译一个验证器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Compiles a validator from each tool&#39;s \`outputSchema\`</p></details><ol start="6"><li>将工具转换为模型请求中使用的窗体</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Converts the tools into the form used in model requests</p></details><p>rmcp的 <code>serve</code> 方法单是进行遗留的握手。 <code>Auto</code> 模式使得当前修订时的特征可以达到，包括一个根是数组的 <code>outputSchema</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>rmcp&#39;s \`serve\` method alone performs only the legacy handshake. The \`Auto\` mode makes the features of the current revision reachable, including an \`outputSchema\` whose root is an array.</p></details><h3 id="查询处理逻辑-5" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑-5" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在在内部添加核心查询处理方法 <code>impl MCPClient</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Now add the core query-processing method inside \`impl MCPClient\`:</p></details><p><em>rust</em></p><pre><code>async fn process_query(&amp;mut self, query: &amp;str) -&gt; Result&lt;String&gt; {
    let session = self
        .session
        .as_ref()
        .context(&quot;Client is not connected to any server&quot;)?;

    let mut messages = vec![Message::user(vec![json!({&quot;type&quot;: &quot;text&quot;, &quot;text&quot;: query})])];
    let mut final_text = Vec::new();

    // Initial Claude API call with tools
    let mut content = self.request_model(&amp;messages).await?;

    // Keep calling tools until Claude answers without one, up to a cap.
    for _ in 0..MAX_TOOL_TURNS {
        let mut tool_uses = Vec::new();
        for block in &amp;content {
            match block_type(block) {
                &quot;text&quot; =&gt; {
                    if let Some(text) = block.get(&quot;text&quot;).and_then(Value::as_str) {
                        final_text.push(text.to_string());
                    }
                }
                &quot;tool_use&quot; =&gt; tool_uses.push(block.clone()),
                _ =&gt; {}
            }
        }

        if tool_uses.is_empty() {
            return Ok(final_text.join(&quot;\\n&quot;));
        }

        // Execute every tool call in this response and collect the results
        let mut tool_results = Vec::new();
        for tool_use in &amp;tool_uses {
            let name = tool_use
                .get(&quot;name&quot;)
                .and_then(Value::as_str)
                .context(&quot;tool_use block has no name&quot;)?;
            let id = tool_use
                .get(&quot;id&quot;)
                .and_then(Value::as_str)
                .context(&quot;tool_use block has no id&quot;)?;
            let input = tool_use.get(&quot;input&quot;).cloned().unwrap_or(json!({}));

            // Add information about the tool call to final text
            final_text.push(format!(&quot;[Calling tool {name} with args {input}]&quot;));

            // Query the MCP server
            let mut params = CallToolRequestParams::new(name.to_string());
            if let Some(arguments) = input.as_object().cloned() {
                params = params.with_arguments(arguments);
            }
            let tool_result = match session.call_tool(params).await {
                Ok(result) =&gt; result,
                // A rejected call is the model&#39;s mistake to correct, so it
                // goes back as a failed tool_result rather than ending the
                // query. Every tool_use still needs a matching result.
                Err(error) =&gt; {
                    final_text.push(format!(&quot;[{name} failed: {error}]&quot;));
                    tool_results.push(json!({
                        &quot;type&quot;: &quot;tool_result&quot;,
                        &quot;tool_use_id&quot;: id,
                        &quot;content&quot;: format!(&quot;Tool call {name} failed: {error}&quot;),
                        &quot;is_error&quot;: true,
                    }));
                    continue;
                }
            };

            self.validate_tool_output(name, &amp;tool_result)?;

            // structured_content is data the application can use directly.
            if let Some(Value::Array(items)) = &amp;tool_result.structured_content {
                final_text.push(format!(&quot;[{name} returned {} items]&quot;, items.len()));
            }

            // content is a list of block types; forward only the text ones.
            let mut payload = tool_result
                .content
                .iter()
                .filter_map(|block| block.as_text().map(|text| text.text.as_str()))
                .collect::&lt;Vec&lt;_&gt;&gt;()
                .join(&quot;\\n&quot;);

            // A structured result SHOULD also carry serialized JSON in a text
            // block, but only SHOULD, so fall back to serializing it rather
            // than sending the model an empty result.
            if payload.is_empty() {
                if let Some(structured) = &amp;tool_result.structured_content {
                    payload = structured.to_string();
                }
            }

            tool_results.push(json!({
                &quot;type&quot;: &quot;tool_result&quot;,
                &quot;tool_use_id&quot;: id,
                &quot;content&quot;: payload,
                &quot;is_error&quot;: tool_result.is_error.unwrap_or(false),
            }));
        }

        // Append the assistant&#39;s response and all tool results, in one user
        // message, to the history. Every tool_use needs a matching
        // tool_result, and the assistant&#39;s blocks go back as they arrived.
        messages.push(Message::assistant(content));
        messages.push(Message::user(tool_results));

        content = self.request_model(&amp;messages).await?;
    }

    // The turn cap was hit. Keep the last response&#39;s text. If it asked for
    // more tools, say they were not run.
    let mut wants_tools = false;
    for block in &amp;content {
        match block_type(block) {
            &quot;text&quot; =&gt; {
                if let Some(text) = block.get(&quot;text&quot;).and_then(Value::as_str) {
                    final_text.push(text.to_string());
                }
            }
            &quot;tool_use&quot; =&gt; wants_tools = true,
            _ =&gt; {}
        }
    }
    if wants_tools {
        final_text.push(format!(&quot;[Stopped after {MAX_TOOL_TURNS} tool-use turns]&quot;));
    }

    Ok(final_text.join(&quot;\\n&quot;))
}</code></pre><p>这种方法将用户的查询与服务器的工具一起发送给Claude，然后循环。 每段通行证都收集回函的文本块，并收集其 <code>tool_use</code> 块。 当回复中未使用工具时，所收集的文本会被返回。 否则客户端通过 MCP 会话调用每个请求的工具，并每 <code>tool_use</code> 建立一个 <code>tool_result</code> 块。 服务器拒绝的调用会与 <code>is_error</code> 设定重回，这样Claude就可以读取消息，尝试其他的东西。 对照其产出计划检查成功结果。 它的文本块被合并并转发给Claude，当它没有文本块时，序列式 <code>structured_content</code> 被发送到它们的位置。 当 <code>structured_content</code> 是一个数组时，客户端会打印项目计数，作为直接使用结构化数据的例子。 助手的块被附在历史的后面，恰好是他们到达的时候，接着一个用户消息持有所有的工具结果，然后发出下一个请求。 环线在 <code>MAX_TOOL_TURNS</code> 回合后停止。 此时保留了最后一份答复的文本，当Claude要求更多的工具时，又增加了一个注释。</p><details class="mcp-en"><summary>英文对照</summary><p>The method sends the user&#39;s query to Claude with the server&#39;s tools and then loops. Each pass collects the text blocks of the reply and gathers its \`tool_use\` blocks. When a reply contains no tool use, the collected text is returned. Otherwise the client calls each requested tool through the MCP session and builds one \`tool_result\` block per \`tool_use\`. A call the server rejects goes back with \`is_error\` set, so Claude can read the message and try something else. A successful result is checked against its output schema. Its text blocks are joined and forwarded to Claude, and when it has no text blocks the serialized \`structured_content\` is sent in their place. When \`structured_content\` is an array, the client prints the item count as an example of using structured data directly. The assistant&#39;s blocks are appended to the history exactly as they arrived, followed by one user message holding all tool results, and the next request is sent. The loop stops after \`MAX_TOOL_TURNS\` rounds. At that point the last reply&#39;s text is kept, and a note is added when Claude asked for more tools.</p></details><h3 id="发送模式请求" tabindex="-1">发送模式请求 <a class="header-anchor" href="#发送模式请求" aria-label="Permalink to &quot;发送模式请求&quot;">​</a></h3><p>在内部添加此助动器方法 <code>impl MCPClient</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Add this helper method inside \`impl MCPClient\`:</p></details><p><em>rust</em></p><pre><code>/// Call Claude with the current history and return the content blocks of
/// its reply, untouched. Tools are passed on every call so Claude can keep
/// calling them across turns.
async fn request_model(&amp;self, messages: &amp;[Message]) -&gt; Result&lt;Vec&lt;Value&gt;&gt; {
    let api_key = std::env::var(&quot;ANTHROPIC_API_KEY&quot;).context(&quot;ANTHROPIC_API_KEY is not set&quot;)?;
    // The base URL is configurable so the client can point at a local stand-in.
    let base_url =
        std::env::var(&quot;ANTHROPIC_BASE_URL&quot;).unwrap_or_else(|_| ANTHROPIC_API_BASE.to_string());

    let request = MessagesRequest {
        model: MODEL_ANTHROPIC,
        max_tokens: MAX_TOKENS,
        messages,
        tools: &amp;self.tools,
    };

    let response = self
        .http
        .post(format!(&quot;{}/v1/messages&quot;, base_url.trim_end_matches(&#39;/&#39;)))
        .header(&quot;x-api-key&quot;, api_key)
        .header(&quot;anthropic-version&quot;, ANTHROPIC_VERSION)
        .json(&amp;request)
        .send()
        .await
        .context(&quot;Anthropic request failed&quot;)?;

    let status = response.status();
    let body = response
        .text()
        .await
        .context(&quot;Unable to read the Anthropic response&quot;)?;
    if !status.is_success() {
        bail!(&quot;Anthropic request failed with {status}: {body}&quot;);
    }

    let parsed: MessagesResponse =
        serde_json::from_str(&amp;body).context(&quot;Unable to parse the Anthropic response&quot;)?;
    Ok(parsed.content)
}</code></pre><p><code>request_model</code> 读作每通调用 <code>ANTHROPIC_API_KEY</code> ，并将历史与 <code>x-api-key</code> 和 <code>anthropic-version</code> 头头一起张贴到 <code>/v1/messages</code> . <code>ANTHROPIC_BASE_URL</code> 超越终点，这允许将客户端指向一个本地站点。 每一个请求都发出工具，这样Claude就可以不停地打给他们。 非成功状态成为包含响应体的误差。 回复的内容块未变回。</p><details class="mcp-en"><summary>英文对照</summary><p>\`request_model\` reads \`ANTHROPIC_API_KEY\` on each call and posts the history to \`/v1/messages\` with the \`x-api-key\` and \`anthropic-version\` headers. \`ANTHROPIC_BASE_URL\` overrides the endpoint, which allows pointing the client at a local stand-in. Tools are sent on every request so Claude can keep calling them across turns. A non-success status becomes an error that includes the response body. The reply&#39;s content blocks are returned untouched.</p></details><h3 id="交互式聊天界面-3" tabindex="-1">交互式聊天界面 <a class="header-anchor" href="#交互式聊天界面-3" aria-label="Permalink to &quot;交互式聊天界面&quot;">​</a></h3><p>将交互终端环路添加到内部 <code>impl MCPClient</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Add the interactive terminal loop inside \`impl MCPClient\`:</p></details><p><em>rust</em></p><pre><code>async fn chat_loop(&amp;mut self) -&gt; Result&lt;()&gt; {
    println!(&quot;\\nMCP Client Started!&quot;);
    println!(&quot;Type your queries or &#39;quit&#39; to exit.&quot;);

    let mut stdin = BufReader::new(io::stdin());
    let mut input = String::new();

    loop {
        print!(&quot;\\nQuery: &quot;);
        std::io::Write::flush(&amp;mut std::io::stdout())?;

        input.clear();
        if stdin.read_line(&amp;mut input).await? == 0 {
            break; // EOF
        }

        let query = input.trim();
        if query.eq_ignore_ascii_case(&quot;quit&quot;) {
            break;
        }
        if query.is_empty() {
            continue;
        }

        match self.process_query(query).await {
            Ok(response) =&gt; println!(&quot;\\n{}&quot;, response),
            Err(err) =&gt; println!(&quot;\\nError: {:#}&quot;, err),
        }
    }

    Ok(())
}</code></pre><p>环接受查询，直到用户类型 <code>quit</code> 或关闭标准输入。 查询错误不终止客户端而打印。 <code>{:#}</code> 格式打印了整条 <code>anyhow</code> 上下文链条在一条线上。</p><details class="mcp-en"><summary>英文对照</summary><p>The loop accepts queries until the user types \`quit\` or closes standard input. Query errors are printed without terminating the client. The \`{:#}\` format prints the whole \`anyhow\` context chain on one line.</p></details><h3 id="清理" tabindex="-1">清理 <a class="header-anchor" href="#清理" aria-label="Permalink to &quot;清理&quot;">​</a></h3><p>将这种方法添加到内部 <code>impl MCPClient</code> ，以停止 MCP 会话和子进程。 关闭的保险架结束 <code>impl MCPClient</code> 块：</p><details class="mcp-en"><summary>英文对照</summary><p>Add this method inside \`impl MCPClient\` to stop the MCP session and child process. The closing brace ends the \`impl MCPClient\` block:</p></details><p><em>rust</em></p><pre><code>    async fn cleanup(&amp;mut self) -&gt; Result&lt;()&gt; {
        if let Some(session) = self.session.take() {
            let _ = session.cancel().await;
        }
        Ok(())
    }
}</code></pre><h3 id="主要入口-3" tabindex="-1">主要入口 <a class="header-anchor" href="#主要入口-3" aria-label="Permalink to &quot;主要入口&quot;">​</a></h3><p>接下来，在 <code>impl MCPClient</code> 块外添加同步入口：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, add the asynchronous entry point outside the \`impl MCPClient\` block:</p></details><p><em>rust</em></p><pre><code>#[tokio::main]
async fn main() -&gt; Result&lt;()&gt; {
    // .env is optional; the key may come from the environment instead.
    let _ = dotenvy::dotenv();

    let mut args = std::env::args();
    let _ = args.next();
    let server_args: Vec&lt;String&gt; = args.collect();

    if server_args.is_empty() {
        eprintln!(&quot;Usage: cargo run -- &lt;server_script_or_binary&gt; [args...]&quot;);
        std::process::exit(1);
    }

    let mut client = MCPClient::new()?;

    let result = async {
        client.connect_to_server(&amp;server_args).await?;

        // Connecting and listing tools needs no credentials; querying them
        // does. Matching the Python and TypeScript clients, report and exit
        // rather than failing, so the connection itself can be exercised
        // without a key.
        // Empty counts as unset, as it does in the other clients: \`KEY= cmd\`
        // is how the smoke test forces this path.
        if std::env::var(&quot;ANTHROPIC_API_KEY&quot;).map_or(true, |key| key.is_empty()) {
            println!(
                &quot;\\nNo ANTHROPIC_API_KEY found. To query these tools with Claude, set your API key:&quot;
            );
            println!(&quot;  export ANTHROPIC_API_KEY=your-api-key-here&quot;);
            return Ok(());
        }

        client.chat_loop().await
    }
    .await;

    let cleanup_result = client.cleanup().await;

    result?;
    cleanup_result?;

    Ok(())
}</code></pre><p>入口加载 <code>.env</code> 当文件存在时，将所有剩余的命令行参数作为服务器命令处理，连接客户端，并确保退出前的清理运行。 <code>ANTHROPIC_API_KEY</code> 未设置或空时，客户端会打印出在列出服务器工具后如何设置密钥和退出。 此练习 MCP 无证书连接。</p><details class="mcp-en"><summary>英文对照</summary><p>The entry point loads \`.env\` when the file exists, treats all remaining command-line arguments as the server command, connects the client, and ensures cleanup runs before exiting. When \`ANTHROPIC_API_KEY\` is unset or empty, the client prints how to set the key and exits after listing the server&#39;s tools. This exercises the MCP connection without credentials.</p></details><h3 id="将工具描述为模型" tabindex="-1">将工具描述为模型 <a class="header-anchor" href="#将工具描述为模型" aria-label="Permalink to &quot;将工具描述为模型&quot;">​</a></h3><p>最后，在 <code>impl MCPClient</code> 块外添加此函数：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, add this function outside the \`impl MCPClient\` block:</p></details><p><em>rust</em></p><pre><code>fn convert_tools(tools: &amp;[McpTool]) -&gt; Vec&lt;ToolDefinition&gt; {
    tools
        .iter()
        .map(|tool| ToolDefinition {
            name: tool.name.to_string(),
            description: tool.description.as_deref().map(str::to_string),
            input_schema: Value::Object(tool.input_schema.as_ref().clone()),
        })
        .collect()
}</code></pre><p>MCP 和Messages API描述不同Rust类型中具有相同信息的工具。 <code>convert_tools</code> 复制每个 MCP 工具的名称，描述，以及输入的chema 成 <code>ToolDefinition</code> ，它将序列化为 <code>tools</code> 参数预期的形状。 当一个工具没有时，描述会被省略。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP and the Messages API describe tools with the same information in different Rust types. \`convert_tools\` copies each MCP tool&#39;s name, description, and input schema into a \`ToolDefinition\`, which serializes to the shape the \`tools\` parameter expects. The description is omitted when a tool has none.</p></details><h3 id="校验完整文件" tabindex="-1">校验完整文件 <a class="header-anchor" href="#校验完整文件" aria-label="Permalink to &quot;校验完整文件&quot;">​</a></h3><p>在运行客户端之前，确认 <code>src/main.rs</code> 中的项目被置于正确的范围：</p><details class="mcp-en"><summary>英文对照</summary><p>Before running the client, confirm the items in \`src/main.rs\` are placed at the correct scope:</p></details><ul><li><code>new</code> , <code>validate_tool_output</code> , <code>connect_to_server</code> , <code>process_query</code> , <code>request_model</code> , <code>chat_loop</code> ，以及 <code>cleanup</code> 是单 <code>impl MCPClient</code> 块内部的方法，在客户端初始化中打开，在 <code>cleanup</code> 之后关闭。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`new\`, \`validate_tool_output\`, \`connect_to_server\`, \`process_query\`, \`request_model\`, \`chat_loop\`, and \`cleanup\` are methods inside the single \`impl MCPClient\` block, which opens in Client Initialization and closes after \`cleanup\`.</p></details><ul><li><code>user</code> 和 <code>assistant</code> 是 <code>impl Message</code> 块内的方法。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`user\` and \`assistant\` are methods inside the \`impl Message\` block.</p></details><ul><li><code>block_type</code> , <code>main</code> , <code>convert_tools</code> 是两个 <code>impl</code> 块外的函数。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`block_type\`, \`main\`, and \`convert_tools\` are functions outside both \`impl\` blocks.</p></details><p>Rust并不要求这些项目以特定的顺序出现，但方法和自由函数必须置于正确的范围。 将您的文件与完整的 <code>src/main.rs</code> 示例进行比较，然后检查它是否编译：</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-rust/src/main.rs" target="_blank" rel="noreferrer">complete src/main.rs example</a></p><details class="mcp-en"><summary>英文对照</summary><p>Rust does not require these items to appear in a particular order, but methods and free functions must be placed in the correct scope. Compare your file with the complete \`src/main.rs\` example, then check that it compiles:</p></details><p><em>bash</em></p><pre><code>cargo fmt --check
cargo check</code></pre><h2 id="运行客户端-5" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端-5" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>使用 <code>cargo run --</code> 之后是您通常启动 MCP 服务器时使用的命令：</p><details class="mcp-en"><summary>英文对照</summary><p>Use \`cargo run --\` followed by the command you would normally use to start the MCP server:</p></details><p><em>bash</em></p><pre><code># Python server
cargo run -- python path/to/server.py

# Node.js server
cargo run -- node path/to/build/index.js

# Executable server
cargo run -- path/to/server-binary</code></pre><p>运行赤 <code>cargo run</code> ，没有服务器命令打印使用消息和退出。</p><details class="mcp-en"><summary>英文对照</summary><p>Running bare \`cargo run\` without a server command prints the usage message and exits.</p></details><p><strong>说明</strong></p><p>如果您继续从服务器快速启动的天气教程，请先构建服务器，然后运行一个类似于： <code>cargo run -- ../weather-server-rust/target/debug/weather</code> 的命令</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-rust" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, build the server first and then run a command similar to: \`cargo run -- ../weather-server-rust/target/debug/weather\`</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>启动并连接到指定的 MCP 服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Start and connect to the specified MCP server</p></details><ol start="2"><li>打印协议版本和服务器可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Print the negotiated protocol version and the tools available from that server</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><p>连接到气象服务器时打印出一条行，如：</p><details class="mcp-en"><summary>英文对照</summary><p>Connecting to the weather server prints a line like:</p></details><p><em>text</em></p><pre><code>Connected over protocol 2026-07-28 with tools: [&quot;get_alerts&quot;, &quot;get_forecast&quot;]</code></pre><p>没有 <code>ANTHROPIC_API_KEY</code> ，客户端在此行之后停止，并打印如何设置密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>Without an \`ANTHROPIC_API_KEY\`, the client stops after this line and prints how to set the key.</p></details><h2 id="工作原理-5" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理-5" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>当用户提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When the user submits a query:</p></details><ol><li>客户端将查询和服务器的工具定义发送给Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client sends the query and the server&#39;s tool definitions to Claude</p></details><ol start="2"><li>Claude决定使用哪些工具，如果有的话。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Claude decides which tools, if any, to use</p></details><ol start="3"><li>客户端通过 MCP 会话执行每个请求的工具，并对照其输出计划验证结构化结果</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. The client executes every requested tool through the MCP session and validates structured results against their output schemas</p></details><ol start="4"><li>工具结果，包括用 <code>is_error</code> 标记的失败，连同Claude自己的块一起送回Claude，没有改变</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Tool results, including failures marked with \`is_error\`, are sent back to Claude together with Claude&#39;s own blocks, unchanged</p></details><ol start="5"><li>步骤2至步骤4 重复，直到Claude回答时没有工具调用或 <code>MAX_TOOL_TURNS</code> 被达到</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Steps 2 through 4 repeat until Claude answers without a tool call or \`MAX_TOOL_TURNS\` is reached</p></details><ol start="6"><li>收集的文本显示在终端中</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. The collected text is displayed in the terminal</p></details><h2 id="最佳实践-4" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-4" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>添加上下文到进程错误 MCP 和 API 模型边界</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add context to errors at process, MCP, and model API boundaries</p></details><ul><li>发送一个被拒绝的工具调用回作为 <code>tool_result</code> 与 <code>is_error</code> 设置，所以每个 <code>tool_use</code> 得到一个答案</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Send a rejected tool call back to Claude as a \`tool_result\` with \`is_error\` set, so every \`tool_use\` gets an answer</p></details><ul><li>报告单个查询错误，而不结束交互式会话</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Report individual query errors without terminating the interactive session</p></details><ol start="2"><li>对话历史</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Conversation History</p></details><ul><li>食物助理完全回到他们到达时思考障碍和他们的签名</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Feed assistant blocks back exactly as they arrived, thinking blocks and their signatures included</p></details><ul><li>将每个请求上的工具列表传递给Claude，这样Claude就可以不停地调用工具横跨转弯</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Pass the tool list on every request so Claude can keep calling tools across turns</p></details><ul><li>限制每个查询的工具转弯次数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Cap the number of tool turns per query</p></details><ol start="3"><li>资源管理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Resource Management</p></details><p>-在清理过程中总是取消 MCP 会话</p><details class="mcp-en"><summary>英文对照</summary><p>- Always cancel the MCP session during cleanup</p></details><ul><li>即使在连接或聊天-浏览操作失败时，确保清理运行</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Ensure cleanup runs even when connection or chat-loop operations fail</p></details><p>-在会话活动时避免启动第二个服务器</p><details class="mcp-en"><summary>英文对照</summary><p>- Avoid starting a second server while a session is active</p></details><ol start="4"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Security</p></details><ul><li>安全地存储 API 密钥 <code>.env</code> 或环境</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in \`.env\` or the environment</p></details><ul><li>对照其申报的产出计划验证结构化工具结果</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate structured tool results against their declared output schemas</p></details><ul><li>仅连接到可信任的服务器和可执行命令</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Connect only to trusted servers and executable commands</p></details><h2 id="排查问题-4" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题-4" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器命令问题-1" tabindex="-1">服务器命令问题 <a class="header-anchor" href="#服务器命令问题-1" aria-label="Permalink to &quot;服务器命令问题&quot;">​</a></h3><p><code>cargo run --</code> 之后的论证必须形成完整的命令。 解释的服务器脚本需要运行时间：</p><details class="mcp-en"><summary>英文对照</summary><p>The arguments after \`cargo run --\` must form a complete command. Interpreted server scripts need their runtime:</p></details><p><em>bash</em></p><pre><code># Correct
cargo run -- python ./server/weather.py
cargo run -- node ./server/build/index.js

# Incorrect: a Python script is not necessarily executable by itself
cargo run -- ./server/weather.py</code></pre><p>如果找不到命令，请使用其绝对路径，或者在您 <code>PATH</code> 中验证它。</p><details class="mcp-en"><summary>英文对照</summary><p>If a command cannot be found, use its absolute path or verify it is available in your \`PATH\`.</p></details><h3 id="环境文件问题" tabindex="-1">环境文件问题 <a class="header-anchor" href="#环境文件问题" aria-label="Permalink to &quot;环境文件问题&quot;">​</a></h3><p><code>.env</code> 文件是可选的。 当它缺失时，客户端读 <code>ANTHROPIC_API_KEY</code> 从环境。 当密钥未设置或空时，客户端会连接，打印服务器的工具，并带有设置密钥的指示退出。 导出密钥，或创建一个 <code>.env</code> 在客户端运行的目录中包含：</p><details class="mcp-en"><summary>英文对照</summary><p>The \`.env\` file is optional. When it is missing, the client reads \`ANTHROPIC_API_KEY\` from the environment. When the key is unset or empty, the client connects, prints the server&#39;s tools, and exits with instructions for setting the key. Export the key, or create a \`.env\` in the directory where the client runs that contains:</p></details><p><em>text</em></p><pre><code>ANTHROPIC_API_KEY=your-api-key-goes-here</code></pre><h3 id="工具和反应错误" tabindex="-1">工具和反应错误 <a class="header-anchor" href="#工具和反应错误" aria-label="Permalink to &quot;工具和反应错误&quot;">​</a></h3><ul><li><code>Unable to list tools from server</code> :验证服务器成功启动并进行通信 stdio</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Unable to list tools from server\`: Verify the server starts successfully and communicates over stdio</p></details><ul><li><code>[... failed: ...]</code> 输出中：服务器拒绝了工具调用。 也给Claude一个失败的 <code>tool_result</code> ，所以Claude可能用不同的论点来重试</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`[... failed: ...]\` in the output: The server rejected the tool call. The message also goes to Claude as a failed \`tool_result\`, so Claude may retry with different arguments</p></details><ul><li><code>Tool ... declares an output schema but returned no structured content</code> 或 <code>Structured content from tool ... does not match its output schema</code> :服务器的结果不能满足自己的 <code>outputSchema</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool ... declares an output schema but returned no structured content\` or \`Structured content from tool ... does not match its output schema\`: The server&#39;s result does not satisfy its own \`outputSchema\`</p></details><ul><li><code>Anthropic request failed with ...</code> :响应体遵循状态并命名原因，如无效密钥或信用不足</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Anthropic request failed with ...\`: The response body follows the status and names the cause, such as an invalid key or insufficient credits</p></details><ul><li><code>[Stopped after 10 tool-use turns]</code> :查询到达 <code>MAX_TOOL_TURNS</code> . 提高需要更多回合的工作流程的常数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`[Stopped after 10 tool-use turns]\`: The query reached \`MAX_TOOL_TURNS\`. Raise the constant for workflows that need more rounds</p></details><h2 id="下一步" tabindex="-1">下一步 <a class="header-anchor" href="#下一步" aria-label="Permalink to &quot;下一步&quot;">​</a></h2><h4 id="示例服务器" tabindex="-1">示例服务器 <a class="header-anchor" href="#示例服务器" aria-label="Permalink to &quot;示例服务器&quot;">​</a></h4><p><a href="/LearnAgent/mcp/zh/examples.html">示例服务器</a></p><p>查看我们的官方 MCP 服务器和执行的画廊</p><details class="mcp-en"><summary>英文对照</summary><p>Check out our gallery of official MCP servers and implementations</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,1402)])])}const f=a(r,[["render",i]]);export{q as __pageData,f as default};
