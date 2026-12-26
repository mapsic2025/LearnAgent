---
title: "构建 MCP 客户端"
outline: 2
prev: false
next: false
editLink: false
---

# 构建 MCP 客户端

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/develop/build-client.mdx)

> Build an MCP client
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

::: tip LearnAgent 提示
以下为上游的多语言示例，部分操作需要模型服务或联网。只想在本地练习 Python，可先做[模拟 CloudWatch 实验](/mcp/python)。
:::

动手开发可以接入 MCP 服务器的客户端。

<details class="mcp-en"><summary>英文对照</summary><p>Get started building your own client that can integrate with all MCP servers.</p></details>

本教程将构建一个由大语言模型驱动、能连接 MCP 服务器的聊天机器人客户端。

<details class="mcp-en"><summary>英文对照</summary><p>In this tutorial, you'll learn how to build an LLM-powered chatbot client that connects to MCP servers.</p></details>

开始之前，建议先阅读构建 MCP 服务器的教程，了解客户端和服务器如何通信。

[构建 MCP 服务器](/mcp/zh/docs/2026-07-28/develop/build-server)

<details class="mcp-en"><summary>英文对照</summary><p>Before you begin, it helps to have gone through our Build an MCP Server tutorial so you can understand how clients and servers communicate.</p></details>

#### Python

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-python)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- 一台运行 macOS、Windows 或 Linux 的计算机。

<details class="mcp-en"><summary>英文对照</summary><p>- macOS, Windows, or Linux computer</p></details>

- 已安装 Python 3.11 或更高版本。

<details class="mcp-en"><summary>英文对照</summary><p>- Python 3.11 or higher installed</p></details>

- 已安装最新版 `uv`。

<details class="mcp-en"><summary>英文对照</summary><p>- Latest version of &#96;uv&#96; installed</p></details>

- 必须使用 Python MCP SDK 2.4.0 或更高版本，参见 SDK 文档。

[Python MCP SDK](https://github.com/modelcontextprotocol/python-sdk) · [SDK documentation](https://py.sdk.modelcontextprotocol.io/)

<details class="mcp-en"><summary>英文对照</summary><p>- You must use the Python MCP SDK 2.4.0 or higher (see the SDK documentation)</p></details>

## 配置开发环境

首先用 `uv` 创建 Python 项目。

<details class="mcp-en"><summary>英文对照</summary><p>First, create a new Python project with &#96;uv&#96;:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create project directory&#10;uv init mcp-client&#10;cd mcp-client&#10;&#10;# Create virtual environment&#10;uv venv&#10;&#10;# Activate virtual environment&#10;source .venv/bin/activate&#10;&#10;# Install required packages&#10;uv add mcp anthropic python-dotenv&#10;&#10;# Create our main file&#10;touch client.py</code></pre>

*powershell Windows*

<pre v-pre><code># Create project directory&#10;uv init mcp-client&#10;cd mcp-client&#10;&#10;# Create virtual environment&#10;uv venv&#10;&#10;# Activate virtual environment&#10;.venv\Scripts\activate&#10;&#10;# Install required packages&#10;uv add mcp anthropic python-dotenv&#10;&#10;# Create our main file&#10;new-item client.py</code></pre>

## 配置 API 密钥

你需要从 Claude Console 获取 Anthropic API 密钥。

[Claude Console](https://platform.claude.com/keys/api-keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Claude Console.</p></details>

创建 `.env` 文件存放密钥。

<details class="mcp-en"><summary>英文对照</summary><p>Create a &#96;.env&#96; file to store it:</p></details>

*bash*

<pre v-pre><code>echo "ANTHROPIC_API_KEY=your-api-key-goes-here" &gt; .env</code></pre>

把 `.env` 加到 `.gitignore` 中。

<details class="mcp-en"><summary>英文对照</summary><p>Add &#96;.env&#96; to your &#96;.gitignore&#96;:</p></details>

*bash*

<pre v-pre><code>echo ".env" &gt;&gt; .gitignore</code></pre>

**警告**

注意保管 `ANTHROPIC_API_KEY`，不要把它提交到版本控制系统。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your &#96;ANTHROPIC_API_KEY&#96; secure!</p></details>

## 创建客户端

### 导入依赖与初始化

首先在客户端代码中导入依赖并定义常量。

<details class="mcp-en"><summary>英文对照</summary><p>First, let's set up our imports and constants in &#96;client.py&#96;:</p></details>

*python*

<pre v-pre><code>import asyncio&#10;import json&#10;import os&#10;import signal&#10;import sys&#10;from contextlib import AsyncExitStack&#10;&#10;from anthropic import Anthropic&#10;from dotenv import load_dotenv&#10;from mcp import Client, MCPError, StdioServerParameters&#10;from mcp_types import CallToolResult, EmbeddedResource, ImageContent, Implementation, TextContent, TextResourceContents&#10;&#10;load_dotenv()  # load environment variables from .env&#10;&#10;ANTHROPIC_MODEL = "claude-haiku-5-5"&#10;# The model thinks adaptively unless told otherwise, and max_tokens caps thinking&#10;# plus the reply, so leave room for both.&#10;MAX_TOKENS = 10000&#10;MAX_TOOL_TURNS = 10&#10;SYSTEM_PROMPT = "You are a helpful assistant. Use the available tools when they help answer the question."&#10;# Image types the Messages API accepts.&#10;SUPPORTED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/gif", "image/webp"}</code></pre>

`mcp_types` 包含协议的类型定义，安装 `mcp` 时会一同安装。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcp_types&#96; holds the protocol's types. It is installed along with &#96;mcp&#96;.</p></details>

### 客户端基本结构

接下来创建一个类，保存与服务器的连接。

<details class="mcp-en"><summary>英文对照</summary><p>Next, let's create the class that holds the connection and the conversation:</p></details>

*python*

<pre v-pre><code>class MCPClient:&#10;    def __init__(self):&#10;        # Initialize session and client objects&#10;        self.client: Client | None = None&#10;        self.exit_stack = AsyncExitStack()&#10;        self._anthropic: Anthropic | None = None&#10;        self.tools: list[dict] = []&#10;        self.messages: list[dict] = []&#10;&#10;    @property&#10;    def anthropic(self) -&gt; Anthropic:&#10;        """Lazy-initialize Anthropic client when needed"""&#10;        if self._anthropic is None:&#10;            self._anthropic = Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))&#10;        return self._anthropic</code></pre>

程序通过同一个 `Client` 对象与服务器通信。列出工具和调用工具都是这个对象的方法。`messages` 保存对话，让 Claude 能够回答后续问题。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Client&#96; is the single object your program talks to the server through. Listing the tools and calling one are both methods on it. &#96;messages&#96; holds the conversation, so Claude can answer follow-up questions.</p></details>

接下来各节中的方法都应写在这个类里。

<details class="mcp-en"><summary>英文对照</summary><p>The methods in the following sections go inside the &#96;MCPClient&#96; class, so indent them one level when you add them.</p></details>

### 管理服务器连接

接下来添加连接服务器的方法。

<details class="mcp-en"><summary>英文对照</summary><p>Next, we'll add the method that connects to a server:</p></details>

*python*

<pre v-pre><code>async def connect_to_server(self, server_command: list[str]):&#10;    """Connect to an MCP server&#10;&#10;    Args:&#10;        server_command: The command that starts the server, and its arguments&#10;    """&#10;    server_params = StdioServerParameters(command=server_command[0], args=server_command[1:])&#10;&#10;    # Client launches the command itself when given StdioServerParameters.&#10;    # "auto", the SDK's default, probes server/discover, falling back to the&#10;    # 2025-11-25 handshake.&#10;    self.client = await self.exit_stack.enter_async_context(&#10;        Client(&#10;            server_params,&#10;            mode="auto",&#10;            client_info=Implementation(name="mcp-client-python", version="1.0.0"),&#10;        )&#10;    )&#10;&#10;    # The tools are listed once, here; this client doesn't follow later changes.&#10;    response = await self.client.list_tools()&#10;    self.tools = [&#10;        {"name": tool.name, "description": tool.description, "input_schema": tool.input_schema}&#10;        for tool in response.tools&#10;    ]&#10;    print(&#10;        f"\nConnected over protocol {self.client.protocol_version} with tools:",&#10;        [tool.name for tool in response.tools],&#10;    )</code></pre>

`StdioServerParameters` 描述启动服务器的命令。`Client` 根据该配置把服务器作为子进程启动，通过 stdio 通信并确定协议版本。方法返回后，`AsyncExitStack` 仍保持连接，直到 `cleanup` 将它关闭。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;StdioServerParameters&#96; describes the command that starts the server. Given one, &#96;Client&#96; launches the server as a subprocess, talks to it over stdio, and agrees a protocol version with it. The &#96;AsyncExitStack&#96; keeps the connection open after this method returns, until &#96;cleanup&#96; closes it.</p></details>

### 转换工具结果

MCP 和Messages API使用不同的内容块，因此在它去Claude之前，一个工具结果必须转换。 将此函数添加到 `MCPClient` 类上：

<details class="mcp-en"><summary>英文对照</summary><p>MCP and the Messages API use different content blocks, so a tool result has to be converted before it goes to Claude. Add this function above the &#96;MCPClient&#96; class:</p></details>

*python*

<pre v-pre><code>def tool_result_content(result: CallToolResult) -&gt; list[dict]:&#10;    """Translate an MCP tool result into content for an Anthropic tool_result.&#10;&#10;    MCP and Anthropic content blocks differ, so each kind is converted. A kind&#10;    the model cannot take becomes a placeholder rather than vanishing, so the&#10;    model knows something was there.&#10;    """&#10;    content: list[dict] = []&#10;    for block in result.content:&#10;        if isinstance(block, TextContent):&#10;            content.append({"type": "text", "text": block.text})&#10;        elif isinstance(block, ImageContent) and block.mime_type in SUPPORTED_IMAGE_TYPES:&#10;            content.append(&#10;                {&#10;                    "type": "image",&#10;                    "source": {"type": "base64", "media_type": block.mime_type, "data": block.data},&#10;                }&#10;            )&#10;        elif isinstance(block, EmbeddedResource) and isinstance(block.resource, TextResourceContents):&#10;            content.append({"type": "text", "text": block.resource.text})&#10;        else:&#10;            content.append({"type": "text", "text": f"[unsupported result type: {block.type}]"})&#10;&#10;    content = [block for block in content if block.get("text") != ""]&#10;    has_text = any(isinstance(block, TextContent) and block.text for block in result.content)&#10;    if result.structured_content is not None and not has_text:&#10;        content.append({"type": "text", "text": json.dumps(result.structured_content)})&#10;&#10;    return content</code></pre>

文本和辅助图像被传递，文本资源成为其文本。 其它任何东西，如音频，都成为占位符。 空文本被丢弃，因为消息 API 拒绝空文本块。 如果结果有结构化的内容但没有文本，Claude会得到结构化的内容作为JSON.

<details class="mcp-en"><summary>英文对照</summary><p>Text and supported images are passed on, and a text resource becomes its text. Anything else, such as audio, becomes a placeholder. Empty text is dropped, because the Messages API rejects empty text blocks. If a result has structured content but no text, Claude gets the structured content as JSON.</p></details>

### 查询处理逻辑

现在让我们加入处理查询和处理工具调用的核心功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's add the core functionality for processing queries and handling tool calls:</p></details>

*python*

<pre v-pre><code>async def process_query(self, query: str) -&gt; str:&#10;    """Process a query using Claude and available tools"""&#10;    history_length = len(self.messages)&#10;    self.messages.append({"role": "user", "content": query})&#10;&#10;    final_text = []&#10;&#10;    for turn in range(MAX_TOOL_TURNS + 1):&#10;        response = self.anthropic.messages.create(&#10;            model=ANTHROPIC_MODEL,&#10;            max_tokens=MAX_TOKENS,&#10;            system=SYSTEM_PROMPT,&#10;            messages=self.messages,&#10;            tools=self.tools,&#10;        )&#10;&#10;        if response.stop_reason == "refusal":&#10;            # Drop the refused query so a follow-up doesn't send it again.&#10;            del self.messages[history_length:]&#10;            final_text.append("[The model declined to answer; the query is not kept in history]")&#10;            break&#10;&#10;        final_text.extend(content.text for content in response.content if content.type == "text")&#10;&#10;        if response.stop_reason == "max_tokens":&#10;            final_text.append("[Reply cut off at the max_tokens limit]")&#10;            break&#10;        if response.stop_reason != "tool_use":&#10;            # The API rejects an empty assistant message, so an empty reply isn't kept.&#10;            if response.content:&#10;                self.messages.append({"role": "assistant", "content": response.content})&#10;            break&#10;        if turn == MAX_TOOL_TURNS:&#10;            final_text.append(f"[Stopped after {MAX_TOOL_TURNS} tool-use turns]")&#10;            break&#10;&#10;        tool_results = []&#10;        for tool_use in (content for content in response.content if content.type == "tool_use"):&#10;            final_text.append(f"[Calling tool {tool_use.name} with args {tool_use.input}]")&#10;            try:&#10;                # call_tool validates the result against the declared schema.&#10;                result = await self.client.call_tool(tool_use.name, tool_use.input)&#10;            except MCPError as error:&#10;                # A rejected call is the model's mistake to correct, so it goes&#10;                # back as a failed tool_result rather than ending the query.&#10;                # Every tool_use still needs a matching result.&#10;                final_text.append(f"[{tool_use.name} failed: {error}]")&#10;                tool_results.append(&#10;                    {&#10;                        "type": "tool_result",&#10;                        "tool_use_id": tool_use.id,&#10;                        "content": f"Tool call {tool_use.name} failed: {error}",&#10;                        "is_error": True,&#10;                    }&#10;                )&#10;                continue&#10;&#10;            # structured_content is data the application can use directly.&#10;            if isinstance(result.structured_content, list):&#10;                final_text.append(f"[{tool_use.name} returned {len(result.structured_content)} items]")&#10;&#10;            tool_results.append(&#10;                {&#10;                    "type": "tool_result",&#10;                    "tool_use_id": tool_use.id,&#10;                    "content": tool_result_content(result),&#10;                    "is_error": bool(result.is_error),&#10;                }&#10;            )&#10;&#10;        self.messages.append({"role": "assistant", "content": response.content})&#10;        self.messages.append({"role": "user", "content": tool_results})&#10;&#10;    return "\n".join(final_text)</code></pre>

方法将对话发送给Claude，并在Claude要求工具的同时循环。 每个转弯都像Claude返回时一样重播助理消息，包括思维块，并在一个用户消息中回答其全部 `tool_use` 块。 API拒绝对话两人不排队。

<details class="mcp-en"><summary>英文对照</summary><p>The method sends the conversation to Claude and loops while Claude asks for tools. Each turn replays the assistant message exactly as Claude returned it, thinking blocks included, and answers all of its &#96;tool_use&#96; blocks in a single user message. The Messages API rejects a conversation where those two do not line up.</p></details>

`stop_reason` 说Claude为何停下来，客户处理每个案件：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;stop_reason&#96; says why Claude stopped, and the client handles each case:</p></details>

- `tool_use` :Claude想调用工具。 客户端运行它们并延续循环，最多为 `MAX_TOOL_TURNS` 发。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;tool_use&#96;: Claude wants to call tools. The client runs them and continues the loop, for up to &#96;MAX_TOOL_TURNS&#96; rounds.</p></details>

- `max_tokens` :答复被断。 客户端出示部分回复，表示不完整，且不保留在谈话中。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;max_tokens&#96;: the reply was cut off. The client shows the partial reply, says that it is incomplete, and doesn't keep it in the conversation.</p></details>

- `refusal` :Claude拒绝回答。 客户端如此表示，并删除对话中的查询。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;refusal&#96;: Claude declined to answer. The client says so, and removes the query from the conversation.</p></details>

-其他的，通常 `end_turn` :客户端将答复视为完整。

<details class="mcp-en"><summary>英文对照</summary><p>- Anything else, usually &#96;end_turn&#96;: the client treats the reply as complete.</p></details>

没有这些检查，拒绝或断层答复可能看起来是空洞的答案。

<details class="mcp-en"><summary>英文对照</summary><p>Without these checks, a refused or cut-off reply could look like an empty answer.</p></details>

工具调用可以有两种方式失败。 如果工具本身失败， `call_tool` 返回一个结果，并设定 `is_error` 。 如果调用没有通过，例如因为服务器拒绝或连接关闭， `call_tool` 会提高一个 `MCPError` . 两者都作为失败的工具结果回到Claude，这样它就可以自我纠正，再试一次。 如果结果与工具的输出方案不匹配， `call_tool` 会引起不同的错误，从而结束查询，并显示给用户。

<details class="mcp-en"><summary>英文对照</summary><p>A tool call can fail in two ways. If the tool itself fails, &#96;call_tool&#96; returns a result with &#96;is_error&#96; set. If the call doesn't go through, for example because the server rejects it or the connection closes, &#96;call_tool&#96; raises an &#96;MCPError&#96;. Both go back to Claude as a failed tool result, so it can correct itself and try again. If a result doesn't match the tool's output schema, &#96;call_tool&#96; raises a different error, which ends the query and is shown to the user.</p></details>

### 交互式聊天界面

现在我们要添加聊天循环和清理功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now we'll add the chat loop and cleanup functionality:</p></details>

*python*

<pre v-pre><code>async def chat_loop(self):&#10;    """Run an interactive chat loop"""&#10;    print("\nMCP Client Started!")&#10;    print("Type your queries, 'clear' to forget the conversation, or 'quit' to exit.")&#10;&#10;    while True:&#10;        # input() blocks, so keep it off the event loop.&#10;        try:&#10;            query = (await asyncio.to_thread(input, "\nQuery: ")).strip()&#10;        except EOFError:&#10;            break&#10;&#10;        if query.lower() == "quit":&#10;            break&#10;        if not query:&#10;            continue&#10;        if query.lower() == "clear":&#10;            self.messages.clear()&#10;            print("\nConversation cleared.")&#10;            continue&#10;&#10;        history_length = len(self.messages)&#10;        try:&#10;            response = await self.process_query(query)&#10;            print("\n" + response)&#10;        except Exception as e:&#10;            # Drop the failed query so a follow-up doesn't send it again.&#10;            del self.messages[history_length:]&#10;            print(f"\nError: {str(e)}")</code></pre>

*python*

<pre v-pre><code>async def cleanup(self):&#10;    """Clean up resources"""&#10;    await self.exit_stack.aclose()</code></pre>

`input()` 块，所以它运行在工作进程的线上。 这使得事件循环在您输入时可以自由服务连接。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;input()&#96; blocks, so it runs on a worker thread. That keeps the event loop free to service the connection while you type.</p></details>

### 主要入口

最后，我们补充一下主要执行逻辑，课外：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, we'll add the main execution logic, outside the class:</p></details>

*python*

<pre v-pre><code>async def main():&#10;    if len(sys.argv) &lt; 2:&#10;        print("Usage: uv run client.py &lt;server_command&gt; [args...]", file=sys.stderr)&#10;        sys.exit(1)&#10;&#10;    client = MCPClient()&#10;    try:&#10;        await client.connect_to_server(sys.argv[1:])&#10;&#10;        # Check if we have a valid API key to continue&#10;        api_key = os.getenv("ANTHROPIC_API_KEY")&#10;        if not api_key:&#10;            print("\nNo ANTHROPIC_API_KEY found. To query these tools with Claude, set your API key:")&#10;            print("  export ANTHROPIC_API_KEY=your-api-key-here")&#10;            return&#10;&#10;        await client.chat_loop()&#10;    finally:&#10;        await client.cleanup()&#10;&#10;&#10;if __name__ == "__main__":&#10;    # Ctrl-C exits at once; otherwise Python waits for the thread blocked in input().&#10;    signal.signal(signal.SIGINT, signal.SIG_DFL)&#10;    asyncio.run(main())</code></pre>

没有API密钥，客户端仍然连接并列出服务器的工具，这样就可以先检查连接。

<details class="mcp-en"><summary>英文对照</summary><p>Without an API key, the client still connects and lists the server's tools, so you can check the connection first.</p></details>

您可以在这里找到完整的文件 `client.py` 。

[here](https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-python/client.py)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete &#96;client.py&#96; file here.</p></details>

## 关键组件详解

### 1. 客户端初始化

- `MCPClient` 班级持有连接，工具列表和对话

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;MCPClient&#96; class holds the connection, the tool list and the conversation</p></details>

- Anthropic客户端只有在最初需要时才会创建，因此 MCP 连接在没有API密钥的情况下工作

<details class="mcp-en"><summary>英文对照</summary><p>- The Anthropic client is created only when it is first needed, so the MCP connection works without an API key</p></details>

### 2. 服务器连接

- 接受启动 stdio 服务器的任何命令，并接受其参数

<details class="mcp-en"><summary>英文对照</summary><p>- Accepts any command that starts a stdio server, with its arguments</p></details>

- 启动服务器作为子进程

<details class="mcp-en"><summary>英文对照</summary><p>- Launches the server as a subprocess</p></details>

- 使用双方支持的最新协议版本，回到 `2025-11-25` 对旧服务器的握手

<details class="mcp-en"><summary>英文对照</summary><p>- Uses the newest protocol version that both sides support, falling back to the &#96;2025-11-25&#96; handshake for older servers</p></details>

- 打开连接后列出可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>- Lists the available tools once the connection is open</p></details>

### 3. 查询处理

- 继续谈话，所以后续问题的工作

<details class="mcp-en"><summary>英文对照</summary><p>- Keeps the conversation, so follow-up questions work</p></details>

- 运行每个工具调用一个转弯，然后回答他们全部在一个消息中

<details class="mcp-en"><summary>英文对照</summary><p>- Runs every tool call of a turn, then answers them all in one message</p></details>

- 继续循环，而Claude要求工具，直到 `MAX_TOOL_TURNS`

<details class="mcp-en"><summary>英文对照</summary><p>- Keeps looping while Claude asks for tools, up to &#96;MAX_TOOL_TURNS&#96;</p></details>

- 检查 `stop_reason` 报告停产和拒绝答复

<details class="mcp-en"><summary>英文对照</summary><p>- Checks &#96;stop_reason&#96; to report cut-off and refused replies</p></details>

### 4. 交互式接口

- 提供简单的命令行接口

<details class="mcp-en"><summary>英文对照</summary><p>- Provides a simple command-line interface</p></details>

- `clear` 开始新的对话， `quit` 退出

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;clear&#96; starts a new conversation, and &#96;quit&#96; exits</p></details>

- 报告失败的查询而不结束会话

<details class="mcp-en"><summary>英文对照</summary><p>- A failing query is reported without ending the session</p></details>

### 5. 资源管理

- `cleanup` 关闭连接并关闭服务器子进程

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;cleanup&#96; closes the connection and shuts the server subprocess down</p></details>

- `main` 在一个 `finally` 块中调用，所以它也运行在错误之后

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;main&#96; calls it in a &#96;finally&#96; block, so it also runs after an error</p></details>

- Ctrl -C立刻阻止客户

<details class="mcp-en"><summary>英文对照</summary><p>- Ctrl-C stops the client at once</p></details>

## 常见定制项

1. 工具处理

<details class="mcp-en"><summary>英文对照</summary><p>1. Tool Handling</p></details>

- 修改 `process_query()` 处理特定工具类型

<details class="mcp-en"><summary>英文对照</summary><p>- Modify &#96;process_query()&#96; to handle specific tool types</p></details>

- 调整 `MAX_TOOL_TURNS` ，允许每次查询多或少轮工具调用

<details class="mcp-en"><summary>英文对照</summary><p>- Adjust &#96;MAX_TOOL_TURNS&#96; to allow more or fewer rounds of tool calls per query</p></details>

- 添加工具调用时的自定义错误处理

<details class="mcp-en"><summary>英文对照</summary><p>- Add custom error handling for tool calls</p></details>

- 实施针对具体工具的响应格式

<details class="mcp-en"><summary>英文对照</summary><p>- Implement tool-specific response formatting</p></details>

2. 响应处理

<details class="mcp-en"><summary>英文对照</summary><p>2. Response Processing</p></details>

- 定制工具结果格式化方法

<details class="mcp-en"><summary>英文对照</summary><p>- Customize how tool results are formatted</p></details>

- 添加响应过滤或转换

<details class="mcp-en"><summary>英文对照</summary><p>- Add response filtering or transformation</p></details>

- 实施自定义记录

<details class="mcp-en"><summary>英文对照</summary><p>- Implement custom logging</p></details>

3. 用户界面

<details class="mcp-en"><summary>英文对照</summary><p>3. User Interface</p></details>

- 添加图形用户界面或网络界面

<details class="mcp-en"><summary>英文对照</summary><p>- Add a GUI or web interface</p></details>

- 执行丰富的控制台输出

<details class="mcp-en"><summary>英文对照</summary><p>- Implement rich console output</p></details>

- 添加命令历史或自动补全

<details class="mcp-en"><summary>英文对照</summary><p>- Add command history or auto-completion</p></details>

## 运行客户端

要运行客户端，请通过启动服务器的命令：

<details class="mcp-en"><summary>英文对照</summary><p>To run your client, pass it the command that starts the server:</p></details>

*bash*

<pre v-pre><code>uv run client.py uv --directory /path/to/server run server.py # Python server&#10;uv run client.py node /path/to/build/index.js # Node.js server</code></pre>

**说明**

如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： `uv run client.py uv --directory .../quickstart-resources/weather-server-python run weather.py`

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-python)

<details class="mcp-en"><summary>英文对照</summary><p>If you're continuing the weather tutorial from the server quickstart, your command might look something like this: &#96;uv run client.py uv --directory .../quickstart-resources/weather-server-python run weather.py&#96;</p></details>

客户将：

<details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details>

1. 启动服务器并连接到它

<details class="mcp-en"><summary>英文对照</summary><p>1. Start the server and connect to it</p></details>

2. 列出可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details>

3. 启动交互式聊天会话，您可以在此进行：

<details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details>

- 输入查询

<details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details>

-见工具处决

<details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details>

- 得到Claude的答复

<details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details>

以下是一个实例，说明如果连接到服务器上的天气服务器，它应该是什么样子：快速启动：

<details class="mcp-en"><summary>英文对照</summary><p>Here's an example of what it should look like if connected to the weather server from the server quickstart:</p></details>

![示意图](/mcp-images/client-claude-cli-python.png)

## 工作原理

当您提交查询时：

<details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details>

1. 客户端在谈话中添加了您的查询

<details class="mcp-en"><summary>英文对照</summary><p>1. The client adds your query to the conversation</p></details>

2. 谈话连同工具描述一起送到Claude

<details class="mcp-en"><summary>英文对照</summary><p>2. The conversation is sent to Claude along with the tool descriptions</p></details>

3. Claude决定使用哪些工具(如果有的话)

<details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details>

4. 客户端通过服务器执行任何请求的工具调用

<details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details>

5. 结果被送回Claude，步骤3到5重复，而Claude不断要求工具，直到 `MAX_TOOL_TURNS`

<details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude, and steps 3 to 5 repeat while Claude keeps asking for tools, up to &#96;MAX_TOOL_TURNS&#96;</p></details>

6. Claude给出了自然语言的响应

<details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details>

7. 反应会显示给你

<details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

- 检查 `result.is_error` ，因为一个失败的工具返回一个结果而不是提高

<details class="mcp-en"><summary>英文对照</summary><p>- Check &#96;result.is_error&#96;, because a failing tool returns a result rather than raising</p></details>

- 检查 `stop_reason` ，所以断句或拒绝答复不会被误认为是完整的

<details class="mcp-en"><summary>英文对照</summary><p>- Check &#96;stop_reason&#96;, so a cut-off or refused reply is not mistaken for a complete one</p></details>

- 保持工具循环封顶，这样一个永远无法解决的查询仍然返回

<details class="mcp-en"><summary>英文对照</summary><p>- Keep the tool loop capped so a query that never settles still returns</p></details>

- 提供有意义的错误信息

<details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details>

- 处理连接问题

<details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details>

2. 资源管理

<details class="mcp-en"><summary>英文对照</summary><p>2. Resource Management</p></details>

- 总是关闭连接，例如在 `finally` 块中

<details class="mcp-en"><summary>英文对照</summary><p>- Always close the connection, for example in a &#96;finally&#96; block</p></details>

-只要需要服务器就打开

<details class="mcp-en"><summary>英文对照</summary><p>- Keep it open for as long as you need the server</p></details>

- 处理服务器断开

<details class="mcp-en"><summary>英文对照</summary><p>- Handle server disconnections</p></details>

3. 安全

<details class="mcp-en"><summary>英文对照</summary><p>3. Security</p></details>

- 安全存储 API 密钥 `.env`

<details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in &#96;.env&#96;</p></details>

- 验证服务器的响应

<details class="mcp-en"><summary>英文对照</summary><p>- Validate server responses</p></details>

- 工具权限要小心

<details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with tool permissions</p></details>

4. 工具名称

<details class="mcp-en"><summary>英文对照</summary><p>4. Tool Names</p></details>

- 工具名称可按此处指定的格式验证

[工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools)

<details class="mcp-en"><summary>英文对照</summary><p>- Tool names can be validated according to the format specified here</p></details>

-如果工具名称符合指定格式，则不应失败 MCP 客户端的验证

<details class="mcp-en"><summary>英文对照</summary><p>- If a tool name conforms to the specified format, it should not fail validation by an MCP client</p></details>

## 排查问题

### 服务器命令问题

- 自己运行服务器命令，检查它是否启动

<details class="mcp-en"><summary>英文对照</summary><p>- Run the server command on its own first, to check that it starts</p></details>

-如果相对路径不起作用，使用绝对路径

<details class="mcp-en"><summary>英文对照</summary><p>- Use absolute paths if relative paths aren't working</p></details>

-对于一个 Python 是一个 `uv` 项目的服务器，使用 `uv --directory <folder> run <file>` ，使其运行时具有自己的依赖性

<details class="mcp-en"><summary>英文对照</summary><p>- For a Python server that is a &#96;uv&#96; project, use &#96;uv --directory &lt;folder&gt; run &lt;file&gt;&#96;, so that it runs with its own dependencies</p></details>

-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)

<details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\) in the path</p></details>

正确使用的实例：

<details class="mcp-en"><summary>英文对照</summary><p>Example of correct usage:</p></details>

*bash*

<pre v-pre><code># Relative path&#10;uv run client.py uv --directory ./weather run weather.py&#10;&#10;# Absolute path&#10;uv run client.py uv --directory /Users/username/projects/weather run weather.py&#10;&#10;# Windows path (either format works)&#10;uv run client.py uv --directory C:/projects/weather run weather.py&#10;uv run client.py uv --directory C:\\projects\\weather run weather.py</code></pre>

### 反应时间

- 第一次反应可能要30秒才能回来

<details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details>

-这是正常的，而且发生的时候：

<details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details>

- 服务器初始化

<details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details>

- Claude处理查询

<details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details>

- 工具正在执行中

<details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details>

-随后的反应通常更快

<details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details>

-在最初等待期间不要打断这一过程

<details class="mcp-en"><summary>英文对照</summary><p>- Don't interrupt the process during this initial waiting period</p></details>

### 常见错误消息

若见：

<details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details>

- `FileNotFoundError` :确保命令( `uv` , `node` )可用。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;FileNotFoundError&#96;: Ensure the command (&#96;uv&#96;, &#96;node&#96;) is available</p></details>

- `Connection closed` :检查您的服务器路径，并直接运行服务器命令，以查看是否启动

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Connection closed&#96;: Check your server path, and run the server command directly to see whether it starts</p></details>

- `Tool execution failed` :验证工具所需的环境变量已设定

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool execution failed&#96;: Verify the tool's required environment variables are set</p></details>

- `Timeout error` :考虑在 `Client` 上提高 `read_timeout_seconds`

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Timeout error&#96;: Consider raising &#96;read_timeout_seconds&#96; on the &#96;Client&#96;</p></details>

#### TypeScript

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-typescript)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- 一台运行 macOS、Windows 或 Linux 的计算机。

<details class="mcp-en"><summary>英文对照</summary><p>- macOS, Windows, or Linux computer</p></details>

- 安装20个或以上的节点

<details class="mcp-en"><summary>英文对照</summary><p>- Node.js 20 or higher installed</p></details>

- 安装最新版本的 `npm`

<details class="mcp-en"><summary>英文对照</summary><p>- Latest version of &#96;npm&#96; installed</p></details>

- API 自动键(克洛德)

<details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details>

## 配置开发环境

首先，让我们创造和建立我们的项目：

<details class="mcp-en"><summary>英文对照</summary><p>First, let's create and set up our project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create project directory&#10;mkdir mcp-client-typescript&#10;cd mcp-client-typescript&#10;&#10;# Initialize npm project&#10;npm init -y&#10;&#10;# Install dependencies&#10;npm install @anthropic-ai/sdk @modelcontextprotocol/client dotenv&#10;&#10;# Install dev dependencies&#10;npm install -D @types/node typescript&#10;&#10;# Create source file&#10;touch index.ts</code></pre>

*powershell Windows*

<pre v-pre><code># Create project directory&#10;md mcp-client-typescript&#10;cd mcp-client-typescript&#10;&#10;# Initialize npm project&#10;npm init -y&#10;&#10;# Install dependencies&#10;npm install @anthropic-ai/sdk @modelcontextprotocol/client dotenv&#10;&#10;# Install dev dependencies&#10;npm install -D @types/node typescript&#10;&#10;# Create source file&#10;new-item index.ts</code></pre>

更新您的 `package.json` 设置 `type: "module"` 和一个构建脚本：

<details class="mcp-en"><summary>英文对照</summary><p>Update your &#96;package.json&#96; to set &#96;type: "module"&#96; and a build script:</p></details>

*json package.json*

<pre v-pre><code>{&#10;  "type": "module",&#10;  "scripts": {&#10;    "build": "tsc &amp;&amp; node -e \"require('fs').chmodSync('build/index.js', '755')\""&#10;  }&#10;}</code></pre>

在您的工程根中创建一个 `tsconfig.json` :

<details class="mcp-en"><summary>英文对照</summary><p>Create a &#96;tsconfig.json&#96; in the root of your project:</p></details>

*json tsconfig.json*

<pre v-pre><code>{&#10;  "compilerOptions": {&#10;    "target": "ES2022",&#10;    "module": "Node16",&#10;    "moduleResolution": "Node16",&#10;    "types": ["node"],&#10;    "outDir": "./build",&#10;    "rootDir": "./",&#10;    "strict": true,&#10;    "esModuleInterop": true,&#10;    "skipLibCheck": true,&#10;    "forceConsistentCasingInFileNames": true&#10;  },&#10;  "include": ["index.ts"],&#10;  "exclude": ["node_modules"]&#10;}</code></pre>

## 配置 API 密钥

你需要从 Claude Console 获取 Anthropic API 密钥。

[Claude Console](https://platform.claude.com/keys/api-keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Claude Console.</p></details>

创建 `.env` 文件存放密钥。

<details class="mcp-en"><summary>英文对照</summary><p>Create a &#96;.env&#96; file to store it:</p></details>

*bash*

<pre v-pre><code>echo "ANTHROPIC_API_KEY=&lt;your key here&gt;" &gt; .env</code></pre>

把 `.env` 加到 `.gitignore` 中。

<details class="mcp-en"><summary>英文对照</summary><p>Add &#96;.env&#96; to your &#96;.gitignore&#96;:</p></details>

*bash*

<pre v-pre><code>echo ".env" &gt;&gt; .gitignore</code></pre>

**警告**

注意保管 `ANTHROPIC_API_KEY`，不要把它提交到版本控制系统。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your &#96;ANTHROPIC_API_KEY&#96; secure!</p></details>

## 创建客户端

### 客户端基本结构

首先，让我们建立进口，并在 `index.ts` 中创建基本的客户类：

<details class="mcp-en"><summary>英文对照</summary><p>First, let's set up our imports and create the basic client class in &#96;index.ts&#96;:</p></details>

*typescript*

<pre v-pre><code>import { Anthropic } from "@anthropic-ai/sdk";&#10;import {&#10;  ContentBlockParam,&#10;  MessageParam,&#10;  Tool,&#10;  ToolResultBlockParam,&#10;  ToolUseBlock,&#10;} from "@anthropic-ai/sdk/resources/messages/messages.mjs";&#10;import { Client } from "@modelcontextprotocol/client";&#10;import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";&#10;import readline from "readline/promises";&#10;import dotenv from "dotenv";&#10;&#10;dotenv.config();&#10;&#10;const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;&#10;if (!ANTHROPIC_API_KEY) {&#10;  throw new Error("ANTHROPIC_API_KEY is not set");&#10;}&#10;&#10;const MODEL = "claude-haiku-5-5";&#10;// The model thinks adaptively unless told otherwise, and max_tokens caps&#10;// thinking plus the reply, so leave room for both.&#10;const MAX_TOKENS = 10000;&#10;const MAX_TOOL_TURNS = 10;&#10;&#10;class MCPClient {&#10;  private mcp: Client;&#10;  private anthropic: Anthropic;&#10;  private transport: StdioClientTransport | null = null;&#10;  private tools: Tool[] = [];&#10;&#10;  constructor() {&#10;    this.anthropic = new Anthropic({&#10;      apiKey: ANTHROPIC_API_KEY,&#10;    });&#10;    // 'auto' probes server/discover, falling back to the 2025-11-25 handshake.&#10;    // The SDK's default is 'legacy'.&#10;    this.mcp = new Client(&#10;      { name: "mcp-client-cli", version: "1.0.0" },&#10;      { versionNegotiation: { mode: "auto" } },&#10;    );&#10;  }&#10;  // methods will go here&#10;}</code></pre>

### 管理服务器连接

接下来，我们将实施连接到一个 MCP 服务器的方法：

<details class="mcp-en"><summary>英文对照</summary><p>Next, we'll implement the method to connect to an MCP server:</p></details>

*typescript*

<pre v-pre><code>async connectToServer(serverScriptPath: string) {&#10;  try {&#10;    const isJs = serverScriptPath.endsWith(".js");&#10;    const isPy = serverScriptPath.endsWith(".py");&#10;    if (!isJs &amp;&amp; !isPy) {&#10;      throw new Error("Server script must be a .js or .py file");&#10;    }&#10;    const command = isPy&#10;      ? process.platform === "win32"&#10;        ? "python"&#10;        : "python3"&#10;      : process.execPath;&#10;&#10;    this.transport = new StdioClientTransport({&#10;      command,&#10;      args: [serverScriptPath],&#10;    });&#10;    await this.mcp.connect(this.transport);&#10;&#10;    const toolsResult = await this.mcp.listTools();&#10;    this.tools = toolsResult.tools.map((tool) =&gt; {&#10;      return {&#10;        name: tool.name,&#10;        description: tool.description,&#10;        input_schema: tool.inputSchema,&#10;      };&#10;    });&#10;    console.log(&#10;      "Connected to server with tools:",&#10;      this.tools.map(({ name }) =&gt; name)&#10;    );&#10;  } catch (e) {&#10;    console.log("Failed to connect to MCP server: ", e);&#10;    throw e;&#10;  }&#10;}</code></pre>

### 查询处理逻辑

现在让我们加入处理查询和处理工具调用的核心功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's add the core functionality for processing queries and handling tool calls:</p></details>

*typescript*

<pre v-pre><code>async processQuery(query: string) {&#10;  const messages: MessageParam[] = [&#10;    {&#10;      role: "user",&#10;      content: query,&#10;    },&#10;  ];&#10;&#10;  let response = await this.anthropic.messages.create({&#10;    model: MODEL,&#10;    max_tokens: MAX_TOKENS,&#10;    messages,&#10;    tools: this.tools,&#10;  });&#10;&#10;  const finalText: string[] = [];&#10;&#10;  for (let turn = 0; turn &lt; MAX_TOOL_TURNS; turn++) {&#10;    const toolUses: ToolUseBlock[] = [];&#10;&#10;    for (const block of response.content) {&#10;      if (block.type === "text") {&#10;        finalText.push(block.text);&#10;      } else if (block.type === "tool_use") {&#10;        toolUses.push(block);&#10;      }&#10;    }&#10;&#10;    if (toolUses.length === 0) {&#10;      return finalText.join("\n");&#10;    }&#10;&#10;    const toolResults: ToolResultBlockParam[] = [];&#10;    for (const toolUse of toolUses) {&#10;      const toolArgs = toolUse.input as { [x: string]: unknown } | undefined;&#10;      finalText.push(&#10;        `[Calling tool ${toolUse.name} with args ${JSON.stringify(toolArgs)}]`&#10;      );&#10;&#10;      const result = await this.mcp.callTool({&#10;        name: toolUse.name,&#10;        arguments: toolArgs,&#10;      });&#10;&#10;      toolResults.push({&#10;        type: "tool_result",&#10;        tool_use_id: toolUse.id,&#10;        content: result.content&#10;          .filter((block) =&gt; block.type === "text")&#10;          .map((block) =&gt; block.text)&#10;          .join("\n"),&#10;        is_error: result.isError === true,&#10;      });&#10;    }&#10;&#10;    messages.push({&#10;      role: "assistant",&#10;      content: response.content as unknown as ContentBlockParam[],&#10;    });&#10;    messages.push({ role: "user", content: toolResults });&#10;&#10;    response = await this.anthropic.messages.create({&#10;      model: MODEL,&#10;      max_tokens: MAX_TOKENS,&#10;      messages,&#10;      tools: this.tools,&#10;    });&#10;  }&#10;&#10;  // The turn cap was hit. Keep the last response's text. If it asked for&#10;  // more tools, say they were not run.&#10;  let wantsTools = false;&#10;  for (const block of response.content) {&#10;    if (block.type === "text") {&#10;      finalText.push(block.text);&#10;    } else if (block.type === "tool_use") {&#10;      wantsTools = true;&#10;    }&#10;  }&#10;  if (wantsTools) {&#10;    finalText.push(`[Stopped after ${MAX_TOOL_TURNS} tool-use turns]`);&#10;  }&#10;  return finalText.join("\n");&#10;}</code></pre>

每个转弯在调用服务器前收集每个 `tool_use` 块，然后将整个助手按返回时(包括思维块)向后发送，然后一个用户消息每个调用时会持有一个 `tool_result` 块。 `callTool` 返回一个 `CallToolResult` ，其 `content` 是块列表，这就是为什么代码在读 `.text` 前缩窄为 `text` 块的原因。 失败的工具不会扔到这里：它用 `isError` 设定来回答，然后将国旗传到 `is_error` ，让Claude读到信息，尝试其他的东西。 每一份请求都携带 `tools` ，因此Claude可以不停地调用工具直到得到答案，最多可以有 `MAX_TOOL_TURNS` 发。

<details class="mcp-en"><summary>英文对照</summary><p>Each turn collects every &#96;tool_use&#96; block before calling the server, then sends the whole assistant turn back as returned (thinking blocks included) followed by one user message holding a &#96;tool_result&#96; block per call. &#96;callTool&#96; returns a &#96;CallToolResult&#96; whose &#96;content&#96; is a list of blocks, which is why the code narrows to &#96;text&#96; blocks before reading &#96;.text&#96;. A tool that fails does not throw here: it answers with &#96;isError&#96; set, and passing that flag on as &#96;is_error&#96; lets Claude read the message and try something else. Every request carries &#96;tools&#96;, so Claude can keep calling tools until it has an answer, up to &#96;MAX_TOOL_TURNS&#96; rounds.</p></details>

### 交互式聊天界面

现在我们要添加聊天循环和清理功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now we'll add the chat loop and cleanup functionality:</p></details>

*typescript*

<pre v-pre><code>async chatLoop() {&#10;  const rl = readline.createInterface({&#10;    input: process.stdin,&#10;    output: process.stdout,&#10;  });&#10;  // rl.question() doesn't reject on stdin EOF on its own. Wire its close&#10;  // event to an AbortSignal so EOF (Ctrl-D) and SIGINT both unblock it.&#10;  const ac = new AbortController();&#10;  const onClose = () =&gt; ac.abort();&#10;  rl.on("close", onClose);&#10;  const onSigint = () =&gt; rl.close();&#10;  process.once("SIGINT", onSigint);&#10;&#10;  try {&#10;    console.log("\nMCP Client Started!");&#10;    console.log("Type your queries or 'quit' to exit.");&#10;&#10;    while (true) {&#10;      let message: string;&#10;      try {&#10;        message = await rl.question("\nQuery: ", { signal: ac.signal });&#10;      } catch {&#10;        break;&#10;      }&#10;&#10;      if (message.toLowerCase() === "quit") {&#10;        break;&#10;      }&#10;      const response = await this.processQuery(message);&#10;      console.log("\n" + response);&#10;    }&#10;  } finally {&#10;    process.off("SIGINT", onSigint);&#10;    rl.off("close", onClose);&#10;    rl.close();&#10;  }&#10;}&#10;&#10;async cleanup() {&#10;  await this.mcp.close();&#10;}</code></pre>

关闭stdin(Ctrl-D)或按下 Ctrl-C 中止待决 `rl.question()` 并断开循环，所以客户端到达 `cleanup()` ，并带有状态 0 退出，而不是以 `ERR_USE_AFTER_CLOSE` 失败。

<details class="mcp-en"><summary>英文对照</summary><p>Closing stdin (Ctrl-D) or pressing Ctrl-C aborts the pending &#96;rl.question()&#96; and breaks out of the loop, so the client reaches &#96;cleanup()&#96; and exits with status 0 instead of failing with &#96;ERR_USE_AFTER_CLOSE&#96;.</p></details>

### 主要入口

最后，我们补充主要执行逻辑：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, we'll add the main execution logic:</p></details>

*typescript*

<pre v-pre><code>async function main() {&#10;  if (process.argv.length &lt; 3) {&#10;    console.log("Usage: node build/index.js &lt;path_to_server_script&gt;");&#10;    return;&#10;  }&#10;  const mcpClient = new MCPClient();&#10;  try {&#10;    await mcpClient.connectToServer(process.argv[2]);&#10;    await mcpClient.chatLoop();&#10;  } catch (e) {&#10;    console.error("Error:", e);&#10;    await mcpClient.cleanup();&#10;    process.exit(1);&#10;  } finally {&#10;    await mcpClient.cleanup();&#10;    process.exit(0);&#10;  }&#10;}&#10;&#10;main();</code></pre>

## 运行客户端

用任何 MCP 服务器运行客户端：

<details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details>

*bash*

<pre v-pre><code># Build TypeScript&#10;npm run build&#10;&#10;# Run the client&#10;node build/index.js path/to/server.py # python server&#10;node build/index.js path/to/build/index.js # node server</code></pre>

**说明**

如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： `node build/index.js .../quickstart-resources/weather-server-typescript/build/index.js`

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-typescript)

<details class="mcp-en"><summary>英文对照</summary><p>If you're continuing the weather tutorial from the server quickstart, your command might look something like this: &#96;node build/index.js .../quickstart-resources/weather-server-typescript/build/index.js&#96;</p></details>

客户将：

<details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details>

1. 连接到指定的服务器

<details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details>

2. 列出可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details>

3. 启动交互式聊天会话，您可以在此进行：

<details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details>

- 输入查询

<details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details>

-见工具处决

<details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details>

- 得到Claude的答复

<details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details>

## 工作原理

当您提交查询时：

<details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details>

1. 客户端从服务器获取可用的工具列表

<details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details>

2. 您的查询随工具描述一起发送给 Claude

<details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details>

3. Claude决定使用哪些工具(如果有的话)

<details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details>

4. 客户端通过服务器执行每个请求的工具调用

<details class="mcp-en"><summary>英文对照</summary><p>4. The client executes every requested tool call through the server</p></details>

5. 助手转身，所有工具结果都回Claude，一次请求，工具再次附着

<details class="mcp-en"><summary>英文对照</summary><p>5. The assistant turn and all tool results go back to Claude in one request, with the tools attached again</p></details>

6. Claude要么请求更多的工具(循环允许最多 `MAX_TOOL_TURNS` 个回合)，要么提供自然语言响应

<details class="mcp-en"><summary>英文对照</summary><p>6. Claude either requests more tools (the loop allows up to &#96;MAX_TOOL_TURNS&#96; rounds) or provides a natural language response</p></details>

7. 反应会显示给你

<details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

- 使用 TypeScript 的类型系统来更好地检测错误

<details class="mcp-en"><summary>英文对照</summary><p>- Use TypeScript's type system for better error detection</p></details>

- 检查 `result.isError` 而不是期待一个失败的工具扔出

<details class="mcp-en"><summary>英文对照</summary><p>- Check &#96;result.isError&#96; rather than expecting a failing tool to throw</p></details>

- 提供有意义的错误信息

<details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details>

- 处理连接问题

<details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details>

2. 安全

<details class="mcp-en"><summary>英文对照</summary><p>2. Security</p></details>

- 安全存储 API 密钥 `.env`

<details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in &#96;.env&#96;</p></details>

- 验证服务器的响应

<details class="mcp-en"><summary>英文对照</summary><p>- Validate server responses</p></details>

- 工具权限要小心

<details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with tool permissions</p></details>

## 排查问题

### 服务器路径问题

- 双检查您服务器脚本的路径正确

<details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details>

-如果相对路径不起作用，则使用绝对路径

<details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn't working</p></details>

-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)

<details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\) in the path</p></details>

- 验证服务器文件有正确的扩展名(.js for Node.js或。py for Python )

<details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.js for Node.js or .py for Python)</p></details>

正确路径使用示例：

<details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details>

*bash*

<pre v-pre><code># Relative path&#10;node build/index.js ./server/build/index.js&#10;&#10;# Absolute path&#10;node build/index.js /Users/username/projects/mcp-server/build/index.js&#10;&#10;# Windows path (either format works)&#10;node build/index.js C:/projects/mcp-server/build/index.js&#10;node build/index.js C:\\projects\\mcp-server\\build\\index.js</code></pre>

### 反应时间

- 第一次反应可能要30秒才能回来

<details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details>

-这是正常的，而且发生的时候：

<details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details>

- 服务器初始化

<details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details>

- Claude处理查询

<details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details>

- 工具正在执行中

<details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details>

-随后的反应通常更快

<details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details>

-在最初等待期间不要打断这一过程

<details class="mcp-en"><summary>英文对照</summary><p>- Don't interrupt the process during this initial waiting period</p></details>

### 常见错误消息

若见：

<details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details>

- `Error: Cannot find module` :检查您的构建文件夹并确保 TypeScript 汇编成功

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Error: Cannot find module&#96;: Check your build folder and ensure TypeScript compilation succeeded</p></details>

- `Connection closed` :检查您的服务器路径，并直接运行服务器命令，以查看是否启动

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Connection closed&#96;: Check your server path, and run the server command directly to see whether it starts</p></details>

- `Tool execution failed` :验证工具所需的环境变量已设定

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool execution failed&#96;: Verify the tool's required environment variables are set</p></details>

- `ANTHROPIC_API_KEY is not set` :检查您的。env文件和环境变量

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;ANTHROPIC_API_KEY is not set&#96;: Check your .env file and environment variables</p></details>

- `TypeError` :确保您使用正确的类型来进行工具参数

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;TypeError&#96;: Ensure you're using the correct types for tool arguments</p></details>

- `BadRequestError` :确保您有足够的信用额度访问 Anthropic API

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;BadRequestError&#96;: Ensure you have enough credits to access the Anthropic API</p></details>

#### Java

**说明**

这个客户端使用 MCP 协议版本 2025-11-25 ，由Java SDK的最新稳定发布支持。 它连接到接受该版本的服务器，但不能连接到只接受 2026-07-28 的服务器。 见向后兼容性。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>This client uses MCP protocol version 2025-11-25, as supported by the latest stable release of the Java SDK. It connects to servers that accept that version, but not to servers that accept only 2026-07-28. See backward compatibility.</p></details>

**说明**

这是基于Spring AI MCP 的快速启动演示。自动配置和启动启动器。 要学习如何手动创建同步和async MCP 客户端，请查阅Java SDK客户端文档。

[Java SDK Client](https://java.sdk.modelcontextprotocol.io/)

<details class="mcp-en"><summary>英文对照</summary><p>This is a quickstart demo based on Spring AI MCP auto-configuration and boot starters. To learn how to create sync and async MCP Clients manually, consult the Java SDK Client documentation.</p></details>

这个例子说明了如何构建一个交互式聊天器，将Spring AI的 模型上下文协议 ( MCP )与勇敢搜索 MCP 服务器结合。 该应用程序创建了一个对话界面，由Anthropic的Claude AI模型提供动力，可以通过Brave Search进行互联网搜索，使得自然语言与实时网络数据互动成为可能。 您可以在此找到此教程的完整代码。

[Brave Search MCP Server](https://github.com/modelcontextprotocol/servers-archived/tree/main/src/brave-search) · [参考链接](https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/web-search/brave-chatbot)

<details class="mcp-en"><summary>英文对照</summary><p>This example demonstrates how to build an interactive chatbot that combines Spring AI's Model Context Protocol (MCP) with the Brave Search MCP Server. The application creates a conversational interface powered by Anthropic's Claude AI model that can perform internet searches through Brave Search, enabling natural language interactions with real-time web data. You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- Java17级或以上

<details class="mcp-en"><summary>英文对照</summary><p>- Java 17 or higher</p></details>

-马文3.6+

<details class="mcp-en"><summary>英文对照</summary><p>- Maven 3.6+</p></details>

- npm

- API 自动键(克洛德)

<details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details>

- 勇敢的搜索 API 密钥

<details class="mcp-en"><summary>英文对照</summary><p>- Brave Search API key</p></details>

## 配置开发环境

1. 安装 npm，包括 `npx` 。

[npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)

<details class="mcp-en"><summary>英文对照</summary><p>1. Install npm, which includes &#96;npx&#96;.</p></details>

2. 清除仓库：

<details class="mcp-en"><summary>英文对照</summary><p>2. Clone the repository:</p></details>

*bash*

<pre v-pre><code>git clone https://github.com/spring-projects/spring-ai-examples.git&#10;cd spring-ai-examples/model-context-protocol/web-search/brave-chatbot</code></pre>

3. 设置您的 API 密钥：

<details class="mcp-en"><summary>英文对照</summary><p>3. Set up your API keys:</p></details>

*bash*

<pre v-pre><code>export ANTHROPIC_API_KEY='your-anthropic-api-key-here'&#10;export BRAVE_API_KEY='your-brave-api-key-here'</code></pre>

4. 构建应用程序：

<details class="mcp-en"><summary>英文对照</summary><p>4. Build the application:</p></details>

*bash*

<pre v-pre><code>./mvnw clean install</code></pre>

5. 使用 Maven 运行应用程序：

<details class="mcp-en"><summary>英文对照</summary><p>5. Run the application using Maven:</p></details>

*bash*

<pre v-pre><code>./mvnw spring-boot:run</code></pre>

**警告**

确保你的 `ANTHROPIC_API_KEY` 和 `BRAVE_API_KEY` 钥匙的安全!

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your &#96;ANTHROPIC_API_KEY&#96; and &#96;BRAVE_API_KEY&#96; keys secure!</p></details>

## 工作原理

该应用程序通过多个组件将Spring AI与勇者搜索 MCP 服务器整合：

<details class="mcp-en"><summary>英文对照</summary><p>The application integrates Spring AI with the Brave Search MCP server through several components:</p></details>

### MCP 客户端配置

1. 需要的 pom.xml 依赖性：

<details class="mcp-en"><summary>英文对照</summary><p>1. Required dependencies in pom.xml:</p></details>

*xml*

<pre v-pre><code>&lt;dependency&gt;&#10;    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;&#10;    &lt;artifactId&gt;spring-ai-starter-mcp-client&lt;/artifactId&gt;&#10;&lt;/dependency&gt;&#10;&lt;dependency&gt;&#10;    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;&#10;    &lt;artifactId&gt;spring-ai-starter-model-anthropic&lt;/artifactId&gt;&#10;&lt;/dependency&gt;</code></pre>

2. 应用程序属性( application. yml):

<details class="mcp-en"><summary>英文对照</summary><p>2. Application properties (application.yml):</p></details>

*yml*

<pre v-pre><code>spring:&#10;  ai:&#10;    mcp:&#10;      client:&#10;        enabled: true&#10;        name: brave-search-client&#10;        version: 1.0.0&#10;        type: SYNC&#10;        request-timeout: 20s&#10;        stdio:&#10;          servers-configuration: classpath:/mcp-servers-config.json&#10;        toolcallback:&#10;          enabled: true&#10;    anthropic:&#10;      api-key: ${ANTHROPIC_API_KEY}</code></pre>

这激活了 `spring-ai-starter-mcp-client` ，以根据提供的服务器配置创建一个或多个 `McpClient` s. `spring.ai.mcp.client.toolcallback.enabled=true` 属性可以使工具回调机制，自动将所有 MCP 工具登记为Spring AI工具。 它默认是启用的。

<details class="mcp-en"><summary>英文对照</summary><p>This activates the &#96;spring-ai-starter-mcp-client&#96; to create one or more &#96;McpClient&#96;s based on the provided server configuration. The &#96;spring.ai.mcp.client.toolcallback.enabled=true&#96; property enables the tool callback mechanism, that automatically registers all MCP tool as spring ai tools. It is enabled by default.</p></details>

3. MCP 服务器配置 ( `mcp-servers-config.json` ):

<details class="mcp-en"><summary>英文对照</summary><p>3. MCP Server Configuration (&#96;mcp-servers-config.json&#96;):</p></details>

*json*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "brave-search": {&#10;      "command": "npx",&#10;      "args": ["-y", "@modelcontextprotocol/server-brave-search@0.6.2"],&#10;      "env": {&#10;        "BRAVE_API_KEY": "&lt;PUT YOUR BRAVE API KEY&gt;"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

### 聊天执行

聊天器使用Spring AI的聊天集成 MCP 工具执行：

<details class="mcp-en"><summary>英文对照</summary><p>The chatbot is implemented using Spring AI's ChatClient with MCP tool integration:</p></details>

*java*

<pre v-pre><code>var chatClient = chatClientBuilder&#10;    .defaultSystem("You are useful assistant, expert in AI and Java.")&#10;    .defaultTools(SyncMcpToolCallbackProvider.builder().mcpClients(mcpSyncClients).build())&#10;    .defaultAdvisors(MessageChatMemoryAdvisor.builder(MessageWindowChatMemory.builder().build()).build())&#10;    .build();</code></pre>

主要特点：

<details class="mcp-en"><summary>英文对照</summary><p>Key features:</p></details>

- 使用Claude AI模型来理解自然语言

<details class="mcp-en"><summary>英文对照</summary><p>- Uses Claude AI model for natural language understanding</p></details>

-通过 MCP 整合勇者搜索，以建立实时网络搜索能力

<details class="mcp-en"><summary>英文对照</summary><p>- Integrates Brave Search through MCP for real-time web search capabilities</p></details>

- 使用Message WindowChat Memory维持对话记忆

<details class="mcp-en"><summary>英文对照</summary><p>- Maintains conversation memory using MessageWindowChatMemory</p></details>

-作为交互式命令行应用程序运行

<details class="mcp-en"><summary>英文对照</summary><p>- Runs as an interactive command-line application</p></details>

### 构建和运行

*bash*

<pre v-pre><code>./mvnw clean install&#10;java -jar ./target/ai-mcp-brave-chatbot-0.0.1-SNAPSHOT.jar</code></pre>

或

<details class="mcp-en"><summary>英文对照</summary><p>or</p></details>

*bash*

<pre v-pre><code>./mvnw spring-boot:run</code></pre>

应用程序将启动一个交互式聊天会话，以便您提问。 聊天组在需要从互联网上找到信息时会使用勇者搜索来回答您的询问。

<details class="mcp-en"><summary>英文对照</summary><p>The application will start an interactive chat session where you can ask questions. The chatbot will use Brave Search when it needs to find information from the internet to answer your queries.</p></details>

聊天员可以：

<details class="mcp-en"><summary>英文对照</summary><p>The chatbot can:</p></details>

- 利用内在知识回答问题

<details class="mcp-en"><summary>英文对照</summary><p>- Answer questions using its built-in knowledge</p></details>

- 必要时使用勇敢的搜索进行网页搜索

<details class="mcp-en"><summary>英文对照</summary><p>- Perform web searches when needed using Brave Search</p></details>

- 记住谈话中以前的信息的背景

<details class="mcp-en"><summary>英文对照</summary><p>- Remember context from previous messages in the conversation</p></details>

- 综合多种来源的信息，以提供全面答案

<details class="mcp-en"><summary>英文对照</summary><p>- Combine information from multiple sources to provide comprehensive answers</p></details>

### 高级配置

MCP 客户端支持额外的配置选项：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP client supports additional configuration options:</p></details>

-通过 `McpClientCustomizer<McpClient.SyncSpec>` 或 `McpClientCustomizer<McpClient.AsyncSpec>` 豆类客户定制

<details class="mcp-en"><summary>英文对照</summary><p>- Client customization through &#96;McpClientCustomizer&lt;McpClient.SyncSpec&gt;&#96; or &#96;McpClientCustomizer&lt;McpClient.AsyncSpec&gt;&#96; beans</p></details>

- 具有多种传输类型的多个客户： `STDIO` 和 Streamable HTTP

<details class="mcp-en"><summary>英文对照</summary><p>- Multiple clients with multiple transport types: &#96;STDIO&#96; and Streamable HTTP</p></details>

- 与Spring AI的工具执行框架相结合

<details class="mcp-en"><summary>英文对照</summary><p>- Integration with Spring AI's tool execution framework</p></details>

- 客户自动初始化和生命周期管理

<details class="mcp-en"><summary>英文对照</summary><p>- Automatic client initialization and lifecycle management</p></details>

要连接到一个远程 MCP 服务器，请在 Streamable HTTP 上配置连接 URL:

<details class="mcp-en"><summary>英文对照</summary><p>To connect to a remote MCP server over Streamable HTTP, configure a connection URL:</p></details>

*properties*

<pre v-pre><code>spring.ai.mcp.client.streamable-http.connections.server1.url=http://localhost:8080</code></pre>

对于基于WebFlux的应用程序，您可以使用WebFlux启动器代替：

<details class="mcp-en"><summary>英文对照</summary><p>For WebFlux-based applications, you can use the WebFlux starter instead:</p></details>

*xml*

<pre v-pre><code>&lt;dependency&gt;&#10;    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;&#10;    &lt;artifactId&gt;spring-ai-starter-mcp-client-webflux&lt;/artifactId&gt;&#10;&lt;/dependency&gt;</code></pre>

这提供了类似的功能，但采用了基于WebFlux的 Streamable HTTP 传输执行，推荐用于生产部署。

<details class="mcp-en"><summary>英文对照</summary><p>This provides similar functionality but uses a WebFlux-based Streamable HTTP transport implementation, recommended for production deployments.</p></details>

#### Kotlin

**说明**

这个客户端使用 MCP 协议版本 2025-11-25 ，支持最新稳定发行的 Kotlin SDK. 它连接到接受该版本的服务器，但不能连接到只接受 2026-07-28 的服务器。 见向后兼容性。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>This client uses MCP protocol version 2025-11-25, as supported by the latest stable release of the Kotlin SDK. It connects to servers that accept that version, but not to servers that accept only 2026-07-28. See backward compatibility.</p></details>

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/kotlin-sdk/tree/main/samples/kotlin-mcp-client)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- 17号或17号以上

<details class="mcp-en"><summary>英文对照</summary><p>- JDK 17 or higher</p></details>

- API 自动键(克洛德)

<details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details>

## 配置开发环境

首先，我们安装 `java` 和 `gradle` 如果你还没有安装。 您可以从Oracle JDK官方网站下载 `java` . 验证您的 `java` 安装：

[official Oracle JDK website](https://www.oracle.com/java/technologies/downloads/)

<details class="mcp-en"><summary>英文对照</summary><p>First, let's install &#96;java&#96; and &#96;gradle&#96; if you haven't already. You can download &#96;java&#96; from official Oracle JDK website. Verify your &#96;java&#96; installation:</p></details>

*bash*

<pre v-pre><code>java --version</code></pre>

现在，让我们创建和设置你的项目：

<details class="mcp-en"><summary>英文对照</summary><p>Now, let's create and set up your project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create a new directory for our project&#10;mkdir kotlin-mcp-client&#10;cd kotlin-mcp-client&#10;&#10;# Initialize a new kotlin project&#10;gradle init</code></pre>

*powershell Windows*

<pre v-pre><code># Create a new directory for our project&#10;md kotlin-mcp-client&#10;cd kotlin-mcp-client&#10;# Initialize a new kotlin project&#10;gradle init</code></pre>

运行 `gradle init` 后，选择应用程序作为项目类型， Kotlin 作为编程语言。

<details class="mcp-en"><summary>英文对照</summary><p>After running &#96;gradle init&#96;, select Application as the project type, Kotlin as the programming language.</p></details>

或者，您可以使用 IntelliJ EIDO 工程向导创建一个 Kotlin 应用程序。

[IntelliJ IDEA project wizard](https://kotlinlang.org/docs/jvm-get-started.html)

<details class="mcp-en"><summary>英文对照</summary><p>Alternatively, you can create a Kotlin application using the IntelliJ IDEA project wizard.</p></details>

在创建项目后，将您 `build.gradle.kts` 的内容替换为：

<details class="mcp-en"><summary>英文对照</summary><p>After creating the project, replace the contents of your &#96;build.gradle.kts&#96; with:</p></details>

*kotlin build.gradle.kts*

<pre v-pre><code>// Check latest versions at https://github.com/modelcontextprotocol/kotlin-sdk/releases&#10;val mcpVersion = "0.16.0"&#10;val ktorVersion = "3.2.3"&#10;val anthropicVersion = "2.15.0"&#10;val slf4jVersion = "2.0.17"&#10;&#10;plugins {&#10;    kotlin("jvm") version "2.3.20"&#10;    id("com.gradleup.shadow") version "8.3.9"&#10;    application&#10;}&#10;&#10;version = "0.1.0"&#10;&#10;repositories {&#10;    mavenCentral()&#10;}&#10;&#10;application {&#10;    mainClass.set("MainKt")&#10;}&#10;&#10;dependencies {&#10;    implementation("io.modelcontextprotocol:kotlin-sdk:$mcpVersion")&#10;    implementation("io.ktor:ktor-client-cio:$ktorVersion")&#10;    implementation("com.anthropic:anthropic-java:$anthropicVersion")&#10;    implementation("org.slf4j:slf4j-simple:$slf4jVersion")&#10;}</code></pre>

校验所有设置是否正确：

<details class="mcp-en"><summary>英文对照</summary><p>Verify that everything is set up correctly:</p></details>

*bash*

<pre v-pre><code>./gradlew build</code></pre>

## 配置 API 密钥

你需要从 Claude Console 获取 Anthropic API 密钥。

[Claude Console](https://platform.claude.com/keys/api-keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Claude Console.</p></details>

设置您的 API 密钥：

<details class="mcp-en"><summary>英文对照</summary><p>Set up your API key:</p></details>

*bash*

<pre v-pre><code>export ANTHROPIC_API_KEY='your-anthropic-api-key-here'</code></pre>

**警告**

注意保管 `ANTHROPIC_API_KEY`，不要把它提交到版本控制系统。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your &#96;ANTHROPIC_API_KEY&#96; secure!</p></details>

## 创建客户端

### 客户端基本结构

首先，让我们创建基本的客户类：

<details class="mcp-en"><summary>英文对照</summary><p>First, let's create the basic client class:</p></details>

*kotlin*

<pre v-pre><code>private const val MODEL = "claude-haiku-5-5"&#10;// The model thinks adaptively unless told otherwise, and max_tokens caps thinking&#10;// plus the reply, so leave room for both.&#10;private const val MAX_TOKENS = 10_000L&#10;private const val MAX_TOOL_TURNS = 10&#10;&#10;class MCPClient(apiKey: String) : AutoCloseable {&#10;    private val anthropic = AnthropicOkHttpClient.builder()&#10;        .apiKey(apiKey)&#10;        .build()&#10;&#10;  private val mcp: Client = Client(&#10;        clientInfo = Implementation(name = "mcp-client-cli", version = "1.0.0")&#10;  )&#10;    private var serverProcess: Process? = null&#10;    private lateinit var tools: List&lt;ToolUnion&gt;&#10;&#10;    // methods will go here&#10;&#10;    override fun close() {&#10;        runBlocking {&#10;            mcp.close()&#10;        }&#10;        serverProcess?.destroy()&#10;        anthropic.close()&#10;    }&#10;}</code></pre>

### 管理服务器连接

接下来，我们将实施连接到一个 MCP 服务器的方法：

<details class="mcp-en"><summary>英文对照</summary><p>Next, we'll implement the method to connect to an MCP server:</p></details>

*kotlin*

<pre v-pre><code>suspend fun connectToServer(serverScriptPath: String) {&#10;    val command = buildList {&#10;        when (serverScriptPath.substringAfterLast(".")) {&#10;            "js" -&gt; add("node")&#10;            "py" -&gt; add(if (System.getProperty("os.name").lowercase().contains("win")) "python" else "python3")&#10;            "jar" -&gt; addAll(listOf("java", "-jar"))&#10;            else -&gt; throw IllegalArgumentException("Server script must be a .js, .py or .jar file")&#10;        }&#10;        add(serverScriptPath)&#10;    }&#10;&#10;    val process = ProcessBuilder(command).start()&#10;    serverProcess = process&#10;&#10;    val transport = StdioClientTransport(&#10;        input = process.inputStream.asSource().buffered(),&#10;        output = process.outputStream.asSink().buffered(),&#10;    )&#10;&#10;    mcp.connect(transport)&#10;&#10;    val toolsResult = mcp.listTools()&#10;    tools = toolsResult.tools.map { tool -&gt;&#10;        ToolUnion.ofTool(&#10;            Tool.builder()&#10;                .name(tool.name)&#10;                .description(tool.description ?: "")&#10;                .inputSchema(&#10;                    Tool.InputSchema.builder()&#10;                        .type(JsonValue.from(tool.inputSchema.type))&#10;                        .properties(tool.inputSchema.properties?.toJsonValue() ?: EmptyJsonObject.toJsonValue())&#10;                        .putAdditionalProperty("required", JsonValue.from(tool.inputSchema.required))&#10;                        .build(),&#10;                )&#10;                .build(),&#10;        )&#10;    }&#10;    println("Connected to server with tools: ${tools.joinToString(", ") { it.tool().get().name() }}")&#10;}</code></pre>

#### JsonObject.to JsonValue () 帮助者

这个帮助器将 kotlinx.serialization `JsonObject` 转换为 Anthropic SDK `JsonValue` 使用 Jackson:

<details class="mcp-en"><summary>英文对照</summary><p>This helper converts a kotlinx.serialization &#96;JsonObject&#96; to an Anthropic SDK &#96;JsonValue&#96; using Jackson:</p></details>

*kotlin*

<pre v-pre><code>private fun JsonObject.toJsonValue(): JsonValue {&#10;    val mapper = ObjectMapper()&#10;    val node = mapper.readTree(this.toString())&#10;    return JsonValue.fromJsonNode(node)&#10;}</code></pre>

### 查询处理逻辑

现在，让我们添加处理查询和处理工具调用的核心功能。 Claude可以一次请求几个工具，并在读完结果后可以要求更多，所以客户端运行一个循环：它执行每一个请求的工具，将所有结果都送回一个消息，并重复到Claude没有工具调用或 `MAX_TOOL_TURNS` 的回答被达到为止：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's add the core functionality for processing queries and handling tool calls. Claude can request several tools in one turn and can request more after reading their results, so the client runs a loop: it executes every requested tool, sends all of the results back in one message, and repeats until Claude answers without tool calls or &#96;MAX_TOOL_TURNS&#96; is reached:</p></details>

*kotlin*

<pre v-pre><code>suspend fun processQuery(query: String): String {&#10;    val messages = mutableListOf(&#10;        MessageParam.builder()&#10;            .role(MessageParam.Role.USER)&#10;            .content(query)&#10;            .build(),&#10;    )&#10;&#10;    var response = anthropic.messages().create(&#10;        MessageCreateParams.builder()&#10;            .model(MODEL)&#10;            .maxTokens(MAX_TOKENS)&#10;            .messages(messages)&#10;            .tools(tools)&#10;            .build(),&#10;    )&#10;&#10;    val finalText = mutableListOf&lt;String&gt;()&#10;&#10;    repeat(MAX_TOOL_TURNS) {&#10;        val toolUses = mutableListOf&lt;ToolUseBlock&gt;()&#10;        response.content().forEach { block -&gt;&#10;            when {&#10;                block.isText() -&gt; finalText.add(block.text().get().text())&#10;                block.isToolUse() -&gt; toolUses.add(block.toolUse().get())&#10;            }&#10;        }&#10;&#10;        if (toolUses.isEmpty()) return finalText.joinToString("\n")&#10;&#10;        val toolResults = toolUses.map { toolUse -&gt;&#10;            val toolArgs = toolUse._input().convert(object : TypeReference&lt;Map&lt;String, JsonValue&gt;&gt;() {})&#10;            finalText.add("[Calling tool ${toolUse.name()} with args $toolArgs]")&#10;&#10;            val result = mcp.callTool(&#10;                name = toolUse.name(),&#10;                arguments = toolArgs ?: emptyMap(),&#10;            )&#10;&#10;            // content is a list of block types, so forward only the text ones. MCP&#10;            // and Anthropic block shapes differ, so other kinds need converting.&#10;            ContentBlockParam.ofToolResult(&#10;                ToolResultBlockParam.builder()&#10;                    .toolUseId(toolUse.id())&#10;                    .content(result.content.filterIsInstance&lt;TextContent&gt;().joinToString("\n") { it.text })&#10;                    .apply { if (result.isError == true) isError(true) }&#10;                    .build(),&#10;            )&#10;        }&#10;&#10;        // Replay the full assistant turn, tool_use blocks included, then send&#10;        // every tool result of this turn in one user message.&#10;        messages.add(&#10;            MessageParam.builder()&#10;                .role(MessageParam.Role.ASSISTANT)&#10;                .contentOfBlockParams(response.content().map { it.toParam() })&#10;                .build(),&#10;        )&#10;        messages.add(&#10;            MessageParam.builder()&#10;                .role(MessageParam.Role.USER)&#10;                .contentOfBlockParams(toolResults)&#10;                .build(),&#10;        )&#10;&#10;        response = anthropic.messages().create(&#10;            MessageCreateParams.builder()&#10;                .model(MODEL)&#10;                .maxTokens(MAX_TOKENS)&#10;                .messages(messages)&#10;                .tools(tools)&#10;                .build(),&#10;        )&#10;    }&#10;&#10;    // The turn cap was hit. Keep the last response's text. If it asked for&#10;    // more tools, say they were not run.&#10;    var wantsTools = false&#10;    response.content().forEach { block -&gt;&#10;        when {&#10;            block.isText() -&gt; finalText.add(block.text().get().text())&#10;            block.isToolUse() -&gt; wantsTools = true&#10;        }&#10;    }&#10;    if (wantsTools) finalText.add("[Stopped after $MAX_TOOL_TURNS tool-use turns]")&#10;&#10;    return finalText.joinToString("\n")&#10;}</code></pre>

`callTool` 返回 a `CallToolResult` . 它 `content` 是一个块列表，这就是为什么代码在读 `.text` 前缩窄到 `TextContent` . 一个失败的工具不会扔到这里：它用 `isError` 设定来回答，然后通过 `ToolResultBlockParam` 将国旗传递给Claude，让Claude读下信息，尝试其他的东西。 每个工具结果都携带 `tool_use` 的 `id` 块解答，助手转回完全如返回，因此对话对下一个调用仍然有效。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;callTool&#96; returns a &#96;CallToolResult&#96;. Its &#96;content&#96; is a list of blocks, which is why the code narrows to &#96;TextContent&#96; before reading &#96;.text&#96;. A tool that fails does not throw here: it answers with &#96;isError&#96; set, and passing that flag on through &#96;ToolResultBlockParam&#96; lets Claude read the message and try something else. Every tool result carries the &#96;id&#96; of the &#96;tool_use&#96; block it answers, and the assistant turn goes back exactly as returned, so the conversation stays valid for the next call.</p></details>

### 交互式聊天

我们再加一个聊天圈：

<details class="mcp-en"><summary>英文对照</summary><p>We'll add the chat loop:</p></details>

*kotlin*

<pre v-pre><code>suspend fun chatLoop() {&#10;    println("\nMCP Client Started!")&#10;    println("Type your queries or 'quit' to exit.")&#10;&#10;    while (true) {&#10;        print("\nQuery: ")&#10;        val message = readlnOrNull() ?: break&#10;        if (message.trim().lowercase() == "quit") break&#10;&#10;        try {&#10;            val response = processQuery(message)&#10;            println("\n$response")&#10;        } catch (e: Exception) {&#10;            println("\nError: ${e.message}")&#10;        }&#10;    }&#10;}</code></pre>

### 主要切入点

最后，我们再增加主要执行功能：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, we'll add the main execution function:</p></details>

*kotlin*

<pre v-pre><code>fun main(args: Array&lt;String&gt;) = runBlocking {&#10;    require(args.isNotEmpty()) { "Usage: java -jar &lt;path&gt; &lt;path_to_server_script&gt;" }&#10;&#10;    val apiKey = System.getenv("ANTHROPIC_API_KEY")&#10;    require(!apiKey.isNullOrBlank()) { "ANTHROPIC_API_KEY environment variable is not set" }&#10;&#10;    val client = MCPClient(apiKey)&#10;    client.use {&#10;        client.connectToServer(args.first())&#10;        client.chatLoop()&#10;    }&#10;}</code></pre>

## 运行客户端

用任何 MCP 服务器运行客户端：

<details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details>

*bash*

<pre v-pre><code>./gradlew build&#10;&#10;# Run the client&#10;java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar path/to/server.jar # JVM server&#10;java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar path/to/server.py  # Python server&#10;java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar path/to/build/index.js # Node server</code></pre>

或者，您可以直接使用 Gradle 运行：

<details class="mcp-en"><summary>英文对照</summary><p>Alternatively, you can run directly with Gradle:</p></details>

*bash*

<pre v-pre><code>./gradlew run --args="path/to/server.jar"</code></pre>

**说明**

如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： `java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar .../samples/weather-stdio-server/build/libs/weather-stdio-server-0.1.0-all.jar`

<details class="mcp-en"><summary>英文对照</summary><p>If you're continuing the weather tutorial from the server quickstart, your command might look something like this: &#96;java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar .../samples/weather-stdio-server/build/libs/weather-stdio-server-0.1.0-all.jar&#96;</p></details>

客户将：

<details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details>

1. 连接到指定的服务器

<details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details>

2. 列出可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details>

3. 启动交互式聊天会话，您可以在此进行：

<details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details>

- 输入查询

<details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details>

-见工具处决

<details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details>

- 得到Claude的答复

<details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details>

## 工作原理

以下是一个高层次的工作流程计划：

<details class="mcp-en"><summary>英文对照</summary><p>Here's a high-level workflow schema:</p></details>

*mermaid*

<pre v-pre><code>---&#10;config:&#10;    theme: neutral&#10;---&#10;sequenceDiagram&#10;    actor User&#10;    participant Client&#10;    participant Claude&#10;    participant MCP_Server as MCP Server&#10;    participant Tools&#10;&#10;    User-&gt;&gt;Client: Send query&#10;    Client&lt;&lt;-&gt;&gt;MCP_Server: Get available tools&#10;    Client-&gt;&gt;Claude: Send query with tool descriptions&#10;    loop Until Claude answers without tool_use blocks, or MAX_TOOL_TURNS is reached&#10;        Claude--&gt;&gt;Client: Return tool_use blocks&#10;        Client-&gt;&gt;MCP_Server: Request every tool execution&#10;        MCP_Server-&gt;&gt;Tools: Execute chosen tools&#10;        Tools--&gt;&gt;MCP_Server: Return results&#10;        MCP_Server--&gt;&gt;Client: Send results&#10;        Client-&gt;&gt;Claude: Replay assistant turn, send all tool results in one message&#10;    end&#10;    Claude--&gt;&gt;Client: Provide final response&#10;    Client--&gt;&gt;User: Display response</code></pre>

当您提交查询时：

<details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details>

1. 客户端从服务器获取可用的工具列表

<details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details>

2. 您的查询随工具描述一起发送给 Claude

<details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details>

3. Claude决定使用哪些工具(如果有的话)

<details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details>

4. 客户端通过服务器执行每个请求的工具调用，并转发任何失败的调用的 `isError` 旗

<details class="mcp-en"><summary>英文对照</summary><p>4. The client executes every requested tool call through the server and forwards the &#96;isError&#96; flag of any call that failed</p></details>

5. 客户端重放助手转身，并将所有工具结果以一个消息的形式发回Claude，并再次附上工具描述

<details class="mcp-en"><summary>英文对照</summary><p>5. The client replays the assistant turn and sends all tool results back to Claude in one message, with the tool descriptions attached again</p></details>

6. 步骤3至步骤5 重复，直到Claude回答时没有工具调用或 `MAX_TOOL_TURNS` 被达到

<details class="mcp-en"><summary>英文对照</summary><p>6. Steps 3 to 5 repeat until Claude answers without tool calls or &#96;MAX_TOOL_TURNS&#96; is reached</p></details>

7. 反应会显示给你

<details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

- 检查 `result.isError` 每个工具结果，并用 `isError(true)` 转发，因为一个失败的工具用那面参数回答，而不是扔

<details class="mcp-en"><summary>英文对照</summary><p>- Check &#96;result.isError&#96; on every tool result and forward it with &#96;isError(true)&#96;, since a failing tool answers with that flag instead of throwing</p></details>

- 保持 `MAX_TOOL_TURNS` 使运行，不断请求工具停止可见消息

<details class="mcp-en"><summary>英文对照</summary><p>- Keep &#96;MAX_TOOL_TURNS&#96; in place so a run that keeps requesting tools stops with a visible message</p></details>

- 利用 Kotlin 的型号系统，明确模拟错误

<details class="mcp-en"><summary>英文对照</summary><p>- Leverage Kotlin's type system to model errors explicitly</p></details>

- 可能例外时，将外部工具和API调用区块 `try-catch`

<details class="mcp-en"><summary>英文对照</summary><p>- Wrap external tool and API calls in &#96;try-catch&#96; blocks when exceptions are possible</p></details>

- 提供明确和有意义的错误信息

<details class="mcp-en"><summary>英文对照</summary><p>- Provide clear and meaningful error messages</p></details>

- 处理网络超时和连接问题

<details class="mcp-en"><summary>英文对照</summary><p>- Handle network timeouts and connection issues gracefully</p></details>

2. 安全

<details class="mcp-en"><summary>英文对照</summary><p>2. Security</p></details>

- 安全存储 API 密钥和秘密 `local.properties` ，环境变量，或秘密管理器

<details class="mcp-en"><summary>英文对照</summary><p>- Store API keys and secrets securely in &#96;local.properties&#96;, environment variables, or secret managers</p></details>

- 验证所有外部反应，以避免意外或不安全的数据使用

<details class="mcp-en"><summary>英文对照</summary><p>- Validate all external responses to avoid unexpected or unsafe data usage</p></details>

-在使用工具时，要谨慎，有权限和信任界限

<details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with permissions and trust boundaries when using tools</p></details>

3. 环境

<details class="mcp-en"><summary>英文对照</summary><p>3. Environment</p></details>

-通过环境变量而不是硬编码设定 `ANTHROPIC_API_KEY`

<details class="mcp-en"><summary>英文对照</summary><p>- Set &#96;ANTHROPIC_API_KEY&#96; through environment variables rather than hardcoding</p></details>

- 使用 `.env` 适当 `.gitignore` 规则的文件，用于本地发展

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;.env&#96; files with appropriate &#96;.gitignore&#96; rules for local development</p></details>

## 排查问题

### 服务器路径问题

- 双检查您服务器脚本的路径正确

<details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details>

-如果相对路径不起作用，则使用绝对路径

<details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn't working</p></details>

-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)

<details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\) in the path</p></details>

-确保安装所需的运行时间(Java的java,Node.js的npm，或uv的 Python )

<details class="mcp-en"><summary>英文对照</summary><p>- Make sure that the required runtime is installed (java for Java, npm for Node.js, or uv for Python)</p></details>

- 验证服务器文件有正确的扩展名(Java的。jar，节点的。js或。py的 Python )

<details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.jar for Java, .js for Node.js or .py for Python)</p></details>

正确路径使用示例：

<details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details>

*bash*

<pre v-pre><code># Relative path&#10;java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar ./server/build/libs/server.jar&#10;&#10;# Absolute path&#10;java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar /Users/username/projects/mcp-server/build/libs/server.jar&#10;&#10;# Windows path (either format works)&#10;java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar C:/projects/mcp-server/build/libs/server.jar&#10;java -jar build/libs/kotlin-mcp-client-0.1.0-all.jar C:\\projects\\mcp-server\\build\\libs\\server.jar</code></pre>

### 构建问题

- 使用 `./gradlew build` 或 `./gradlew shadowJar` (不是 `./gradlew jar` ) 创建带有所有依赖性的阴影 JAR

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;./gradlew build&#96; or &#96;./gradlew shadowJar&#96; (not &#96;./gradlew jar&#96;) to create the shadow JAR with all dependencies</p></details>

-如果您得到 JDK 版本错误，请确保您安装的 JDK是 17 或更高版本

<details class="mcp-en"><summary>英文对照</summary><p>- If you get JDK version errors, ensure your installed JDK is version 17 or higher</p></details>

### 反应时间

- 第一次反应可能要30秒才能回来

<details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details>

-这是正常的，而且发生的时候：

<details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details>

- 服务器初始化

<details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details>

- Claude处理查询

<details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details>

- 工具正在执行中

<details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details>

-随后的反应通常更快

<details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details>

-在最初等待期间不要打断这一过程

<details class="mcp-en"><summary>英文对照</summary><p>- Don't interrupt the process during this initial waiting period</p></details>

### 常见错误消息

若见：

<details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details>

- `Connection closed` :检查您的服务器路径，并直接运行服务器命令，以查看是否启动

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Connection closed&#96;: Check your server path, and run the server command directly to see whether it starts</p></details>

- `Tool execution failed` :验证工具所需的环境变量已设定

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool execution failed&#96;: Verify the tool's required environment variables are set</p></details>

- `[Stopped after 10 tool-use turns]` :Claude在 `MAX_TOOL_TURNS` 耗尽时仍在请求工具，所以提高盖子或缩小查询范围。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;[Stopped after 10 tool-use turns]&#96;: Claude was still requesting tools when &#96;MAX_TOOL_TURNS&#96; ran out, so raise the cap or narrow the query</p></details>

- `ANTHROPIC_API_KEY is not set` :检查您的环境变量

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;ANTHROPIC_API_KEY is not set&#96;: Check your environment variables</p></details>

#### C\#

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/csharp-sdk/tree/main/samples/QuickstartClient)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- 10.0或以上网络

<details class="mcp-en"><summary>英文对照</summary><p>- .NET 10.0 or higher</p></details>

- API 自动键(克洛德)

<details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details>

- 视窗、Linux或macOS

<details class="mcp-en"><summary>英文对照</summary><p>- Windows, Linux, or macOS</p></details>

## 配置开发环境

首先，创建一个新的。NET项目：

<details class="mcp-en"><summary>英文对照</summary><p>First, create a new .NET project:</p></details>

*bash*

<pre v-pre><code>dotnet new console -n QuickstartClient&#10;cd QuickstartClient</code></pre>

然后，在您的项目中添加所需的依赖性：

<details class="mcp-en"><summary>英文对照</summary><p>Then, add the required dependencies to your project:</p></details>

*bash*

<pre v-pre><code>dotnet add package ModelContextProtocol&#10;dotnet add package Anthropic&#10;dotnet add package Microsoft.Extensions.Hosting&#10;dotnet add package Microsoft.Extensions.AI</code></pre>

## 配置 API 密钥

你需要从 Claude Console 获取 Anthropic API 密钥。

[Claude Console](https://platform.claude.com/keys/api-keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Claude Console.</p></details>

*bash*

<pre v-pre><code>dotnet user-secrets init&#10;dotnet user-secrets set "ANTHROPIC_API_KEY" "&lt;your key here&gt;"</code></pre>

## 创建客户端

### 客户端基本结构

首先，让我们在文件中设置基本的客户类 `Program.cs` :

<details class="mcp-en"><summary>英文对照</summary><p>First, let's setup the basic client class in the file &#96;Program.cs&#96;:</p></details>

*csharp*

<pre v-pre><code>using Anthropic;&#10;using Microsoft.Extensions.AI;&#10;using Microsoft.Extensions.Configuration;&#10;using Microsoft.Extensions.Hosting;&#10;using ModelContextProtocol.Client;&#10;&#10;var builder = Host.CreateApplicationBuilder(args);&#10;&#10;builder.Configuration&#10;    .AddEnvironmentVariables()&#10;    .AddUserSecrets&lt;Program&gt;();</code></pre>

这创造了一个。NET控制台应用程序的起始，该程序可以从用户机密读取API密钥。

<details class="mcp-en"><summary>英文对照</summary><p>This creates the beginnings of a .NET console application that can read the API key from user secrets.</p></details>

接下来，我们将设置 MCP 客户端：

<details class="mcp-en"><summary>英文对照</summary><p>Next, we'll setup the MCP Client:</p></details>

*csharp*

<pre v-pre><code>var (command, arguments) = GetCommandAndArguments(args);&#10;&#10;var clientTransport = new StdioClientTransport(new()&#10;{&#10;    Name = "Demo Server",&#10;    Command = command,&#10;    Arguments = arguments,&#10;});&#10;&#10;await using var mcpClient = await McpClient.CreateAsync(clientTransport);&#10;&#10;var tools = await mcpClient.ListToolsAsync();&#10;foreach (var tool in tools)&#10;{&#10;    Console.WriteLine($"Connected to server with tools: {tool.Name}");&#10;}</code></pre>

在 `Program.cs` 文件末尾添加此函数：

<details class="mcp-en"><summary>英文对照</summary><p>Add this function at the end of the &#96;Program.cs&#96; file:</p></details>

*csharp*

<pre v-pre><code>static (string command, string[] arguments) GetCommandAndArguments(string[] args)&#10;{&#10;    return args switch&#10;    {&#10;        [var script] when script.EndsWith(".py") =&gt; ("python", args),&#10;        [var script] when script.EndsWith(".js") =&gt; ("node", args),&#10;        [var script] when Directory.Exists(script) || (File.Exists(script) &amp;&amp; script.EndsWith(".csproj")) =&gt; ("dotnet", ["run", "--project", script, "--no-build"]),&#10;        _ =&gt; throw new NotSupportedException("An unsupported server script was provided. Supported scripts are .py, .js, or .csproj")&#10;    };&#10;}</code></pre>

这创造了一个 MCP 客户端，将连接到作为命令行参数提供的服务器。 然后它列出连接服务器上可用的工具。

<details class="mcp-en"><summary>英文对照</summary><p>This creates an MCP client that will connect to a server that is provided as a command line argument. It then lists the available tools from the connected server.</p></details>

### 查询处理逻辑

现在让我们加入处理查询和处理工具调用的核心功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's add the core functionality for processing queries and handling tool calls:</p></details>

*csharp*

<pre v-pre><code>using var anthropicClient = new AnthropicClient(new() { ApiKey = builder.Configuration["ANTHROPIC_API_KEY"] })&#10;    .AsIChatClient("claude-haiku-5-5")&#10;    .AsBuilder()&#10;    .UseFunctionInvocation()&#10;    .Build();&#10;&#10;var options = new ChatOptions&#10;{&#10;    MaxOutputTokens = 10000,&#10;    Tools = [.. tools]&#10;};&#10;&#10;Console.ForegroundColor = ConsoleColor.Green;&#10;Console.WriteLine("MCP Client Started!");&#10;Console.ResetColor();&#10;&#10;PromptForInput();&#10;while(Console.ReadLine() is string query &amp;&amp; !"exit".Equals(query, StringComparison.OrdinalIgnoreCase))&#10;{&#10;    if (string.IsNullOrWhiteSpace(query))&#10;    {&#10;        PromptForInput();&#10;        continue;&#10;    }&#10;&#10;    await foreach (var message in anthropicClient.GetStreamingResponseAsync(query, options))&#10;    {&#10;        Console.Write(message);&#10;    }&#10;    Console.WriteLine();&#10;&#10;    PromptForInput();&#10;}&#10;&#10;static void PromptForInput()&#10;{&#10;    Console.WriteLine("Enter a command (or 'exit' to quit):");&#10;    Console.ForegroundColor = ConsoleColor.Cyan;&#10;    Console.Write("&gt; ");&#10;    Console.ResetColor();&#10;}</code></pre>

## 关键组件详解

### 1. 客户端初始化

-客户端初始化使用 `McpClient.CreateAsync()` ，它设置了传输类型和命令来运行服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- The client is initialized using &#96;McpClient.CreateAsync()&#96;, which sets up the transport type and command to run the server.</p></details>

### 2. 服务器连接

- 支持 Python ,Node.js，和。NET服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- Supports Python, Node.js, and .NET servers.</p></details>

- 服务器开始使用参数中指定的命令。

<details class="mcp-en"><summary>英文对照</summary><p>- The server is started using the command specified in the arguments.</p></details>

- 用于与服务器通信的配置 stdio 。

<details class="mcp-en"><summary>英文对照</summary><p>- Configures to use stdio for communication with the server.</p></details>

- 启动会话和可用工具。

<details class="mcp-en"><summary>英文对照</summary><p>- Initializes the session and available tools.</p></details>

### 3. 查询处理

- 微软的Leverages Microsoft.Extensions.AI的聊天客户端。

[Microsoft.Extensions.AI](https://learn.microsoft.com/dotnet/ai/ai-extensions)

<details class="mcp-en"><summary>英文对照</summary><p>- Leverages Microsoft.Extensions.AI for the chat client.</p></details>

- 配置 `IChatClient` 以使用自动工具(功能)引用。

<details class="mcp-en"><summary>英文对照</summary><p>- Configures the &#96;IChatClient&#96; to use automatic tool (function) invocation.</p></details>

- 客户端读取用户输入，并发送给Claude.

<details class="mcp-en"><summary>英文对照</summary><p>- The client reads user input and sends it to Claude.</p></details>

-当Claude要求工具时，客户端在服务器上调用，并将结果发回Claude.

<details class="mcp-en"><summary>英文对照</summary><p>- When Claude asks for a tool, the client calls it on the server and sends the result back to Claude.</p></details>

-客户端显示Claude对用户的回应。

<details class="mcp-en"><summary>英文对照</summary><p>- The client displays Claude's response to the user.</p></details>

## 运行客户端

用任何 MCP 服务器运行客户端：

<details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details>

*bash*

<pre v-pre><code>dotnet run -- path/to/server.csproj # dotnet server&#10;dotnet run -- path/to/server.py # python server&#10;dotnet run -- path/to/server.js # node server</code></pre>

**说明**

如果你继续从服务器快速启动的天气辅导，你的命令可能看起来是这样： `dotnet run -- path/to/QuickstartWeatherServer` .

<details class="mcp-en"><summary>英文对照</summary><p>If you're continuing the weather tutorial from the server quickstart, your command might look something like this: &#96;dotnet run -- path/to/QuickstartWeatherServer&#96;.</p></details>

客户将：

<details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details>

1. 连接到指定的服务器

<details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details>

2. 列出可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details>

3. 启动交互式聊天会话，您可以在此进行：

<details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details>

- 输入查询

<details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details>

- 得到Claude的答复

<details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details>

4. 完成时退出会话

<details class="mcp-en"><summary>英文对照</summary><p>4. Exit the session when done</p></details>

以下是一个实例，说明如果连接到天气服务器的快速启动，它应该是什么样子：

<details class="mcp-en"><summary>英文对照</summary><p>Here's an example of what it should look like if connected to the weather server quickstart:</p></details>

![示意图](/mcp-images/quickstart-dotnet-client.png)

#### Ruby

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-ruby)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- 一台运行 macOS、Windows 或 Linux 的计算机。

<details class="mcp-en"><summary>英文对照</summary><p>- macOS, Windows, or Linux computer</p></details>

- Ruby 3.2.0或更高安装(Anthropic SDK要求)

[Anthropic SDK](https://github.com/anthropics/anthropic-sdk-ruby)

<details class="mcp-en"><summary>英文对照</summary><p>- Ruby 3.2.0 or higher installed (required by the Anthropic SDK)</p></details>

- API 自动键(克洛德)

<details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details>

## 配置开发环境

首先，创建一个新的Ruby项目：

<details class="mcp-en"><summary>英文对照</summary><p>First, create a new Ruby project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create project directory&#10;mkdir mcp-client&#10;cd mcp-client&#10;&#10;# Create a Gemfile&#10;bundle init&#10;&#10;# Add required dependencies&#10;bundle add anthropic dotenv mcp&#10;&#10;# Create our main file&#10;touch client.rb</code></pre>

*powershell Windows*

<pre v-pre><code># Create project directory&#10;mkdir mcp-client&#10;cd mcp-client&#10;&#10;# Create a Gemfile&#10;bundle init&#10;&#10;# Add required dependencies&#10;bundle add anthropic dotenv mcp&#10;&#10;# Create our main file&#10;new-item client.rb</code></pre>

## 配置 API 密钥

你需要从 Claude Console 获取 Anthropic API 密钥。

[Claude Console](https://platform.claude.com/keys/api-keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Claude Console.</p></details>

创建 `.env` 文件存放密钥。

<details class="mcp-en"><summary>英文对照</summary><p>Create a &#96;.env&#96; file to store it:</p></details>

*bash*

<pre v-pre><code>echo "ANTHROPIC_API_KEY=your-api-key-goes-here" &gt; .env</code></pre>

把 `.env` 加到 `.gitignore` 中。

<details class="mcp-en"><summary>英文对照</summary><p>Add &#96;.env&#96; to your &#96;.gitignore&#96;:</p></details>

*bash*

<pre v-pre><code>echo ".env" &gt;&gt; .gitignore</code></pre>

**警告**

注意保管 `ANTHROPIC_API_KEY`，不要把它提交到版本控制系统。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your &#96;ANTHROPIC_API_KEY&#96; secure!</p></details>

## 创建客户端

### 客户端基本结构

首先，让我们建立我们的要求并创建基本的客户阶层：

<details class="mcp-en"><summary>英文对照</summary><p>First, let's set up our requires and create the basic client class:</p></details>

*ruby*

<pre v-pre><code>require "anthropic"&#10;require "dotenv/load"&#10;require "json"&#10;require "mcp"&#10;&#10;class MCPClient&#10;  ANTHROPIC_MODEL = "claude-haiku-5-5"&#10;  # The model thinks adaptively unless told otherwise, and max_tokens caps thinking&#10;  # plus the reply, so leave room for both.&#10;  MAX_TOKENS = 10000&#10;  MAX_TOOL_TURNS = 10&#10;&#10;  def initialize&#10;    @mcp_client = nil&#10;    @transport = nil&#10;    @anthropic_client = nil&#10;  end&#10;&#10;  # methods will go here&#10;end</code></pre>

### 管理服务器连接

接下来，我们将实施连接到一个 MCP 服务器的方法：

<details class="mcp-en"><summary>英文对照</summary><p>Next, we'll implement the method to connect to an MCP server:</p></details>

*ruby*

<pre v-pre><code>def connect_to_server(server_script_path)&#10;  command = case File.extname(server_script_path)&#10;  when ".rb"&#10;    "ruby"&#10;  when ".py"&#10;    "python3"&#10;  when ".js"&#10;    "node"&#10;  else&#10;    raise ArgumentError, "Server script must be a .rb, .py, or .js file."&#10;  end&#10;&#10;  @transport = MCP::Client::Stdio.new(command: command, args: [server_script_path])&#10;  @mcp_client = MCP::Client.new(transport: @transport)&#10;  @mcp_client.connect&#10;&#10;  tool_names = @mcp_client.tools.map(&amp;:name)&#10;  puts "\nConnected to server with tools: #{tool_names}"&#10;end</code></pre>

### 查询处理逻辑

现在，让我们添加处理查询和处理工具调用的核心功能。 每一个回合都运行着Claude要求的每一个工具，把所有结果都用一个信息送回，并用工具附加给Claude打调用，直到Claude没有工具调用或 `MAX_TOOL_TURNS` 被到达：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's add the core functionality for processing queries and handling tool calls. Each turn runs every tool Claude asks for, sends all of the results back in one message, and calls Claude again with the tools attached, until Claude answers without a tool call or &#96;MAX_TOOL_TURNS&#96; is reached:</p></details>

*ruby*

<pre v-pre><code>def process_query(query)&#10;  messages = [{ role: "user", content: query }]&#10;&#10;  available_tools = @mcp_client.tools.map do |tool|&#10;    { name: tool.name, description: tool.description, input_schema: tool.input_schema }&#10;  end&#10;&#10;  final_text = []&#10;&#10;  # Initial Claude API call with tools.&#10;  response = chat(messages, available_tools)&#10;&#10;  # Keep calling tools until Claude answers without one, up to a cap.&#10;  MAX_TOOL_TURNS.times do&#10;    tool_uses = []&#10;    response.content.each do |block|&#10;      case block&#10;      when Anthropic::Models::TextBlock&#10;        final_text &lt;&lt; block.text&#10;      when Anthropic::Models::ToolUseBlock&#10;        tool_uses &lt;&lt; block&#10;      end&#10;    end&#10;&#10;    return final_text.join("\n") if tool_uses.empty?&#10;&#10;    # Execute every tool call in this response and collect the results.&#10;    tool_results = tool_uses.map do |tool_use|&#10;      result = @mcp_client.call_tool(name: tool_use.name, arguments: tool_use.input)&#10;      final_text &lt;&lt; "[Calling tool #{tool_use.name} with args #{tool_use.input.to_json}]"&#10;&#10;      is_error = result.dig("result", "isError") == true&#10;&#10;      # content is a list of block types, so forward only the text ones.&#10;      tool_result_content = result.dig("result", "content")&#10;      result_text = if tool_result_content.is_a?(Array)&#10;        tool_result_content.filter_map { |content_item| content_item["text"] }.join("\n")&#10;      else&#10;        tool_result_content.to_s&#10;      end&#10;&#10;      { type: "tool_result", tool_use_id: tool_use.id, content: result_text, is_error: is_error }&#10;    end&#10;&#10;    # Append the assistant's response and all tool results, in one user&#10;    # message, to the history. Every tool_use needs a matching tool_result.&#10;    messages &lt;&lt; { role: "assistant", content: assistant_content(response) }&#10;    messages &lt;&lt; { role: "user", content: tool_results }&#10;&#10;    response = chat(messages, available_tools)&#10;  end&#10;&#10;  # The turn cap was hit. Keep the last response's text. If it asked for&#10;  # more tools, say they were not run.&#10;  response.content.each do |block|&#10;    final_text &lt;&lt; block.text if block.is_a?(Anthropic::Models::TextBlock)&#10;  end&#10;  if response.content.any?(Anthropic::Models::ToolUseBlock)&#10;    final_text &lt;&lt; "[Stopped after #{MAX_TOOL_TURNS} tool-use turns]"&#10;  end&#10;  final_text.join("\n")&#10;end</code></pre>

### 交互式聊天界面

现在我们将加入聊天循环和清理功能，然后是 `process_query` 所依赖的私人帮助者：

<details class="mcp-en"><summary>英文对照</summary><p>Now we'll add the chat loop and cleanup functionality, followed by the private helpers that &#96;process_query&#96; relies on:</p></details>

*ruby*

<pre v-pre><code>def chat_loop&#10;  puts &lt;&lt;~MESSAGE&#10;    MCP Client Started!&#10;    Type your queries or 'quit' to exit.&#10;  MESSAGE&#10;&#10;  loop do&#10;    print "\nQuery: "&#10;    line = $stdin.gets&#10;    break if line.nil?&#10;&#10;    query = line.chomp.strip&#10;    break if query.downcase == "quit"&#10;    next if query.empty?&#10;&#10;    begin&#10;      response = process_query(query)&#10;      puts "\n#{response}"&#10;    rescue =&gt; e&#10;      puts "\nError: #{e.message}"&#10;    end&#10;  end&#10;end&#10;&#10;def cleanup&#10;  @transport&amp;.close&#10;end&#10;&#10;private&#10;&#10;# Convert a response's content blocks back into request parameters. Thinking&#10;# blocks must go back unchanged, signature included, or the API rejects the&#10;# follow-up request.&#10;def assistant_content(response)&#10;  response.content.filter_map do |block|&#10;    case block&#10;    when Anthropic::Models::TextBlock&#10;      { type: "text", text: block.text }&#10;    when Anthropic::Models::ToolUseBlock&#10;      { type: "tool_use", id: block.id, name: block.name, input: block.input }&#10;    when Anthropic::Models::ThinkingBlock&#10;      { type: "thinking", thinking: block.thinking, signature: block.signature }&#10;    when Anthropic::Models::RedactedThinkingBlock&#10;      { type: "redacted_thinking", data: block.data }&#10;    end&#10;  end&#10;end&#10;&#10;# Tools are passed on every call so Claude can keep calling them across turns.&#10;def chat(messages, tools)&#10;  anthropic_client.messages.create(&#10;    model: ANTHROPIC_MODEL,&#10;    max_tokens: MAX_TOKENS,&#10;    messages: messages,&#10;    tools: tools&#10;  )&#10;end&#10;&#10;def anthropic_client&#10;  @anthropic_client ||= Anthropic::Client.new(api_key: ENV["ANTHROPIC_API_KEY"])&#10;end</code></pre>

### 主要入口

最后，我们补充主要执行逻辑：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, we'll add the main execution logic:</p></details>

*ruby*

<pre v-pre><code>if ARGV.empty?&#10;  puts "Usage: ruby client.rb &lt;path_to_server_script&gt;"&#10;  exit 1&#10;end&#10;&#10;client = MCPClient.new&#10;&#10;begin&#10;  client.connect_to_server(ARGV[0])&#10;&#10;  api_key = ENV["ANTHROPIC_API_KEY"]&#10;  if api_key.nil? || api_key.empty?&#10;    puts &lt;&lt;~MESSAGE&#10;      No ANTHROPIC_API_KEY found. To query these tools with Claude, set your API key:&#10;        export ANTHROPIC_API_KEY=your-api-key-here&#10;    MESSAGE&#10;    exit&#10;  end&#10;&#10;  client.chat_loop&#10;rescue =&gt; e&#10;  puts "Error: #{e.message}"&#10;  exit 1&#10;ensure&#10;  client.cleanup&#10;end</code></pre>

您可以在这里找到完整的文件 `client.rb` 。

[here](https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-ruby/client.rb)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete &#96;client.rb&#96; file here.</p></details>

## 关键组件详解

### 1. 客户端初始化

- `MCPClient` 类初始化，零参考懒惰设置

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;MCPClient&#96; class initializes with nil references for lazy setup</p></details>

- 使用Anthropic客户端通过 `anthropic_client` 方法懒化初始化

<details class="mcp-en"><summary>英文对照</summary><p>- The Anthropic client is lazily initialized via the &#96;anthropic_client&#96; method</p></details>

- `dotenv` 从 `.env` 装入环境变量

<details class="mcp-en"><summary>英文对照</summary><p>- Uses &#96;dotenv&#96; to load environment variables from &#96;.env&#96;</p></details>

### 2. 服务器连接

- 支持Ruby, Python ，和Node.js服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Supports Ruby, Python, and Node.js servers</p></details>

- 用于确定服务器脚本类型 `File.extname`

<details class="mcp-en"><summary>英文对照</summary><p>- Uses &#96;File.extname&#96; to determine the server script type</p></details>

- stdio 传输的 `MCP::Client::Stdio` 用途

<details class="mcp-en"><summary>英文对照</summary><p>- Uses &#96;MCP::Client::Stdio&#96; for stdio transport</p></details>

- 初始化 MCP 客户端并列出可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>- Initializes the MCP client and lists available tools</p></details>

### 3. 查询处理

- 地图 MCP 工具到Anthropic工具格式 ( `name` , `description` , `input_schema` )

<details class="mcp-en"><summary>英文对照</summary><p>- Maps MCP tools to Anthropic tool format (&#96;name&#96;, &#96;description&#96;, &#96;input_schema&#96;)</p></details>

- 用于 `Anthropic::Models::TextBlock` 和 `Anthropic::Models::ToolUseBlock` 匹配图案

<details class="mcp-en"><summary>英文对照</summary><p>- Uses &#96;Anthropic::Models::TextBlock&#96; and &#96;Anthropic::Models::ToolUseBlock&#96; for pattern matching</p></details>

- 循环最多 `MAX_TOOL_TURNS` 次，运行每个响应中每个工具调用

<details class="mcp-en"><summary>英文对照</summary><p>- Loops up to &#96;MAX_TOOL_TURNS&#96; times, running every tool call in each response</p></details>

-通过执行工具调用 `@mcp_client.call_tool`

<details class="mcp-en"><summary>英文对照</summary><p>- Executes tool calls via &#96;@mcp_client.call_tool&#96;</p></details>

- 提取工具结果内容与 `result.dig("result", "content")` 和错误标记与 `result.dig("result", "isError")`

<details class="mcp-en"><summary>英文对照</summary><p>- Extracts tool result content with &#96;result.dig("result", "content")&#96; and the error flag with &#96;result.dig("result", "isError")&#96;</p></details>

- 将所有转动的 `tool_result` 块以单一用户信息发送，每个块都带有其 `tool_use_id` 和 `is_error`

<details class="mcp-en"><summary>英文对照</summary><p>- Sends all of a turn's &#96;tool_result&#96; blocks in a single user message, each with its &#96;tool_use_id&#96; and &#96;is_error&#96;</p></details>

重播助手转身 `assistant_content` ，绕行思维块与他们的签名完好无损

<details class="mcp-en"><summary>英文对照</summary><p>- Replays the assistant turn with &#96;assistant_content&#96;, which round-trips thinking blocks with their signatures intact</p></details>

- 使用 `chat` 帮助器，每一次API调用都通过 `tools` 和 `MAX_TOKENS`

<details class="mcp-en"><summary>英文对照</summary><p>- Uses the &#96;chat&#96; helper, which passes &#96;tools&#96; and &#96;MAX_TOKENS&#96; on every API call</p></details>

### 4. 交互式接口

- 提供简单的命令行接口

<details class="mcp-en"><summary>英文对照</summary><p>- Provides a simple command-line interface</p></details>

- 处理用户输入和显示回复

<details class="mcp-en"><summary>英文对照</summary><p>- Handles user input and displays responses</p></details>

- 跳过空查询

<details class="mcp-en"><summary>英文对照</summary><p>- Skips empty queries</p></details>

- 包括基本错误处理

<details class="mcp-en"><summary>英文对照</summary><p>- Includes basic error handling</p></details>

### 5. 资源管理

-通过 `begin` . `ensure` 对传输进行适当清理

<details class="mcp-en"><summary>英文对照</summary><p>- Proper cleanup of the transport via &#96;begin&#96;...&#96;ensure&#96;</p></details>

- 顶级 `rescue` 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>- Top-level &#96;rescue&#96; for error handling</p></details>

- 服务器连接后 API 密钥验证

<details class="mcp-en"><summary>英文对照</summary><p>- API key validation after server connection</p></details>

## 运行客户端

用任何 MCP 服务器运行客户端：

<details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details>

*bash*

<pre v-pre><code>bundle exec ruby client.rb path/to/server.rb # ruby server&#10;bundle exec ruby client.rb path/to/server.py # python server&#10;bundle exec ruby client.rb path/to/build/index.js # node server</code></pre>

**说明**

如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： `bundle exec ruby client.rb /path/to/weather-server-ruby/weather.rb`

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-ruby)

<details class="mcp-en"><summary>英文对照</summary><p>If you're continuing the weather tutorial from the server quickstart, your command might look something like this: &#96;bundle exec ruby client.rb /path/to/weather-server-ruby/weather.rb&#96;</p></details>

客户将：

<details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details>

1. 连接到指定的服务器

<details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details>

2. 列出可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details>

3. 启动交互式聊天会话，您可以在此进行：

<details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details>

- 输入查询

<details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details>

-见工具处决

<details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details>

- 得到Claude的答复

<details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details>

## 工作原理

当您提交查询时：

<details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details>

1. 客户端从服务器获取可用的工具列表

<details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details>

2. 您的查询随工具描述一起发送给 Claude

<details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details>

3. Claude决定使用哪些工具(如果有的话)

<details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details>

4. 客户端通过服务器执行每个请求的工具调用

<details class="mcp-en"><summary>英文对照</summary><p>4. The client executes every requested tool call through the server</p></details>

5. 助手转弯，所有工具结果都送回Claude，工具又被附着

<details class="mcp-en"><summary>英文对照</summary><p>5. The assistant turn and all tool results are sent back to Claude, with the tools attached again</p></details>

6. 步骤3至步骤5重复，直到Claude没有工具调用或 `MAX_TOOL_TURNS` 的回答被达到

<details class="mcp-en"><summary>英文对照</summary><p>6. Steps 3 to 5 repeat until Claude answers without a tool call or &#96;MAX_TOOL_TURNS&#96; is reached</p></details>

7. Claude给出了自然语言的响应

<details class="mcp-en"><summary>英文对照</summary><p>7. Claude provides a natural language response</p></details>

8. 反应会显示给你

<details class="mcp-en"><summary>英文对照</summary><p>8. The response is displayed to you</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

- 包装工具调用 `begin` ... `rescue` 块

<details class="mcp-en"><summary>英文对照</summary><p>- Wrap tool calls in &#96;begin&#96;...&#96;rescue&#96; blocks</p></details>

- 检查 `isError` 每个工具的结果，并转发为 `is_error` 而不是期待一个失败的工具来提升

<details class="mcp-en"><summary>英文对照</summary><p>- Check &#96;isError&#96; on each tool result and forward it as &#96;is_error&#96; rather than expecting a failing tool to raise</p></details>

- 提供有意义的错误信息

<details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details>

- 处理连接问题

<details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details>

2. 资源管理

<details class="mcp-en"><summary>英文对照</summary><p>2. Resource Management</p></details>

- 完成后总是关闭传输

<details class="mcp-en"><summary>英文对照</summary><p>- Always close the transport when done</p></details>

- 使用 `begin` ... `ensure` 进行适当的清理

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;begin&#96;...&#96;ensure&#96; for proper cleanup</p></details>

- Cap工具使用转动与 `MAX_TOOL_TURNS` 所以一个查询不能无限循环

<details class="mcp-en"><summary>英文对照</summary><p>- Cap tool-use turns with &#96;MAX_TOOL_TURNS&#96; so one query cannot loop indefinitely</p></details>

- 处理服务器断开

<details class="mcp-en"><summary>英文对照</summary><p>- Handle server disconnections</p></details>

3. 安全

<details class="mcp-en"><summary>英文对照</summary><p>3. Security</p></details>

- 安全存储 API 密钥 `.env`

<details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in &#96;.env&#96;</p></details>

- 验证服务器的响应

<details class="mcp-en"><summary>英文对照</summary><p>- Validate server responses</p></details>

- 工具权限要小心

<details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with tool permissions</p></details>

4. 工具名称

<details class="mcp-en"><summary>英文对照</summary><p>4. Tool Names</p></details>

- 工具名称可按此处指定的格式验证

[工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools)

<details class="mcp-en"><summary>英文对照</summary><p>- Tool names can be validated according to the format specified here</p></details>

-如果工具名称符合指定格式，则不应失败 MCP 客户端的验证

<details class="mcp-en"><summary>英文对照</summary><p>- If a tool name conforms to the specified format, it should not fail validation by an MCP client</p></details>

## 排查问题

### 服务器路径问题

- 双检查您服务器脚本的路径正确

<details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details>

-如果相对路径不起作用，则使用绝对路径

<details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn't working</p></details>

-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)

<details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\) in the path</p></details>

- 验证服务器文件有正确的扩展名(.py for Python ,.js for Node.js，或。rb for Ruby)

<details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.py for Python, .js for Node.js, or .rb for Ruby)</p></details>

正确路径使用示例：

<details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details>

*bash*

<pre v-pre><code># Relative path&#10;bundle exec ruby client.rb ./server/weather.rb&#10;&#10;# Absolute path&#10;bundle exec ruby client.rb /Users/username/projects/mcp-server/weather.rb&#10;&#10;# Windows path (either format works)&#10;bundle exec ruby client.rb C:/projects/mcp-server/weather.rb&#10;bundle exec ruby client.rb C:\\projects\\mcp-server\\weather.rb</code></pre>

### 反应时间

- 第一次反应可能要30秒才能回来

<details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details>

-这是正常的，而且发生的时候：

<details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details>

- 服务器初始化

<details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details>

- Claude处理查询

<details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details>

- 工具正在执行中

<details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details>

-随后的反应通常更快

<details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details>

-在最初等待期间不要打断这一过程

<details class="mcp-en"><summary>英文对照</summary><p>- Don't interrupt the process during this initial waiting period</p></details>

### 常见错误消息

若见：

<details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details>

- `Failed to spawn server process` :确保命令( `ruby` , `python3` , `node` )可用。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Failed to spawn server process&#96;: Ensure the command (&#96;ruby&#96;, &#96;python3&#96;, &#96;node&#96;) is available</p></details>

- `Server process has exited` 或 `Failed to write to server process` : 检查您的服务器路径，直接运行服务器命令，以查看它是否启动

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Server process has exited&#96; or &#96;Failed to write to server process&#96;: Check your server path, and run the server command directly to see whether it starts</p></details>

- `Tool execution failed` :验证工具所需的环境变量已设定

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool execution failed&#96;: Verify the tool's required environment variables are set</p></details>

- `Anthropic::Errors::AuthenticationError` :检查您的 `.env` 文件是否有效 `ANTHROPIC_API_KEY`

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Anthropic::Errors::AuthenticationError&#96;: Check your &#96;.env&#96; file has a valid &#96;ANTHROPIC_API_KEY&#96;</p></details>

- `[Stopped after 10 tool-use turns]` :Claude不断要求工具，所以客户端在 `MAX_TOOL_TURNS` 停下来，并退回了迄今为止收集的文本。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;[Stopped after 10 tool-use turns]&#96;: Claude kept asking for tools, so the client stopped at &#96;MAX_TOOL_TURNS&#96; and returned the text collected so far</p></details>

#### Rust

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-rust)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- 1.88或更新的粗糙和货运

[Rust and Cargo](https://www.rust-lang.org/tools/install)

<details class="mcp-en"><summary>英文对照</summary><p>- Rust and Cargo 1.88 or newer</p></details>

- API 自动键(克洛德)

<details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details>

- A Python ，节点js，或可执行的 MCP 服务器连接到

<details class="mcp-en"><summary>英文对照</summary><p>- A Python, Node.js, or executable MCP server to connect to</p></details>

## 配置开发环境

首先，创建一个新的 Rust项目：

<details class="mcp-en"><summary>英文对照</summary><p>First, create a new Rust project:</p></details>

*bash*

<pre v-pre><code>cargo new mcp-client-rust&#10;cd mcp-client-rust</code></pre>

将 `Cargo.toml` 的内容改为：

<details class="mcp-en"><summary>英文对照</summary><p>Replace the contents of &#96;Cargo.toml&#96; with the following:</p></details>

*toml Cargo.toml*

<pre v-pre><code>[package]&#10;name = "mcp-client-rust"&#10;version = "0.1.0"&#10;edition = "2024"&#10;&#10;[dependencies]&#10;anyhow = "1.0.104"&#10;jsonschema = "0.59"&#10;# Only the client half of rmcp is needed, over a child-process stdio transport.&#10;rmcp = { version = "3.4", features = [&#10;    "client",&#10;    "transport-io",&#10;    "transport-child-process",&#10;], default-features = false }&#10;# The Messages API is called directly, which keeps the provider's content&#10;# blocks verbatim. That matters for signed thinking blocks; see request_model.&#10;reqwest = { version = "0.13", features = ["json"] }&#10;serde = { version = "1.0", features = ["derive"] }&#10;serde_json = "1.0.151"&#10;tokio = { version = "1.53", features = ["full"] }&#10;dotenvy = "0.15.7"</code></pre>

`rmcp` 箱型提供Rust MCP SDK和孩子-过程 stdio 传输。 仅启用其客户端的一半。 客户端直接用 `reqwest` 调用消息API. 调用API直接保留每份回复逐字片的内容块，当回复包含一个签名的思维块时，这很重要。 `jsonschema` 箱对结构化工具结果进行验证，以一个工具宣布的策略为对照。

[rmcp](https://github.com/modelcontextprotocol/rust-sdk) · [Messages API](https://docs.anthropic.com/en/api/messages) · [reqwest](https://docs.rs/reqwest) · [jsonschema](https://docs.rs/jsonschema)

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;rmcp&#96; crate provides the Rust MCP SDK and the child-process stdio transport. Only its client half is enabled. The client calls the Messages API directly with &#96;reqwest&#96;. Calling the API directly keeps the content blocks of each reply verbatim, which matters when a reply contains a signed thinking block. The &#96;jsonschema&#96; crate validates structured tool results against the schema a tool declares.</p></details>

## 配置 API 密钥

你需要从 Claude Console 获取 Anthropic API 密钥。

[Claude Console](https://platform.claude.com/keys/api-keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Claude Console.</p></details>

创建 `.env` 文件存放密钥。

<details class="mcp-en"><summary>英文对照</summary><p>Create a &#96;.env&#96; file to store it:</p></details>

*bash*

<pre v-pre><code>echo "ANTHROPIC_API_KEY=your-api-key-goes-here" &gt; .env</code></pre>

把 `.env` 加到 `.gitignore` 中。

<details class="mcp-en"><summary>英文对照</summary><p>Add &#96;.env&#96; to your &#96;.gitignore&#96;:</p></details>

*bash*

<pre v-pre><code>echo ".env" &gt;&gt; .gitignore</code></pre>

当文件存在时客户端加载 `.env` . 外传 `ANTHROPIC_API_KEY` 在壳中也起作用。

<details class="mcp-en"><summary>英文对照</summary><p>The client loads &#96;.env&#96; when the file exists. Exporting &#96;ANTHROPIC_API_KEY&#96; in the shell works as well.</p></details>

**警告**

注意保管 `ANTHROPIC_API_KEY`，不要把它提交到版本控制系统。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your &#96;ANTHROPIC_API_KEY&#96; secure!</p></details>

## 创建客户端

打开 `src/main.rs` ，并替换其内容，通过以下各节进行工作。

<details class="mcp-en"><summary>英文对照</summary><p>Open &#96;src/main.rs&#96; and replace its contents as you work through the following sections.</p></details>

### 进口和客户结构

首先，增加进口和常数：

<details class="mcp-en"><summary>英文对照</summary><p>First, add the imports and constants:</p></details>

*rust*

<pre v-pre><code>use anyhow::{Context, Result, bail};&#10;use jsonschema::Validator;&#10;use rmcp::model::{&#10;    CallToolRequestParams, CallToolResult, ClientCapabilities, ClientConfig, Implementation,&#10;    ProtocolVersion, Tool as McpTool,&#10;};&#10;use rmcp::service::{ClientLifecycleMode, ClientServiceExt, RoleClient, RunningService};&#10;use rmcp::transport::TokioChildProcess;&#10;use serde::{Deserialize, Serialize};&#10;use serde_json::{Value, json};&#10;use std::collections::HashMap;&#10;use std::time::Duration;&#10;use tokio::io::{self, AsyncBufReadExt, BufReader};&#10;use tokio::process::Command;&#10;&#10;const MODEL_ANTHROPIC: &amp;str = "claude-haiku-5-5";&#10;/// The model may think before answering, and max_tokens caps thinking&#10;/// plus the reply, so leave room for both.&#10;const MAX_TOKENS: u32 = 10000;&#10;const MAX_TOOL_TURNS: usize = 10;&#10;&#10;const ANTHROPIC_API_BASE: &amp;str = "https://api.anthropic.com";&#10;const ANTHROPIC_VERSION: &amp;str = "2023-06-01";&#10;const REQUEST_TIMEOUT: Duration = Duration::from_secs(120);</code></pre>

`MAX_TOKENS` 将思维和回答一起封顶。 `MAX_TOOL_TURNS` 限定一个查询可能要用多少轮工具调用。 `REQUEST_TIMEOUT` 适用于发送到Messages API的每个请求。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;MAX_TOKENS&#96; caps the thinking and the reply together. &#96;MAX_TOOL_TURNS&#96; bounds how many rounds of tool calls one query may take. &#96;REQUEST_TIMEOUT&#96; applies to each request sent to the Messages API.</p></details>

下，添加消息 API 和客户端结构的类型：

<details class="mcp-en"><summary>英文对照</summary><p>Next, add the types for the Messages API and the client structure:</p></details>

*rust*

<pre v-pre><code>/// One turn of the conversation, as the Messages API takes it.&#10;///&#10;/// `content` is a list of raw blocks rather than typed ones on purpose. An&#10;/// assistant turn is fed straight back on the next request, and Claude requires&#10;/// the blocks it sent to return unchanged -- a thinking block's `signature`&#10;/// included. Reserialising through a narrower type would drop whatever it does&#10;/// not model.&#10;#[derive(Serialize, Clone)]&#10;struct Message {&#10;    role: &amp;'static str,&#10;    content: Vec&lt;Value&gt;,&#10;}&#10;&#10;impl Message {&#10;    fn user(content: Vec&lt;Value&gt;) -&gt; Self {&#10;        Message {&#10;            role: "user",&#10;            content,&#10;        }&#10;    }&#10;&#10;    fn assistant(content: Vec&lt;Value&gt;) -&gt; Self {&#10;        Message {&#10;            role: "assistant",&#10;            content,&#10;        }&#10;    }&#10;}&#10;&#10;/// A tool as the Messages API declares it, converted from an MCP tool.&#10;#[derive(Serialize, Clone)]&#10;struct ToolDefinition {&#10;    name: String,&#10;    #[serde(skip_serializing_if = "Option::is_none")]&#10;    description: Option&lt;String&gt;,&#10;    input_schema: Value,&#10;}&#10;&#10;#[derive(Serialize)]&#10;struct MessagesRequest&lt;'a&gt; {&#10;    model: &amp;'a str,&#10;    max_tokens: u32,&#10;    messages: &amp;'a [Message],&#10;    tools: &amp;'a [ToolDefinition],&#10;}&#10;&#10;#[derive(Deserialize)]&#10;struct MessagesResponse {&#10;    content: Vec&lt;Value&gt;,&#10;}&#10;&#10;/// The `type` of a content block, when it has one.&#10;fn block_type(block: &amp;Value) -&gt; &amp;str {&#10;    block&#10;        .get("type")&#10;        .and_then(Value::as_str)&#10;        .unwrap_or_default()&#10;}&#10;&#10;struct MCPClient {&#10;    http: reqwest::Client,&#10;    session: Option&lt;RunningService&lt;RoleClient, ClientConfig&gt;&gt;,&#10;    tools: Vec&lt;ToolDefinition&gt;,&#10;    /// Compiled `outputSchema` per tool name. rmcp does not validate results,&#10;    /// so this client does it with the `jsonschema` crate.&#10;    output_schemas: HashMap&lt;String, Validator&gt;,&#10;}</code></pre>

`Message` 持有一个转弯的内涵块为原始 `serde_json::Value` s. 助手在下一个请求时会回到API，没有改变，任何思维障碍及其 `signature` 完整。 `ToolDefinition` 是一个工具，因为Messages API宣布了它。 `MCPClient` 保留 HTTP 客户端，活动 MCP 会话，Messages API 格式中的工具，以及每个工具一个编译的确认符，宣布一个 `outputSchema` .

<details class="mcp-en"><summary>英文对照</summary><p>&#96;Message&#96; holds the content blocks of one turn as raw &#96;serde_json::Value&#96;s. An assistant turn goes back to the API unchanged on the next request, with any thinking block and its &#96;signature&#96; intact. &#96;ToolDefinition&#96; is a tool as the Messages API declares it. &#96;MCPClient&#96; keeps the HTTP client, the active MCP session, the tools in Messages API form, and one compiled validator per tool that declares an &#96;outputSchema&#96;.</p></details>

### 客户端初始化

接下来，用构造器打开 `impl MCPClient` 块。 以下各节中的方法都走在这个块内，这个块在 `cleanup` 之后关闭：:

<details class="mcp-en"><summary>英文对照</summary><p>Next, open the &#96;impl MCPClient&#96; block with the constructor. The methods in the following sections go inside this block, which closes after &#96;cleanup&#96;:</p></details>

*rust*

<pre v-pre><code>impl MCPClient {&#10;    fn new() -&gt; Result&lt;Self&gt; {&#10;        Ok(MCPClient {&#10;            http: reqwest::Client::builder()&#10;                .timeout(REQUEST_TIMEOUT)&#10;                .build()&#10;                .context("Failed to build HTTP client")?,&#10;            session: None,&#10;            tools: Vec::new(),&#10;            output_schemas: HashMap::new(),&#10;        })&#10;    }</code></pre>

`new` 与请求超时一起构建一个 `reqwest::Client` . API密钥在发送请求时会稍后读取，因此连接到服务器，并列出其工具在不带一个的情况下工作。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;new&#96; builds a &#96;reqwest::Client&#96; with the request timeout. The API key is read later, when a request is sent, so connecting to a server and listing its tools works without one.</p></details>

### 验证结构化工具输出

在 `impl MCPClient` 块内添加此方法：

<details class="mcp-en"><summary>英文对照</summary><p>Add this method inside the &#96;impl MCPClient&#96; block:</p></details>

*rust*

<pre v-pre><code>/// Check a result against its tool's declared `outputSchema`. Error results&#10;/// are exempt: they carry a message, not data.&#10;fn validate_tool_output(&amp;self, name: &amp;str, result: &amp;CallToolResult) -&gt; Result&lt;()&gt; {&#10;    let Some(validator) = self.output_schemas.get(name) else {&#10;        return Ok(());&#10;    };&#10;    if result.is_error.unwrap_or(false) {&#10;        return Ok(());&#10;    }&#10;    let Some(structured) = &amp;result.structured_content else {&#10;        bail!("Tool {name} declares an output schema but returned no structured content");&#10;    };&#10;    if let Err(error) = validator.validate(structured) {&#10;        bail!("Structured content from tool {name} does not match its output schema: {error}");&#10;    }&#10;    Ok(())&#10;}</code></pre>

一个工具可能声明一个 `outputSchema` ，规范要求客户端验证 `structuredContent` 与之相对。rmcp没有这样做，因此客户端保留一个编译 `jsonschema::Validator` 每个工具，并检查每个成功的结果。 与 `is_error` 设定的结果包含一个消息，所以它可以免责。 一个宣布一个计划并返回没有结构化内容的工具会被报告为错误。

<details class="mcp-en"><summary>英文对照</summary><p>A tool may declare an &#96;outputSchema&#96;, and the specification asks clients to validate &#96;structuredContent&#96; against it. rmcp does not do this, so the client keeps a compiled &#96;jsonschema::Validator&#96; per tool and checks each successful result. A result with &#96;is_error&#96; set carries a message, so it is exempt. A tool that declares a schema and returns no structured content is reported as an error.</p></details>

### 管理服务器连接

在 `impl MCPClient` 块内添加此方法：

<details class="mcp-en"><summary>英文对照</summary><p>Add this method inside the &#96;impl MCPClient&#96; block:</p></details>

*rust*

<pre v-pre><code>async fn connect_to_server(&amp;mut self, server_args: &amp;[String]) -&gt; Result&lt;()&gt; {&#10;    if self.session.is_some() {&#10;        bail!("Client is already connected to a server");&#10;    }&#10;&#10;    let mut command = Command::new(&amp;server_args[0]);&#10;    command.args(&amp;server_args[1..]);&#10;&#10;    let process = TokioChildProcess::new(command)&#10;        .with_context(|| format!("Failed to spawn server process for {:?}", server_args))?;&#10;&#10;    // Without a ClientConfig the client would report rmcp's own crate name&#10;    // and version rather than its own.&#10;    let config = ClientConfig::new(&#10;        ClientCapabilities::default(),&#10;        Implementation::new("mcp-client-rust", "1.0.0"),&#10;    );&#10;&#10;    // `Auto` probes server/discover and falls back to the 2025-11-25&#10;    // initialize handshake, matching the Python and TypeScript clients.&#10;    // `serve` alone would only ever do the legacy handshake, under which a&#10;    // server cannot offer this era's features -- an array-rooted&#10;    // `outputSchema`, for one, which get_alerts uses.&#10;    let session = config&#10;        .serve_with_lifecycle(&#10;            process,&#10;            ClientLifecycleMode::Auto {&#10;                preferred_versions: vec![ProtocolVersion::V_2026_07_28],&#10;                legacy_version: Some(ProtocolVersion::V_2025_11_25),&#10;            },&#10;        )&#10;        .await?;&#10;&#10;    let rmcp_tools = session&#10;        .list_all_tools()&#10;        .await&#10;        .context("Unable to list tools from server")?;&#10;&#10;    let tool_names: Vec&lt;String&gt; = rmcp_tools&#10;        .iter()&#10;        .map(|tool| tool.name.to_string())&#10;        .collect();&#10;&#10;    let protocol_version = session&#10;        .peer_info()&#10;        .map(|info| info.protocol_version.to_string())&#10;        .unwrap_or_else(|| "unknown".to_string());&#10;    println!("Connected over protocol {protocol_version} with tools: {tool_names:?}");&#10;&#10;    // An outputSchema root may be any JSON Schema, not just an object.&#10;    for tool in &amp;rmcp_tools {&#10;        let Some(schema) = &amp;tool.output_schema else {&#10;            continue;&#10;        };&#10;        let schema = Value::Object(schema.as_ref().clone());&#10;        let validator = Validator::new(&amp;schema).with_context(|| {&#10;            format!("Failed to compile output schema of tool {}", tool.name)&#10;        })?;&#10;        self.output_schemas.insert(tool.name.to_string(), validator);&#10;    }&#10;&#10;    self.tools = convert_tools(&amp;rmcp_tools);&#10;    self.session = Some(session);&#10;    Ok(())&#10;}</code></pre>

这种方法：

<details class="mcp-en"><summary>英文对照</summary><p>This method:</p></details>

1. 使用命令行上提供的指令和参数启动服务器为子进程

<details class="mcp-en"><summary>英文对照</summary><p>1. Starts the server as a child process using the command and arguments supplied on the command line</p></details>

2. `mcp-client-rust` 通过 `ClientConfig` 给客户点名

<details class="mcp-en"><summary>英文对照</summary><p>2. Names the client &#96;mcp-client-rust&#96; through a &#96;ClientConfig&#96;</p></details>

3. 与 `serve_with_lifecycle` 和 `ClientLifecycleMode::Auto` 谈判协议，该协议为 `2026-07-28` 探测 `server/discover` ，并回到 `2025-11-25` `initialize` 握手

<details class="mcp-en"><summary>英文对照</summary><p>3. Negotiates the protocol with &#96;serve_with_lifecycle&#96; and &#96;ClientLifecycleMode::Auto&#96;, which probes &#96;server/discover&#96; for &#96;2026-07-28&#96; and falls back to the &#96;2025-11-25&#96; &#96;initialize&#96; handshake</p></details>

4. 列出服务器所广告的所有工具，并用工具名称打印协议版本

<details class="mcp-en"><summary>英文对照</summary><p>4. Lists all tools advertised by the server and prints the negotiated protocol version with the tool names</p></details>

5. 从每个工具的 `outputSchema` 编译一个验证器

<details class="mcp-en"><summary>英文对照</summary><p>5. Compiles a validator from each tool's &#96;outputSchema&#96;</p></details>

6. 将工具转换为模型请求中使用的窗体

<details class="mcp-en"><summary>英文对照</summary><p>6. Converts the tools into the form used in model requests</p></details>

rmcp的 `serve` 方法单是进行遗留的握手。 `Auto` 模式使得当前修订时的特征可以达到，包括一个根是数组的 `outputSchema` .

<details class="mcp-en"><summary>英文对照</summary><p>rmcp's &#96;serve&#96; method alone performs only the legacy handshake. The &#96;Auto&#96; mode makes the features of the current revision reachable, including an &#96;outputSchema&#96; whose root is an array.</p></details>

### 查询处理逻辑

现在在内部添加核心查询处理方法 `impl MCPClient` :

<details class="mcp-en"><summary>英文对照</summary><p>Now add the core query-processing method inside &#96;impl MCPClient&#96;:</p></details>

*rust*

<pre v-pre><code>async fn process_query(&amp;mut self, query: &amp;str) -&gt; Result&lt;String&gt; {&#10;    let session = self&#10;        .session&#10;        .as_ref()&#10;        .context("Client is not connected to any server")?;&#10;&#10;    let mut messages = vec![Message::user(vec![json!({"type": "text", "text": query})])];&#10;    let mut final_text = Vec::new();&#10;&#10;    // Initial Claude API call with tools&#10;    let mut content = self.request_model(&amp;messages).await?;&#10;&#10;    // Keep calling tools until Claude answers without one, up to a cap.&#10;    for _ in 0..MAX_TOOL_TURNS {&#10;        let mut tool_uses = Vec::new();&#10;        for block in &amp;content {&#10;            match block_type(block) {&#10;                "text" =&gt; {&#10;                    if let Some(text) = block.get("text").and_then(Value::as_str) {&#10;                        final_text.push(text.to_string());&#10;                    }&#10;                }&#10;                "tool_use" =&gt; tool_uses.push(block.clone()),&#10;                _ =&gt; {}&#10;            }&#10;        }&#10;&#10;        if tool_uses.is_empty() {&#10;            return Ok(final_text.join("\n"));&#10;        }&#10;&#10;        // Execute every tool call in this response and collect the results&#10;        let mut tool_results = Vec::new();&#10;        for tool_use in &amp;tool_uses {&#10;            let name = tool_use&#10;                .get("name")&#10;                .and_then(Value::as_str)&#10;                .context("tool_use block has no name")?;&#10;            let id = tool_use&#10;                .get("id")&#10;                .and_then(Value::as_str)&#10;                .context("tool_use block has no id")?;&#10;            let input = tool_use.get("input").cloned().unwrap_or(json!({}));&#10;&#10;            // Add information about the tool call to final text&#10;            final_text.push(format!("[Calling tool {name} with args {input}]"));&#10;&#10;            // Query the MCP server&#10;            let mut params = CallToolRequestParams::new(name.to_string());&#10;            if let Some(arguments) = input.as_object().cloned() {&#10;                params = params.with_arguments(arguments);&#10;            }&#10;            let tool_result = match session.call_tool(params).await {&#10;                Ok(result) =&gt; result,&#10;                // A rejected call is the model's mistake to correct, so it&#10;                // goes back as a failed tool_result rather than ending the&#10;                // query. Every tool_use still needs a matching result.&#10;                Err(error) =&gt; {&#10;                    final_text.push(format!("[{name} failed: {error}]"));&#10;                    tool_results.push(json!({&#10;                        "type": "tool_result",&#10;                        "tool_use_id": id,&#10;                        "content": format!("Tool call {name} failed: {error}"),&#10;                        "is_error": true,&#10;                    }));&#10;                    continue;&#10;                }&#10;            };&#10;&#10;            self.validate_tool_output(name, &amp;tool_result)?;&#10;&#10;            // structured_content is data the application can use directly.&#10;            if let Some(Value::Array(items)) = &amp;tool_result.structured_content {&#10;                final_text.push(format!("[{name} returned {} items]", items.len()));&#10;            }&#10;&#10;            // content is a list of block types; forward only the text ones.&#10;            let mut payload = tool_result&#10;                .content&#10;                .iter()&#10;                .filter_map(|block| block.as_text().map(|text| text.text.as_str()))&#10;                .collect::&lt;Vec&lt;_&gt;&gt;()&#10;                .join("\n");&#10;&#10;            // A structured result SHOULD also carry serialized JSON in a text&#10;            // block, but only SHOULD, so fall back to serializing it rather&#10;            // than sending the model an empty result.&#10;            if payload.is_empty() {&#10;                if let Some(structured) = &amp;tool_result.structured_content {&#10;                    payload = structured.to_string();&#10;                }&#10;            }&#10;&#10;            tool_results.push(json!({&#10;                "type": "tool_result",&#10;                "tool_use_id": id,&#10;                "content": payload,&#10;                "is_error": tool_result.is_error.unwrap_or(false),&#10;            }));&#10;        }&#10;&#10;        // Append the assistant's response and all tool results, in one user&#10;        // message, to the history. Every tool_use needs a matching&#10;        // tool_result, and the assistant's blocks go back as they arrived.&#10;        messages.push(Message::assistant(content));&#10;        messages.push(Message::user(tool_results));&#10;&#10;        content = self.request_model(&amp;messages).await?;&#10;    }&#10;&#10;    // The turn cap was hit. Keep the last response's text. If it asked for&#10;    // more tools, say they were not run.&#10;    let mut wants_tools = false;&#10;    for block in &amp;content {&#10;        match block_type(block) {&#10;            "text" =&gt; {&#10;                if let Some(text) = block.get("text").and_then(Value::as_str) {&#10;                    final_text.push(text.to_string());&#10;                }&#10;            }&#10;            "tool_use" =&gt; wants_tools = true,&#10;            _ =&gt; {}&#10;        }&#10;    }&#10;    if wants_tools {&#10;        final_text.push(format!("[Stopped after {MAX_TOOL_TURNS} tool-use turns]"));&#10;    }&#10;&#10;    Ok(final_text.join("\n"))&#10;}</code></pre>

这种方法将用户的查询与服务器的工具一起发送给Claude，然后循环。 每段通行证都收集回函的文本块，并收集其 `tool_use` 块。 当回复中未使用工具时，所收集的文本会被返回。 否则客户端通过 MCP 会话调用每个请求的工具，并每 `tool_use` 建立一个 `tool_result` 块。 服务器拒绝的调用会与 `is_error` 设定重回，这样Claude就可以读取消息，尝试其他的东西。 对照其产出计划检查成功结果。 它的文本块被合并并转发给Claude，当它没有文本块时，序列式 `structured_content` 被发送到它们的位置。 当 `structured_content` 是一个数组时，客户端会打印项目计数，作为直接使用结构化数据的例子。 助手的块被附在历史的后面，恰好是他们到达的时候，接着一个用户消息持有所有的工具结果，然后发出下一个请求。 环线在 `MAX_TOOL_TURNS` 回合后停止。 此时保留了最后一份答复的文本，当Claude要求更多的工具时，又增加了一个注释。

<details class="mcp-en"><summary>英文对照</summary><p>The method sends the user's query to Claude with the server's tools and then loops. Each pass collects the text blocks of the reply and gathers its &#96;tool_use&#96; blocks. When a reply contains no tool use, the collected text is returned. Otherwise the client calls each requested tool through the MCP session and builds one &#96;tool_result&#96; block per &#96;tool_use&#96;. A call the server rejects goes back with &#96;is_error&#96; set, so Claude can read the message and try something else. A successful result is checked against its output schema. Its text blocks are joined and forwarded to Claude, and when it has no text blocks the serialized &#96;structured_content&#96; is sent in their place. When &#96;structured_content&#96; is an array, the client prints the item count as an example of using structured data directly. The assistant's blocks are appended to the history exactly as they arrived, followed by one user message holding all tool results, and the next request is sent. The loop stops after &#96;MAX_TOOL_TURNS&#96; rounds. At that point the last reply's text is kept, and a note is added when Claude asked for more tools.</p></details>

### 发送模式请求

在内部添加此助动器方法 `impl MCPClient` :

<details class="mcp-en"><summary>英文对照</summary><p>Add this helper method inside &#96;impl MCPClient&#96;:</p></details>

*rust*

<pre v-pre><code>/// Call Claude with the current history and return the content blocks of&#10;/// its reply, untouched. Tools are passed on every call so Claude can keep&#10;/// calling them across turns.&#10;async fn request_model(&amp;self, messages: &amp;[Message]) -&gt; Result&lt;Vec&lt;Value&gt;&gt; {&#10;    let api_key = std::env::var("ANTHROPIC_API_KEY").context("ANTHROPIC_API_KEY is not set")?;&#10;    // The base URL is configurable so the client can point at a local stand-in.&#10;    let base_url =&#10;        std::env::var("ANTHROPIC_BASE_URL").unwrap_or_else(|_| ANTHROPIC_API_BASE.to_string());&#10;&#10;    let request = MessagesRequest {&#10;        model: MODEL_ANTHROPIC,&#10;        max_tokens: MAX_TOKENS,&#10;        messages,&#10;        tools: &amp;self.tools,&#10;    };&#10;&#10;    let response = self&#10;        .http&#10;        .post(format!("{}/v1/messages", base_url.trim_end_matches('/')))&#10;        .header("x-api-key", api_key)&#10;        .header("anthropic-version", ANTHROPIC_VERSION)&#10;        .json(&amp;request)&#10;        .send()&#10;        .await&#10;        .context("Anthropic request failed")?;&#10;&#10;    let status = response.status();&#10;    let body = response&#10;        .text()&#10;        .await&#10;        .context("Unable to read the Anthropic response")?;&#10;    if !status.is_success() {&#10;        bail!("Anthropic request failed with {status}: {body}");&#10;    }&#10;&#10;    let parsed: MessagesResponse =&#10;        serde_json::from_str(&amp;body).context("Unable to parse the Anthropic response")?;&#10;    Ok(parsed.content)&#10;}</code></pre>

`request_model` 读作每通调用 `ANTHROPIC_API_KEY` ，并将历史与 `x-api-key` 和 `anthropic-version` 头头一起张贴到 `/v1/messages` . `ANTHROPIC_BASE_URL` 超越终点，这允许将客户端指向一个本地站点。 每一个请求都发出工具，这样Claude就可以不停地打给他们。 非成功状态成为包含响应体的误差。 回复的内容块未变回。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;request_model&#96; reads &#96;ANTHROPIC_API_KEY&#96; on each call and posts the history to &#96;/v1/messages&#96; with the &#96;x-api-key&#96; and &#96;anthropic-version&#96; headers. &#96;ANTHROPIC_BASE_URL&#96; overrides the endpoint, which allows pointing the client at a local stand-in. Tools are sent on every request so Claude can keep calling them across turns. A non-success status becomes an error that includes the response body. The reply's content blocks are returned untouched.</p></details>

### 交互式聊天界面

将交互终端环路添加到内部 `impl MCPClient` :

<details class="mcp-en"><summary>英文对照</summary><p>Add the interactive terminal loop inside &#96;impl MCPClient&#96;:</p></details>

*rust*

<pre v-pre><code>async fn chat_loop(&amp;mut self) -&gt; Result&lt;()&gt; {&#10;    println!("\nMCP Client Started!");&#10;    println!("Type your queries or 'quit' to exit.");&#10;&#10;    let mut stdin = BufReader::new(io::stdin());&#10;    let mut input = String::new();&#10;&#10;    loop {&#10;        print!("\nQuery: ");&#10;        std::io::Write::flush(&amp;mut std::io::stdout())?;&#10;&#10;        input.clear();&#10;        if stdin.read_line(&amp;mut input).await? == 0 {&#10;            break; // EOF&#10;        }&#10;&#10;        let query = input.trim();&#10;        if query.eq_ignore_ascii_case("quit") {&#10;            break;&#10;        }&#10;        if query.is_empty() {&#10;            continue;&#10;        }&#10;&#10;        match self.process_query(query).await {&#10;            Ok(response) =&gt; println!("\n{}", response),&#10;            Err(err) =&gt; println!("\nError: {:#}", err),&#10;        }&#10;    }&#10;&#10;    Ok(())&#10;}</code></pre>

环接受查询，直到用户类型 `quit` 或关闭标准输入。 查询错误不终止客户端而打印。 `{:#}` 格式打印了整条 `anyhow` 上下文链条在一条线上。

<details class="mcp-en"><summary>英文对照</summary><p>The loop accepts queries until the user types &#96;quit&#96; or closes standard input. Query errors are printed without terminating the client. The &#96;&#123;:#&#125;&#96; format prints the whole &#96;anyhow&#96; context chain on one line.</p></details>

### 清理

将这种方法添加到内部 `impl MCPClient` ，以停止 MCP 会话和子进程。 关闭的保险架结束 `impl MCPClient` 块：

<details class="mcp-en"><summary>英文对照</summary><p>Add this method inside &#96;impl MCPClient&#96; to stop the MCP session and child process. The closing brace ends the &#96;impl MCPClient&#96; block:</p></details>

*rust*

<pre v-pre><code>    async fn cleanup(&amp;mut self) -&gt; Result&lt;()&gt; {&#10;        if let Some(session) = self.session.take() {&#10;            let _ = session.cancel().await;&#10;        }&#10;        Ok(())&#10;    }&#10;}</code></pre>

### 主要入口

接下来，在 `impl MCPClient` 块外添加同步入口：

<details class="mcp-en"><summary>英文对照</summary><p>Next, add the asynchronous entry point outside the &#96;impl MCPClient&#96; block:</p></details>

*rust*

<pre v-pre><code>#[tokio::main]&#10;async fn main() -&gt; Result&lt;()&gt; {&#10;    // .env is optional; the key may come from the environment instead.&#10;    let _ = dotenvy::dotenv();&#10;&#10;    let mut args = std::env::args();&#10;    let _ = args.next();&#10;    let server_args: Vec&lt;String&gt; = args.collect();&#10;&#10;    if server_args.is_empty() {&#10;        eprintln!("Usage: cargo run -- &lt;server_script_or_binary&gt; [args...]");&#10;        std::process::exit(1);&#10;    }&#10;&#10;    let mut client = MCPClient::new()?;&#10;&#10;    let result = async {&#10;        client.connect_to_server(&amp;server_args).await?;&#10;&#10;        // Connecting and listing tools needs no credentials; querying them&#10;        // does. Matching the Python and TypeScript clients, report and exit&#10;        // rather than failing, so the connection itself can be exercised&#10;        // without a key.&#10;        // Empty counts as unset, as it does in the other clients: `KEY= cmd`&#10;        // is how the smoke test forces this path.&#10;        if std::env::var("ANTHROPIC_API_KEY").map_or(true, |key| key.is_empty()) {&#10;            println!(&#10;                "\nNo ANTHROPIC_API_KEY found. To query these tools with Claude, set your API key:"&#10;            );&#10;            println!("  export ANTHROPIC_API_KEY=your-api-key-here");&#10;            return Ok(());&#10;        }&#10;&#10;        client.chat_loop().await&#10;    }&#10;    .await;&#10;&#10;    let cleanup_result = client.cleanup().await;&#10;&#10;    result?;&#10;    cleanup_result?;&#10;&#10;    Ok(())&#10;}</code></pre>

入口加载 `.env` 当文件存在时，将所有剩余的命令行参数作为服务器命令处理，连接客户端，并确保退出前的清理运行。 `ANTHROPIC_API_KEY` 未设置或空时，客户端会打印出在列出服务器工具后如何设置密钥和退出。 此练习 MCP 无证书连接。

<details class="mcp-en"><summary>英文对照</summary><p>The entry point loads &#96;.env&#96; when the file exists, treats all remaining command-line arguments as the server command, connects the client, and ensures cleanup runs before exiting. When &#96;ANTHROPIC_API_KEY&#96; is unset or empty, the client prints how to set the key and exits after listing the server's tools. This exercises the MCP connection without credentials.</p></details>

### 将工具描述为模型

最后，在 `impl MCPClient` 块外添加此函数：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, add this function outside the &#96;impl MCPClient&#96; block:</p></details>

*rust*

<pre v-pre><code>fn convert_tools(tools: &amp;[McpTool]) -&gt; Vec&lt;ToolDefinition&gt; {&#10;    tools&#10;        .iter()&#10;        .map(|tool| ToolDefinition {&#10;            name: tool.name.to_string(),&#10;            description: tool.description.as_deref().map(str::to_string),&#10;            input_schema: Value::Object(tool.input_schema.as_ref().clone()),&#10;        })&#10;        .collect()&#10;}</code></pre>

MCP 和Messages API描述不同Rust类型中具有相同信息的工具。 `convert_tools` 复制每个 MCP 工具的名称，描述，以及输入的chema 成 `ToolDefinition` ，它将序列化为 `tools` 参数预期的形状。 当一个工具没有时，描述会被省略。

<details class="mcp-en"><summary>英文对照</summary><p>MCP and the Messages API describe tools with the same information in different Rust types. &#96;convert_tools&#96; copies each MCP tool's name, description, and input schema into a &#96;ToolDefinition&#96;, which serializes to the shape the &#96;tools&#96; parameter expects. The description is omitted when a tool has none.</p></details>

### 校验完整文件

在运行客户端之前，确认 `src/main.rs` 中的项目被置于正确的范围：

<details class="mcp-en"><summary>英文对照</summary><p>Before running the client, confirm the items in &#96;src/main.rs&#96; are placed at the correct scope:</p></details>

- `new` , `validate_tool_output` , `connect_to_server` , `process_query` , `request_model` , `chat_loop` ，以及 `cleanup` 是单 `impl MCPClient` 块内部的方法，在客户端初始化中打开，在 `cleanup` 之后关闭。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;new&#96;, &#96;validate_tool_output&#96;, &#96;connect_to_server&#96;, &#96;process_query&#96;, &#96;request_model&#96;, &#96;chat_loop&#96;, and &#96;cleanup&#96; are methods inside the single &#96;impl MCPClient&#96; block, which opens in Client Initialization and closes after &#96;cleanup&#96;.</p></details>

- `user` 和 `assistant` 是 `impl Message` 块内的方法。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;user&#96; and &#96;assistant&#96; are methods inside the &#96;impl Message&#96; block.</p></details>

- `block_type` , `main` , `convert_tools` 是两个 `impl` 块外的函数。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;block_type&#96;, &#96;main&#96;, and &#96;convert_tools&#96; are functions outside both &#96;impl&#96; blocks.</p></details>

Rust并不要求这些项目以特定的顺序出现，但方法和自由函数必须置于正确的范围。 将您的文件与完整的 `src/main.rs` 示例进行比较，然后检查它是否编译：

[complete src/main.rs example](https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-rust/src/main.rs)

<details class="mcp-en"><summary>英文对照</summary><p>Rust does not require these items to appear in a particular order, but methods and free functions must be placed in the correct scope. Compare your file with the complete &#96;src/main.rs&#96; example, then check that it compiles:</p></details>

*bash*

<pre v-pre><code>cargo fmt --check&#10;cargo check</code></pre>

## 运行客户端

使用 `cargo run --` 之后是您通常启动 MCP 服务器时使用的命令：

<details class="mcp-en"><summary>英文对照</summary><p>Use &#96;cargo run --&#96; followed by the command you would normally use to start the MCP server:</p></details>

*bash*

<pre v-pre><code># Python server&#10;cargo run -- python path/to/server.py&#10;&#10;# Node.js server&#10;cargo run -- node path/to/build/index.js&#10;&#10;# Executable server&#10;cargo run -- path/to/server-binary</code></pre>

运行赤 `cargo run` ，没有服务器命令打印使用消息和退出。

<details class="mcp-en"><summary>英文对照</summary><p>Running bare &#96;cargo run&#96; without a server command prints the usage message and exits.</p></details>

**说明**

如果您继续从服务器快速启动的天气教程，请先构建服务器，然后运行一个类似于： `cargo run -- ../weather-server-rust/target/debug/weather` 的命令

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-rust)

<details class="mcp-en"><summary>英文对照</summary><p>If you're continuing the weather tutorial from the server quickstart, build the server first and then run a command similar to: &#96;cargo run -- ../weather-server-rust/target/debug/weather&#96;</p></details>

客户将：

<details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details>

1. 启动并连接到指定的 MCP 服务器

<details class="mcp-en"><summary>英文对照</summary><p>1. Start and connect to the specified MCP server</p></details>

2. 打印协议版本和服务器可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>2. Print the negotiated protocol version and the tools available from that server</p></details>

3. 启动交互式聊天会话，您可以在此进行：

<details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details>

- 输入查询

<details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details>

-见工具处决

<details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details>

- 得到Claude的答复

<details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details>

连接到气象服务器时打印出一条行，如：

<details class="mcp-en"><summary>英文对照</summary><p>Connecting to the weather server prints a line like:</p></details>

*text*

<pre v-pre><code>Connected over protocol 2026-07-28 with tools: ["get_alerts", "get_forecast"]</code></pre>

没有 `ANTHROPIC_API_KEY` ，客户端在此行之后停止，并打印如何设置密钥。

<details class="mcp-en"><summary>英文对照</summary><p>Without an &#96;ANTHROPIC_API_KEY&#96;, the client stops after this line and prints how to set the key.</p></details>

## 工作原理

当用户提交查询时：

<details class="mcp-en"><summary>英文对照</summary><p>When the user submits a query:</p></details>

1. 客户端将查询和服务器的工具定义发送给Claude

<details class="mcp-en"><summary>英文对照</summary><p>1. The client sends the query and the server's tool definitions to Claude</p></details>

2. Claude决定使用哪些工具，如果有的话。

<details class="mcp-en"><summary>英文对照</summary><p>2. Claude decides which tools, if any, to use</p></details>

3. 客户端通过 MCP 会话执行每个请求的工具，并对照其输出计划验证结构化结果

<details class="mcp-en"><summary>英文对照</summary><p>3. The client executes every requested tool through the MCP session and validates structured results against their output schemas</p></details>

4. 工具结果，包括用 `is_error` 标记的失败，连同Claude自己的块一起送回Claude，没有改变

<details class="mcp-en"><summary>英文对照</summary><p>4. Tool results, including failures marked with &#96;is_error&#96;, are sent back to Claude together with Claude's own blocks, unchanged</p></details>

5. 步骤2至步骤4 重复，直到Claude回答时没有工具调用或 `MAX_TOOL_TURNS` 被达到

<details class="mcp-en"><summary>英文对照</summary><p>5. Steps 2 through 4 repeat until Claude answers without a tool call or &#96;MAX_TOOL_TURNS&#96; is reached</p></details>

6. 收集的文本显示在终端中

<details class="mcp-en"><summary>英文对照</summary><p>6. The collected text is displayed in the terminal</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

- 添加上下文到进程错误 MCP 和 API 模型边界

<details class="mcp-en"><summary>英文对照</summary><p>- Add context to errors at process, MCP, and model API boundaries</p></details>

- 发送一个被拒绝的工具调用回作为 `tool_result` 与 `is_error` 设置，所以每个 `tool_use` 得到一个答案

<details class="mcp-en"><summary>英文对照</summary><p>- Send a rejected tool call back to Claude as a &#96;tool_result&#96; with &#96;is_error&#96; set, so every &#96;tool_use&#96; gets an answer</p></details>

- 报告单个查询错误，而不结束交互式会话

<details class="mcp-en"><summary>英文对照</summary><p>- Report individual query errors without terminating the interactive session</p></details>

2. 对话历史

<details class="mcp-en"><summary>英文对照</summary><p>2. Conversation History</p></details>

- 食物助理完全回到他们到达时思考障碍和他们的签名

<details class="mcp-en"><summary>英文对照</summary><p>- Feed assistant blocks back exactly as they arrived, thinking blocks and their signatures included</p></details>

- 将每个请求上的工具列表传递给Claude，这样Claude就可以不停地调用工具横跨转弯

<details class="mcp-en"><summary>英文对照</summary><p>- Pass the tool list on every request so Claude can keep calling tools across turns</p></details>

- 限制每个查询的工具转弯次数

<details class="mcp-en"><summary>英文对照</summary><p>- Cap the number of tool turns per query</p></details>

3. 资源管理

<details class="mcp-en"><summary>英文对照</summary><p>3. Resource Management</p></details>

-在清理过程中总是取消 MCP 会话

<details class="mcp-en"><summary>英文对照</summary><p>- Always cancel the MCP session during cleanup</p></details>

- 即使在连接或聊天-浏览操作失败时，确保清理运行

<details class="mcp-en"><summary>英文对照</summary><p>- Ensure cleanup runs even when connection or chat-loop operations fail</p></details>

-在会话活动时避免启动第二个服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Avoid starting a second server while a session is active</p></details>

4. 安全

<details class="mcp-en"><summary>英文对照</summary><p>4. Security</p></details>

- 安全地存储 API 密钥 `.env` 或环境

<details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in &#96;.env&#96; or the environment</p></details>

- 对照其申报的产出计划验证结构化工具结果

<details class="mcp-en"><summary>英文对照</summary><p>- Validate structured tool results against their declared output schemas</p></details>

- 仅连接到可信任的服务器和可执行命令

<details class="mcp-en"><summary>英文对照</summary><p>- Connect only to trusted servers and executable commands</p></details>

## 排查问题

### 服务器命令问题

`cargo run --` 之后的论证必须形成完整的命令。 解释的服务器脚本需要运行时间：

<details class="mcp-en"><summary>英文对照</summary><p>The arguments after &#96;cargo run --&#96; must form a complete command. Interpreted server scripts need their runtime:</p></details>

*bash*

<pre v-pre><code># Correct&#10;cargo run -- python ./server/weather.py&#10;cargo run -- node ./server/build/index.js&#10;&#10;# Incorrect: a Python script is not necessarily executable by itself&#10;cargo run -- ./server/weather.py</code></pre>

如果找不到命令，请使用其绝对路径，或者在您 `PATH` 中验证它。

<details class="mcp-en"><summary>英文对照</summary><p>If a command cannot be found, use its absolute path or verify it is available in your &#96;PATH&#96;.</p></details>

### 环境文件问题

`.env` 文件是可选的。 当它缺失时，客户端读 `ANTHROPIC_API_KEY` 从环境。 当密钥未设置或空时，客户端会连接，打印服务器的工具，并带有设置密钥的指示退出。 导出密钥，或创建一个 `.env` 在客户端运行的目录中包含：

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;.env&#96; file is optional. When it is missing, the client reads &#96;ANTHROPIC_API_KEY&#96; from the environment. When the key is unset or empty, the client connects, prints the server's tools, and exits with instructions for setting the key. Export the key, or create a &#96;.env&#96; in the directory where the client runs that contains:</p></details>

*text*

<pre v-pre><code>ANTHROPIC_API_KEY=your-api-key-goes-here</code></pre>

### 工具和反应错误

- `Unable to list tools from server` :验证服务器成功启动并进行通信 stdio

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Unable to list tools from server&#96;: Verify the server starts successfully and communicates over stdio</p></details>

- `[... failed: ...]` 输出中：服务器拒绝了工具调用。 也给Claude一个失败的 `tool_result` ，所以Claude可能用不同的论点来重试

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;[... failed: ...]&#96; in the output: The server rejected the tool call. The message also goes to Claude as a failed &#96;tool_result&#96;, so Claude may retry with different arguments</p></details>

- `Tool ... declares an output schema but returned no structured content` 或 `Structured content from tool ... does not match its output schema` :服务器的结果不能满足自己的 `outputSchema`

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool ... declares an output schema but returned no structured content&#96; or &#96;Structured content from tool ... does not match its output schema&#96;: The server's result does not satisfy its own &#96;outputSchema&#96;</p></details>

- `Anthropic request failed with ...` :响应体遵循状态并命名原因，如无效密钥或信用不足

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Anthropic request failed with ...&#96;: The response body follows the status and names the cause, such as an invalid key or insufficient credits</p></details>

- `[Stopped after 10 tool-use turns]` :查询到达 `MAX_TOOL_TURNS` . 提高需要更多回合的工作流程的常数

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;[Stopped after 10 tool-use turns]&#96;: The query reached &#96;MAX_TOOL_TURNS&#96;. Raise the constant for workflows that need more rounds</p></details>

## 下一步

#### 示例服务器

[示例服务器](/mcp/zh/examples)

查看我们的官方 MCP 服务器和执行的画廊

<details class="mcp-en"><summary>英文对照</summary><p>Check out our gallery of official MCP servers and implementations</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
