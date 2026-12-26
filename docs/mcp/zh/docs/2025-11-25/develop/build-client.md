---
title: "构建 MCP 客户端"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 构建 MCP 客户端

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2025-11-25/develop/build-client.mdx)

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

[构建 MCP 服务器](/mcp/zh/docs/2025-11-25/develop/build-server)

<details class="mcp-en"><summary>英文对照</summary><p>Before you begin, it helps to have gone through our Build an MCP Server tutorial so you can understand how clients and servers communicate.</p></details>

#### Python

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-python)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- 麦克或视窗计算机

<details class="mcp-en"><summary>英文对照</summary><p>- Mac or Windows computer</p></details>

- 最新版本已安装 Python

<details class="mcp-en"><summary>英文对照</summary><p>- Latest Python version installed</p></details>

- 已安装最新版 `uv`。

<details class="mcp-en"><summary>英文对照</summary><p>- Latest version of &#96;uv&#96; installed</p></details>

## 配置开发环境

首先用 `uv` 创建 Python 项目。

<details class="mcp-en"><summary>英文对照</summary><p>First, create a new Python project with &#96;uv&#96;:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create project directory&#10;uv init mcp-client&#10;cd mcp-client&#10;&#10;# Create virtual environment&#10;uv venv&#10;&#10;# Activate virtual environment&#10;source .venv/bin/activate&#10;&#10;# Install required packages&#10;uv add mcp anthropic python-dotenv&#10;&#10;# Remove boilerplate files&#10;rm main.py&#10;&#10;# Create our main file&#10;touch client.py</code></pre>

*powershell Windows*

<pre v-pre><code># Create project directory&#10;uv init mcp-client&#10;cd mcp-client&#10;&#10;# Create virtual environment&#10;uv venv&#10;&#10;# Activate virtual environment&#10;.venv\Scripts\activate&#10;&#10;# Install required packages&#10;uv add mcp anthropic python-dotenv&#10;&#10;# Remove boilerplate files&#10;del main.py&#10;&#10;# Create our main file&#10;new-item client.py</code></pre>

## 配置 API 密钥

你需要安特罗皮克控制台的 API 键

[Anthropic Console](https://console.anthropic.com/settings/keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Anthropic Console.</p></details>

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

首先，我们先安排进口品，并创造基本的客户类：

<details class="mcp-en"><summary>英文对照</summary><p>First, let's set up our imports and create the basic client class:</p></details>

*python*

<pre v-pre><code>import asyncio&#10;from typing import Optional&#10;from contextlib import AsyncExitStack&#10;&#10;from mcp import ClientSession, StdioServerParameters&#10;from mcp.client.stdio import stdio_client&#10;&#10;from anthropic import Anthropic&#10;from dotenv import load_dotenv&#10;&#10;load_dotenv()  # load environment variables from .env&#10;&#10;class MCPClient:&#10;    def __init__(self):&#10;        # Initialize session and client objects&#10;        self.session: Optional[ClientSession] = None&#10;        self.exit_stack = AsyncExitStack()&#10;        self.anthropic = Anthropic()&#10;    # methods will go here</code></pre>

### 管理服务器连接

接下来，我们将实施连接到一个 MCP 服务器的方法：

<details class="mcp-en"><summary>英文对照</summary><p>Next, we'll implement the method to connect to an MCP server:</p></details>

*python*

<pre v-pre><code>async def connect_to_server(self, server_script_path: str):&#10;    """Connect to an MCP server&#10;&#10;    Args:&#10;        server_script_path: Path to the server script (.py or .js)&#10;    """&#10;    is_python = server_script_path.endswith('.py')&#10;    is_js = server_script_path.endswith('.js')&#10;    if not (is_python or is_js):&#10;        raise ValueError("Server script must be a .py or .js file")&#10;&#10;    command = "python" if is_python else "node"&#10;    server_params = StdioServerParameters(&#10;        command=command,&#10;        args=[server_script_path],&#10;        env=None&#10;    )&#10;&#10;    stdio_transport = await self.exit_stack.enter_async_context(stdio_client(server_params))&#10;    self.stdio, self.write = stdio_transport&#10;    self.session = await self.exit_stack.enter_async_context(ClientSession(self.stdio, self.write))&#10;&#10;    await self.session.initialize()&#10;&#10;    # List available tools&#10;    response = await self.session.list_tools()&#10;    tools = response.tools&#10;    print("\nConnected to server with tools:", [tool.name for tool in tools])</code></pre>

### 查询处理逻辑

现在让我们加入处理查询和处理工具调用的核心功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's add the core functionality for processing queries and handling tool calls:</p></details>

*python*

<pre v-pre><code>async def process_query(self, query: str) -&gt; str:&#10;    """Process a query using Claude and available tools"""&#10;    messages = [&#10;        {&#10;            "role": "user",&#10;            "content": query&#10;        }&#10;    ]&#10;&#10;    response = await self.session.list_tools()&#10;    available_tools = [{&#10;        "name": tool.name,&#10;        "description": tool.description,&#10;        "input_schema": tool.inputSchema&#10;    } for tool in response.tools]&#10;&#10;    # Initial Claude API call&#10;    response = self.anthropic.messages.create(&#10;        model="claude-sonnet-4-20250514",&#10;        max_tokens=1000,&#10;        messages=messages,&#10;        tools=available_tools&#10;    )&#10;&#10;    # Process response and handle tool calls&#10;    final_text = []&#10;&#10;    assistant_message_content = []&#10;    for content in response.content:&#10;        if content.type == 'text':&#10;            final_text.append(content.text)&#10;            assistant_message_content.append(content)&#10;        elif content.type == 'tool_use':&#10;            tool_name = content.name&#10;            tool_args = content.input&#10;&#10;            # Execute tool call&#10;            result = await self.session.call_tool(tool_name, tool_args)&#10;            final_text.append(f"[Calling tool {tool_name} with args {tool_args}]")&#10;&#10;            assistant_message_content.append(content)&#10;            messages.append({&#10;                "role": "assistant",&#10;                "content": assistant_message_content&#10;            })&#10;            messages.append({&#10;                "role": "user",&#10;                "content": [&#10;                    {&#10;                        "type": "tool_result",&#10;                        "tool_use_id": content.id,&#10;                        "content": result.content&#10;                    }&#10;                ]&#10;            })&#10;&#10;            # Get next response from Claude&#10;            response = self.anthropic.messages.create(&#10;                model="claude-sonnet-4-20250514",&#10;                max_tokens=1000,&#10;                messages=messages,&#10;                tools=available_tools&#10;            )&#10;&#10;            final_text.append(response.content[0].text)&#10;&#10;    return "\n".join(final_text)</code></pre>

### 交互式聊天界面

现在我们要添加聊天循环和清理功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now we'll add the chat loop and cleanup functionality:</p></details>

*python*

<pre v-pre><code>async def chat_loop(self):&#10;    """Run an interactive chat loop"""&#10;    print("\nMCP Client Started!")&#10;    print("Type your queries or 'quit' to exit.")&#10;&#10;    while True:&#10;        try:&#10;            query = input("\nQuery: ").strip()&#10;&#10;            if query.lower() == 'quit':&#10;                break&#10;&#10;            response = await self.process_query(query)&#10;            print("\n" + response)&#10;&#10;        except Exception as e:&#10;            print(f"\nError: {str(e)}")&#10;&#10;async def cleanup(self):&#10;    """Clean up resources"""&#10;    await self.exit_stack.aclose()</code></pre>

### 主要入口

最后，我们补充主要执行逻辑：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, we'll add the main execution logic:</p></details>

*python*

<pre v-pre><code>async def main():&#10;    if len(sys.argv) &lt; 2:&#10;        print("Usage: python client.py &lt;path_to_server_script&gt;")&#10;        sys.exit(1)&#10;&#10;    client = MCPClient()&#10;    try:&#10;        await client.connect_to_server(sys.argv[1])&#10;        await client.chat_loop()&#10;    finally:&#10;        await client.cleanup()&#10;&#10;if __name__ == "__main__":&#10;    import sys&#10;    asyncio.run(main())</code></pre>

您可以在这里找到完整的文件 `client.py` 。

[here](https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-python/client.py)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete &#96;client.py&#96; file here.</p></details>

## 关键组件详解

### 1. 客户端初始化

- `MCPClient` 类初始化了会话管理和API客户端

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;MCPClient&#96; class initializes with session management and API clients</p></details>

- 用于 `AsyncExitStack` 适当的资源管理

<details class="mcp-en"><summary>英文对照</summary><p>- Uses &#96;AsyncExitStack&#96; for proper resource management</p></details>

- 配置用于Claude互动的Anthropic客户端

<details class="mcp-en"><summary>英文对照</summary><p>- Configures the Anthropic client for Claude interactions</p></details>

### 2. 服务器连接

- 支持 Python 和Node.js服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Supports both Python and Node.js servers</p></details>

- 验证服务器脚本类型

<details class="mcp-en"><summary>英文对照</summary><p>- Validates server script type</p></details>

- 建立适当的沟通渠道

<details class="mcp-en"><summary>英文对照</summary><p>- Sets up proper communication channels</p></details>

- 初始化会话并列出可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>- Initializes the session and lists available tools</p></details>

### 3. 查询处理

- 保持对话背景

<details class="mcp-en"><summary>英文对照</summary><p>- Maintains conversation context</p></details>

- 处理Claude的回复和工具调用

<details class="mcp-en"><summary>英文对照</summary><p>- Handles Claude's responses and tool calls</p></details>

- 管理Claude和工具之间的信息流

<details class="mcp-en"><summary>英文对照</summary><p>- Manages the message flow between Claude and tools</p></details>

- 将成果综合为协调一致的对策

<details class="mcp-en"><summary>英文对照</summary><p>- Combines results into a coherent response</p></details>

### 4. 交互式接口

- 提供简单的命令行接口

<details class="mcp-en"><summary>英文对照</summary><p>- Provides a simple command-line interface</p></details>

- 处理用户输入和显示回复

<details class="mcp-en"><summary>英文对照</summary><p>- Handles user input and displays responses</p></details>

- 包括基本错误处理

<details class="mcp-en"><summary>英文对照</summary><p>- Includes basic error handling</p></details>

- 允许优雅的离开

<details class="mcp-en"><summary>英文对照</summary><p>- Allows graceful exit</p></details>

### 5. 资源管理

- 适当清理资源

<details class="mcp-en"><summary>英文对照</summary><p>- Proper cleanup of resources</p></details>

- 连接问题处理错误

<details class="mcp-en"><summary>英文对照</summary><p>- Error handling for connection issues</p></details>

- 优雅的关闭程序

<details class="mcp-en"><summary>英文对照</summary><p>- Graceful shutdown procedures</p></details>

## 常见定制项

1. 工具处理

<details class="mcp-en"><summary>英文对照</summary><p>1. Tool Handling</p></details>

- 修改 `process_query()` 处理特定工具类型

<details class="mcp-en"><summary>英文对照</summary><p>- Modify &#96;process_query()&#96; to handle specific tool types</p></details>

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

用任何 MCP 服务器运行客户端：

<details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details>

*bash*

<pre v-pre><code>uv run client.py path/to/server.py # python server&#10;uv run client.py path/to/build/index.js # node server</code></pre>

**说明**

如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： `python client.py .../quickstart-resources/weather-server-python/weather.py`

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-python)

<details class="mcp-en"><summary>英文对照</summary><p>If you're continuing the weather tutorial from the server quickstart, your command might look something like this: &#96;python client.py .../quickstart-resources/weather-server-python/weather.py&#96;</p></details>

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

以下是一个实例，说明如果连接到服务器上的天气服务器，它应该是什么样子：快速启动：

<details class="mcp-en"><summary>英文对照</summary><p>Here's an example of what it should look like if connected to the weather server from the server quickstart:</p></details>

![示意图](/mcp-images/client-claude-cli-python.png)

## 工作原理

当您提交查询时：

<details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details>

1. 客户端从服务器获取可用的工具列表

<details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details>

2. 您的查询随工具描述一起发送给 Claude

<details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details>

3. Claude决定使用哪些工具(如果有的话)

<details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details>

4. 客户端通过服务器执行任何请求的工具调用

<details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details>

5. 结果会寄回Claude

<details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude</p></details>

6. Claude给出了自然语言的响应

<details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details>

7. 反应会显示给你

<details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

- 总是在试捕区块中包起工具调用

<details class="mcp-en"><summary>英文对照</summary><p>- Always wrap tool calls in try-catch blocks</p></details>

- 提供有意义的错误信息

<details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details>

- 处理连接问题

<details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details>

2. 资源管理

<details class="mcp-en"><summary>英文对照</summary><p>2. Resource Management</p></details>

- 使用 `AsyncExitStack` 进行适当的清理

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;AsyncExitStack&#96; for proper cleanup</p></details>

- 完成后关闭连接

<details class="mcp-en"><summary>英文对照</summary><p>- Close connections when done</p></details>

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

[工具（Tools）](/mcp/zh/specification/2025-11-25/server/tools)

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

- 验证服务器文件有正确的扩展名(.py for Python 或。js for Node.js)

<details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.py for Python or .js for Node.js)</p></details>

正确路径使用示例：

<details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details>

*bash*

<pre v-pre><code># Relative path&#10;uv run client.py ./server/weather.py&#10;&#10;# Absolute path&#10;uv run client.py /Users/username/projects/mcp-server/weather.py&#10;&#10;# Windows path (either format works)&#10;uv run client.py C:/projects/mcp-server/weather.py&#10;uv run client.py C:\\projects\\mcp-server\\weather.py</code></pre>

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

- `FileNotFoundError` :检查您的服务器路径

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;FileNotFoundError&#96;: Check your server path</p></details>

- `Connection refused` :确保服务器运行，路径正确

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Connection refused&#96;: Ensure the server is running and the path is correct</p></details>

- `Tool execution failed` :验证工具所需的环境变量已设定

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool execution failed&#96;: Verify the tool's required environment variables are set</p></details>

- `Timeout error` :考虑增加客户端配置中的超时

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Timeout error&#96;: Consider increasing the timeout in your client configuration</p></details>

#### TypeScript

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-typescript)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- 麦克或视窗计算机

<details class="mcp-en"><summary>英文对照</summary><p>- Mac or Windows computer</p></details>

- 安装17号或17号以上节点

<details class="mcp-en"><summary>英文对照</summary><p>- Node.js 17 or higher installed</p></details>

- 安装最新版本的 `npm`

<details class="mcp-en"><summary>英文对照</summary><p>- Latest version of &#96;npm&#96; installed</p></details>

- API 自动键(克洛德)

<details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details>

## 配置开发环境

首先，让我们创造和建立我们的项目：

<details class="mcp-en"><summary>英文对照</summary><p>First, let's create and set up our project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create project directory&#10;mkdir mcp-client-typescript&#10;cd mcp-client-typescript&#10;&#10;# Initialize npm project&#10;npm init -y&#10;&#10;# Install dependencies&#10;npm install @anthropic-ai/sdk @modelcontextprotocol/sdk dotenv&#10;&#10;# Install dev dependencies&#10;npm install -D @types/node typescript&#10;&#10;# Create source file&#10;touch index.ts</code></pre>

*powershell Windows*

<pre v-pre><code># Create project directory&#10;md mcp-client-typescript&#10;cd mcp-client-typescript&#10;&#10;# Initialize npm project&#10;npm init -y&#10;&#10;# Install dependencies&#10;npm install @anthropic-ai/sdk @modelcontextprotocol/sdk dotenv&#10;&#10;# Install dev dependencies&#10;npm install -D @types/node typescript&#10;&#10;# Create source file&#10;new-item index.ts</code></pre>

更新您的 `package.json` 设置 `type: "module"` 和一个构建脚本：

<details class="mcp-en"><summary>英文对照</summary><p>Update your &#96;package.json&#96; to set &#96;type: "module"&#96; and a build script:</p></details>

*json package.json*

<pre v-pre><code>{&#10;  "type": "module",&#10;  "scripts": {&#10;    "build": "tsc &amp;&amp; chmod 755 build/index.js"&#10;  }&#10;}</code></pre>

在您的工程根中创建一个 `tsconfig.json` :

<details class="mcp-en"><summary>英文对照</summary><p>Create a &#96;tsconfig.json&#96; in the root of your project:</p></details>

*json tsconfig.json*

<pre v-pre><code>{&#10;  "compilerOptions": {&#10;    "target": "ES2022",&#10;    "module": "Node16",&#10;    "moduleResolution": "Node16",&#10;    "outDir": "./build",&#10;    "rootDir": "./",&#10;    "strict": true,&#10;    "esModuleInterop": true,&#10;    "skipLibCheck": true,&#10;    "forceConsistentCasingInFileNames": true&#10;  },&#10;  "include": ["index.ts"],&#10;  "exclude": ["node_modules"]&#10;}</code></pre>

## 配置 API 密钥

你需要安特罗皮克控制台的 API 键

[Anthropic Console](https://console.anthropic.com/settings/keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Anthropic Console.</p></details>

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

<pre v-pre><code>import { Anthropic } from "@anthropic-ai/sdk";&#10;import {&#10;  MessageParam,&#10;  Tool,&#10;} from "@anthropic-ai/sdk/resources/messages/messages.mjs";&#10;import { Client } from "@modelcontextprotocol/sdk/client/index.js";&#10;import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";&#10;import readline from "readline/promises";&#10;import dotenv from "dotenv";&#10;&#10;dotenv.config();&#10;&#10;const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;&#10;if (!ANTHROPIC_API_KEY) {&#10;  throw new Error("ANTHROPIC_API_KEY is not set");&#10;}&#10;&#10;class MCPClient {&#10;  private mcp: Client;&#10;  private anthropic: Anthropic;&#10;  private transport: StdioClientTransport | null = null;&#10;  private tools: Tool[] = [];&#10;&#10;  constructor() {&#10;    this.anthropic = new Anthropic({&#10;      apiKey: ANTHROPIC_API_KEY,&#10;    });&#10;    this.mcp = new Client({ name: "mcp-client-cli", version: "1.0.0" });&#10;  }&#10;  // methods will go here&#10;}</code></pre>

### 管理服务器连接

接下来，我们将实施连接到一个 MCP 服务器的方法：

<details class="mcp-en"><summary>英文对照</summary><p>Next, we'll implement the method to connect to an MCP server:</p></details>

*typescript*

<pre v-pre><code>async connectToServer(serverScriptPath: string) {&#10;  try {&#10;    const isJs = serverScriptPath.endsWith(".js");&#10;    const isPy = serverScriptPath.endsWith(".py");&#10;    if (!isJs &amp;&amp; !isPy) {&#10;      throw new Error("Server script must be a .js or .py file");&#10;    }&#10;    const command = isPy&#10;      ? process.platform === "win32"&#10;        ? "python"&#10;        : "python3"&#10;      : process.execPath;&#10;&#10;    this.transport = new StdioClientTransport({&#10;      command,&#10;      args: [serverScriptPath],&#10;    });&#10;    await this.mcp.connect(this.transport);&#10;&#10;    const toolsResult = await this.mcp.listTools();&#10;    this.tools = toolsResult.tools.map((tool) =&gt; {&#10;      return {&#10;        name: tool.name,&#10;        description: tool.description,&#10;        input_schema: tool.inputSchema,&#10;      };&#10;    });&#10;    console.log(&#10;      "Connected to server with tools:",&#10;      this.tools.map(({ name }) =&gt; name)&#10;    );&#10;  } catch (e) {&#10;    console.log("Failed to connect to MCP server: ", e);&#10;    throw e;&#10;  }&#10;}</code></pre>

### 查询处理逻辑

现在让我们加入处理查询和处理工具调用的核心功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's add the core functionality for processing queries and handling tool calls:</p></details>

*typescript*

<pre v-pre><code>async processQuery(query: string) {&#10;  const messages: MessageParam[] = [&#10;    {&#10;      role: "user",&#10;      content: query,&#10;    },&#10;  ];&#10;&#10;  const response = await this.anthropic.messages.create({&#10;    model: "claude-sonnet-4-20250514",&#10;    max_tokens: 1000,&#10;    messages,&#10;    tools: this.tools,&#10;  });&#10;&#10;  const finalText = [];&#10;&#10;  for (const content of response.content) {&#10;    if (content.type === "text") {&#10;      finalText.push(content.text);&#10;    } else if (content.type === "tool_use") {&#10;      const toolName = content.name;&#10;      const toolArgs = content.input as { [x: string]: unknown } | undefined;&#10;&#10;      const result = await this.mcp.callTool({&#10;        name: toolName,&#10;        arguments: toolArgs,&#10;      });&#10;      finalText.push(&#10;        `[Calling tool ${toolName} with args ${JSON.stringify(toolArgs)}]`&#10;      );&#10;&#10;      messages.push({&#10;        role: "user",&#10;        content: result.content as string,&#10;      });&#10;&#10;      const response = await this.anthropic.messages.create({&#10;        model: "claude-sonnet-4-20250514",&#10;        max_tokens: 1000,&#10;        messages,&#10;      });&#10;&#10;      finalText.push(&#10;        response.content[0].type === "text" ? response.content[0].text : ""&#10;      );&#10;    }&#10;  }&#10;&#10;  return finalText.join("\n");&#10;}</code></pre>

### 交互式聊天界面

现在我们要添加聊天循环和清理功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now we'll add the chat loop and cleanup functionality:</p></details>

*typescript*

<pre v-pre><code>async chatLoop() {&#10;  const rl = readline.createInterface({&#10;    input: process.stdin,&#10;    output: process.stdout,&#10;  });&#10;&#10;  try {&#10;    console.log("\nMCP Client Started!");&#10;    console.log("Type your queries or 'quit' to exit.");&#10;&#10;    while (true) {&#10;      const message = await rl.question("\nQuery: ");&#10;      if (message.toLowerCase() === "quit") {&#10;        break;&#10;      }&#10;      const response = await this.processQuery(message);&#10;      console.log("\n" + response);&#10;    }&#10;  } finally {&#10;    rl.close();&#10;  }&#10;}&#10;&#10;async cleanup() {&#10;  await this.mcp.close();&#10;}</code></pre>

### 主要入口

最后，我们补充主要执行逻辑：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, we'll add the main execution logic:</p></details>

*typescript*

<pre v-pre><code>async function main() {&#10;  if (process.argv.length &lt; 3) {&#10;    console.log("Usage: node index.ts &lt;path_to_server_script&gt;");&#10;    return;&#10;  }&#10;  const mcpClient = new MCPClient();&#10;  try {&#10;    await mcpClient.connectToServer(process.argv[2]);&#10;    await mcpClient.chatLoop();&#10;  } catch (e) {&#10;    console.error("Error:", e);&#10;    await mcpClient.cleanup();&#10;    process.exit(1);&#10;  } finally {&#10;    await mcpClient.cleanup();&#10;    process.exit(0);&#10;  }&#10;}&#10;&#10;main();</code></pre>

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

4. 客户端通过服务器执行任何请求的工具调用

<details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details>

5. 结果会寄回Claude

<details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude</p></details>

6. Claude给出了自然语言的响应

<details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details>

7. 反应会显示给你

<details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

- 使用 TypeScript 的类型系统来更好地检测错误

<details class="mcp-en"><summary>英文对照</summary><p>- Use TypeScript's type system for better error detection</p></details>

- 试捕区块的环工具调用

<details class="mcp-en"><summary>英文对照</summary><p>- Wrap tool calls in try-catch blocks</p></details>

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

- `Connection refused` :确保服务器运行，路径正确

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Connection refused&#96;: Ensure the server is running and the path is correct</p></details>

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

这是基于Spring AI MCP 的快速启动演示。自动配置和启动启动器。 要学习如何创建同步和async MCP 客户端手动操作，请查看Java SDK客户端文档

[Java SDK Client](https://java.sdk.modelcontextprotocol.io/)

<details class="mcp-en"><summary>英文对照</summary><p>This is a quickstart demo based on Spring AI MCP auto-configuration and boot starters. To learn how to create sync and async MCP Clients manually, consult the Java SDK Client documentation</p></details>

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

- npx 软件包管理器

<details class="mcp-en"><summary>英文对照</summary><p>- npx package manager</p></details>

- API 自动键(克洛德)

<details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details>

- 勇敢的搜索 API 密钥

<details class="mcp-en"><summary>英文对照</summary><p>- Brave Search API key</p></details>

## 配置开发环境

1. 安装 npx(节点包 eXecute):首先，确保安装 npm 并运行：

[npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)

<details class="mcp-en"><summary>英文对照</summary><p>1. Install npx (Node Package eXecute): First, make sure to install npm and then run:</p></details>

*bash*

<pre v-pre><code>npm install -g npx</code></pre>

2. 清除仓库：

<details class="mcp-en"><summary>英文对照</summary><p>2. Clone the repository:</p></details>

*bash*

<pre v-pre><code>git clone https://github.com/spring-projects/spring-ai-examples.git&#10;cd model-context-protocol/web-search/brave-chatbot</code></pre>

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

<pre v-pre><code>spring:&#10;  ai:&#10;    mcp:&#10;      client:&#10;        enabled: true&#10;        name: brave-search-client&#10;        version: 1.0.0&#10;        type: SYNC&#10;        request-timeout: 20s&#10;        stdio:&#10;          root-change-notification: true&#10;          servers-configuration: classpath:/mcp-servers-config.json&#10;        toolcallback:&#10;          enabled: true&#10;    anthropic:&#10;      api-key: ${ANTHROPIC_API_KEY}</code></pre>

这激活了 `spring-ai-starter-mcp-client` ，以根据提供的服务器配置创建一个或多个 `McpClient` s. `spring.ai.mcp.client.toolcallback.enabled=true` 属性可以使工具回调机制，自动将所有 MCP 工具登记为Spring AI工具。 默认已禁用。

<details class="mcp-en"><summary>英文对照</summary><p>This activates the &#96;spring-ai-starter-mcp-client&#96; to create one or more &#96;McpClient&#96;s based on the provided server configuration. The &#96;spring.ai.mcp.client.toolcallback.enabled=true&#96; property enables the tool callback mechanism, that automatically registers all MCP tool as spring ai tools. It is disabled by default.</p></details>

3. MCP 服务器配置 ( `mcp-servers-config.json` ):

<details class="mcp-en"><summary>英文对照</summary><p>3. MCP Server Configuration (&#96;mcp-servers-config.json&#96;):</p></details>

*json*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "brave-search": {&#10;      "command": "npx",&#10;      "args": ["-y", "@modelcontextprotocol/server-brave-search"],&#10;      "env": {&#10;        "BRAVE_API_KEY": "&lt;PUT YOUR BRAVE API KEY&gt;"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

### 聊天执行

聊天器使用Spring AI的聊天集成 MCP 工具执行：

<details class="mcp-en"><summary>英文对照</summary><p>The chatbot is implemented using Spring AI's ChatClient with MCP tool integration:</p></details>

*java*

<pre v-pre><code>var chatClient = chatClientBuilder&#10;    .defaultSystem("You are useful assistant, expert in AI and Java.")&#10;    .defaultToolCallbacks((Object[]) mcpToolAdapter.toolCallbacks())&#10;    .defaultAdvisors(new MessageChatMemoryAdvisor(new InMemoryChatMemory()))&#10;    .build();</code></pre>

主要特点：

<details class="mcp-en"><summary>英文对照</summary><p>Key features:</p></details>

- 使用Claude AI模型来理解自然语言

<details class="mcp-en"><summary>英文对照</summary><p>- Uses Claude AI model for natural language understanding</p></details>

-通过 MCP 整合勇者搜索，以建立实时网络搜索能力

<details class="mcp-en"><summary>英文对照</summary><p>- Integrates Brave Search through MCP for real-time web search capabilities</p></details>

- 使用InMemoryChatMemory维持对话记忆

<details class="mcp-en"><summary>英文对照</summary><p>- Maintains conversation memory using InMemoryChatMemory</p></details>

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

-通过 `McpSyncClientCustomizer` 或 `McpAsyncClientCustomizer` 客户定制

<details class="mcp-en"><summary>英文对照</summary><p>- Client customization through &#96;McpSyncClientCustomizer&#96; or &#96;McpAsyncClientCustomizer&#96;</p></details>

- 具有多种传输类型的多个客户： `STDIO` 和 `SSE` (服务员-恒星事件)

<details class="mcp-en"><summary>英文对照</summary><p>- Multiple clients with multiple transport types: &#96;STDIO&#96; and &#96;SSE&#96; (Server-Sent Events)</p></details>

- 与Spring AI的工具执行框架相结合

<details class="mcp-en"><summary>英文对照</summary><p>- Integration with Spring AI's tool execution framework</p></details>

- 客户自动初始化和生命周期管理

<details class="mcp-en"><summary>英文对照</summary><p>- Automatic client initialization and lifecycle management</p></details>

对于基于WebFlux的应用程序，您可以使用WebFlux启动器代替：

<details class="mcp-en"><summary>英文对照</summary><p>For WebFlux-based applications, you can use the WebFlux starter instead:</p></details>

*xml*

<pre v-pre><code>&lt;dependency&gt;&#10;    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;&#10;    &lt;artifactId&gt;spring-ai-mcp-client-webflux-spring-boot-starter&lt;/artifactId&gt;&#10;&lt;/dependency&gt;</code></pre>

这提供了类似的功能，但采用了基于WebFlux的SSE传输执行，推荐用于生产部署。

<details class="mcp-en"><summary>英文对照</summary><p>This provides similar functionality but uses a WebFlux-based SSE transport implementation, recommended for production deployments.</p></details>

#### Kotlin

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/kotlin-sdk/tree/main/samples/kotlin-mcp-client)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

- 11号或以上的约旦第纳尔

<details class="mcp-en"><summary>英文对照</summary><p>- JDK 11 or higher</p></details>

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

<pre v-pre><code>// Check latest versions at https://github.com/modelcontextprotocol/kotlin-sdk/releases&#10;val mcpVersion = "0.9.0"&#10;val ktorVersion = "3.2.3"&#10;val anthropicVersion = "2.15.0"&#10;val slf4jVersion = "2.0.17"&#10;&#10;plugins {&#10;    kotlin("jvm") version "2.3.20"&#10;    id("com.gradleup.shadow") version "8.3.9"&#10;    application&#10;}&#10;&#10;application {&#10;    mainClass.set("MainKt")&#10;}&#10;&#10;dependencies {&#10;    implementation("io.modelcontextprotocol:kotlin-sdk:$mcpVersion")&#10;    implementation("io.ktor:ktor-client-cio:$ktorVersion")&#10;    implementation("com.anthropic:anthropic-java:$anthropicVersion")&#10;    implementation("org.slf4j:slf4j-simple:$slf4jVersion")&#10;}</code></pre>

校验所有设置是否正确：

<details class="mcp-en"><summary>英文对照</summary><p>Verify that everything is set up correctly:</p></details>

*bash*

<pre v-pre><code>./gradlew build</code></pre>

## 配置 API 密钥

你需要安特罗皮克控制台的 API 键

[Anthropic Console](https://console.anthropic.com/settings/keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Anthropic Console.</p></details>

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

<pre v-pre><code>class MCPClient(apiKey: String) : AutoCloseable {&#10;    private val anthropic = AnthropicOkHttpClient.builder()&#10;        .apiKey(apiKey)&#10;        .build()&#10;&#10;  private val mcp: Client = Client(&#10;        clientInfo = Implementation(name = "mcp-client-cli", version = "1.0.0")&#10;  )&#10;    private var serverProcess: Process? = null&#10;    private lateinit var tools: List&lt;ToolUnion&gt;&#10;&#10;    // methods will go here&#10;&#10;    override fun close() {&#10;        runBlocking {&#10;            mcp.close()&#10;        }&#10;        serverProcess?.destroy()&#10;        anthropic.close()&#10;    }&#10;}</code></pre>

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

现在让我们加入处理查询和处理工具调用的核心功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's add the core functionality for processing queries and handling tool calls:</p></details>

*kotlin*

<pre v-pre><code>suspend fun processQuery(query: String): String {&#10;    val messages = mutableListOf(&#10;        MessageParam.builder()&#10;            .role(MessageParam.Role.USER)&#10;            .content(query)&#10;            .build(),&#10;    )&#10;&#10;    val response = anthropic.messages().create(&#10;        MessageCreateParams.builder()&#10;            .model("claude-sonnet-4-20250514")&#10;            .maxTokens(1024)&#10;            .messages(messages)&#10;            .tools(tools)&#10;            .build(),&#10;    )&#10;&#10;    val finalText = mutableListOf&lt;String&gt;()&#10;    response.content().forEach { content -&gt;&#10;        when {&#10;            content.isText() -&gt; finalText.add(content.text().get().text())&#10;&#10;            content.isToolUse() -&gt; {&#10;                val toolName = content.toolUse().get().name()&#10;                val toolArgs =&#10;                    content.toolUse().get()._input().convert(object : TypeReference&lt;Map&lt;String, JsonValue&gt;&gt;() {})&#10;&#10;                val result = mcp.callTool(&#10;                    name = toolName,&#10;                    arguments = toolArgs ?: emptyMap(),&#10;                )&#10;                finalText.add("[Calling tool $toolName with args $toolArgs]")&#10;&#10;                messages.add(&#10;                    MessageParam.builder()&#10;                        .role(MessageParam.Role.USER)&#10;                        .content(&#10;                            result.content&#10;                                .filterIsInstance&lt;TextContent&gt;()&#10;                                .joinToString("\n") { it.text }&#10;                        )&#10;                        .build(),&#10;                )&#10;&#10;                val aiResponse = anthropic.messages().create(&#10;                    MessageCreateParams.builder()&#10;                        .model("claude-sonnet-4-20250514")&#10;                        .maxTokens(1024)&#10;                        .messages(messages)&#10;                        .build(),&#10;                )&#10;&#10;                finalText.add(aiResponse.content().first().text().get().text())&#10;            }&#10;        }&#10;    }&#10;&#10;    return finalText.joinToString("\n")&#10;}</code></pre>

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

<pre v-pre><code>---&#10;config:&#10;    theme: neutral&#10;---&#10;sequenceDiagram&#10;    actor User&#10;    participant Client&#10;    participant Claude&#10;    participant MCP_Server as MCP Server&#10;    participant Tools&#10;&#10;    User-&gt;&gt;Client: Send query&#10;    Client&lt;&lt;-&gt;&gt;MCP_Server: Get available tools&#10;    Client-&gt;&gt;Claude: Send query with tool descriptions&#10;    Claude--&gt;&gt;Client: Decide tool execution&#10;    Client-&gt;&gt;MCP_Server: Request tool execution&#10;    MCP_Server-&gt;&gt;Tools: Execute chosen tools&#10;    Tools--&gt;&gt;MCP_Server: Return results&#10;    MCP_Server--&gt;&gt;Client: Send results&#10;    Client-&gt;&gt;Claude: Send tool results&#10;    Claude--&gt;&gt;Client: Provide final response&#10;    Client--&gt;&gt;User: Display response</code></pre>

当您提交查询时：

<details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details>

1. 客户端从服务器获取可用的工具列表

<details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details>

2. 您的查询随工具描述一起发送给 Claude

<details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details>

3. Claude决定使用哪些工具(如果有的话)

<details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details>

4. 客户端通过服务器执行任何请求的工具调用

<details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details>

5. 结果会寄回Claude

<details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude</p></details>

6. Claude给出了自然语言的响应

<details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details>

7. 反应会显示给你

<details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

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

<pre v-pre><code># Relative path&#10;java -jar build/libs/client.jar ./server/build/libs/server.jar&#10;&#10;# Absolute path&#10;java -jar build/libs/client.jar /Users/username/projects/mcp-server/build/libs/server.jar&#10;&#10;# Windows path (either format works)&#10;java -jar build/libs/client.jar C:/projects/mcp-server/build/libs/server.jar&#10;java -jar build/libs/client.jar C:\\projects\\mcp-server\\build\\libs\\server.jar</code></pre>

### 构建问题

- 使用 `./gradlew build` 或 `./gradlew shadowJar` (不是 `./gradlew jar` ) 创建带有所有依赖性的阴影 JAR

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;./gradlew build&#96; or &#96;./gradlew shadowJar&#96; (not &#96;./gradlew jar&#96;) to create the shadow JAR with all dependencies</p></details>

-如果您得到 JDK 版本错误，请确保您安装的 JDK 版本匹配或超过 `jvmToolchain` 设置于 `build.gradle.kts`

<details class="mcp-en"><summary>英文对照</summary><p>- If you get JDK version errors, ensure your installed JDK version matches or exceeds the &#96;jvmToolchain&#96; setting in &#96;build.gradle.kts&#96;</p></details>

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

- `Connection refused` :确保服务器运行，路径正确

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Connection refused&#96;: Ensure the server is running and the path is correct</p></details>

- `Tool execution failed` :验证工具所需的环境变量已设定

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool execution failed&#96;: Verify the tool's required environment variables are set</p></details>

- `ANTHROPIC_API_KEY is not set` :检查您的环境变量

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;ANTHROPIC_API_KEY is not set&#96;: Check your environment variables</p></details>

#### C\#

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/csharp-sdk/tree/main/samples/QuickstartClient)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

开始之前，请确认系统满足以下条件。

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details>

-.NET 8.0或更高

<details class="mcp-en"><summary>英文对照</summary><p>- .NET 8.0 or higher</p></details>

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

<pre v-pre><code>dotnet add package ModelContextProtocol --prerelease&#10;dotnet add package Anthropic.SDK&#10;dotnet add package Microsoft.Extensions.Hosting&#10;dotnet add package Microsoft.Extensions.AI</code></pre>

## 配置 API 密钥

你需要安特罗皮克控制台的 API 键

[Anthropic Console](https://console.anthropic.com/settings/keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Anthropic Console.</p></details>

*bash*

<pre v-pre><code>dotnet user-secrets init&#10;dotnet user-secrets set "ANTHROPIC_API_KEY" "&lt;your key here&gt;"</code></pre>

## 创建客户端

### 客户端基本结构

首先，让我们在文件中设置基本的客户类 `Program.cs` :

<details class="mcp-en"><summary>英文对照</summary><p>First, let's setup the basic client class in the file &#96;Program.cs&#96;:</p></details>

*csharp*

<pre v-pre><code>using Anthropic.SDK;&#10;using Microsoft.Extensions.AI;&#10;using Microsoft.Extensions.Configuration;&#10;using Microsoft.Extensions.Hosting;&#10;using ModelContextProtocol.Client;&#10;using ModelContextProtocol.Protocol.Transport;&#10;&#10;var builder = Host.CreateApplicationBuilder(args);&#10;&#10;builder.Configuration&#10;    .AddEnvironmentVariables()&#10;    .AddUserSecrets&lt;Program&gt;();</code></pre>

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

<pre v-pre><code>using var anthropicClient = new AnthropicClient(new APIAuthentication(builder.Configuration["ANTHROPIC_API_KEY"]))&#10;    .Messages&#10;    .AsBuilder()&#10;    .UseFunctionInvocation()&#10;    .Build();&#10;&#10;var options = new ChatOptions&#10;{&#10;    MaxOutputTokens = 1000,&#10;    ModelId = "claude-sonnet-4-20250514",&#10;    Tools = [.. tools]&#10;};&#10;&#10;Console.ForegroundColor = ConsoleColor.Green;&#10;Console.WriteLine("MCP Client Started!");&#10;Console.ResetColor();&#10;&#10;PromptForInput();&#10;while(Console.ReadLine() is string query &amp;&amp; !"exit".Equals(query, StringComparison.OrdinalIgnoreCase))&#10;{&#10;    if (string.IsNullOrWhiteSpace(query))&#10;    {&#10;        PromptForInput();&#10;        continue;&#10;    }&#10;&#10;    await foreach (var message in anthropicClient.GetStreamingResponseAsync(query, options))&#10;    {&#10;        Console.Write(message);&#10;    }&#10;    Console.WriteLine();&#10;&#10;    PromptForInput();&#10;}&#10;&#10;static void PromptForInput()&#10;{&#10;    Console.WriteLine("Enter a command (or 'exit' to quit):");&#10;    Console.ForegroundColor = ConsoleColor.Cyan;&#10;    Console.Write("&gt; ");&#10;    Console.ResetColor();&#10;}</code></pre>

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

-客户端读取用户输入，并发送到服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- The client reads user input and sends it to the server.</p></details>

- 服务器处理查询并返回回复。

<details class="mcp-en"><summary>英文对照</summary><p>- The server processes the query and returns a response.</p></details>

- 反应显示在用户身上。

<details class="mcp-en"><summary>英文对照</summary><p>- The response is displayed to the user.</p></details>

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

-见工具处决

<details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details>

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

- 麦克或视窗计算机

<details class="mcp-en"><summary>英文对照</summary><p>- Mac or Windows computer</p></details>

- Ruby 3.2.0或更高安装(Anthropic SDK要求)

[Anthropic SDK](https://github.com/anthropics/anthropic-sdk-ruby)

<details class="mcp-en"><summary>英文对照</summary><p>- Ruby 3.2.0 or higher installed (required by the Anthropic SDK)</p></details>

- API 自动键(克洛德)

<details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details>

## 配置开发环境

首先，创建一个新的Ruby项目：

<details class="mcp-en"><summary>英文对照</summary><p>First, create a new Ruby project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create project directory&#10;mkdir mcp-client&#10;cd mcp-client&#10;&#10;# Create a Gemfile&#10;bundle init&#10;&#10;# Add required dependencies&#10;bundle add anthropic base64 dotenv mcp&#10;&#10;# Create our main file&#10;touch client.rb</code></pre>

*powershell Windows*

<pre v-pre><code># Create project directory&#10;mkdir mcp-client&#10;cd mcp-client&#10;&#10;# Create a Gemfile&#10;bundle init&#10;&#10;# Add required dependencies&#10;bundle add anthropic base64 dotenv mcp&#10;&#10;# Create our main file&#10;new-item client.rb</code></pre>

## 配置 API 密钥

你需要安特罗皮克控制台的 API 键

[Anthropic Console](https://console.anthropic.com/settings/keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Anthropic Console.</p></details>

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

<pre v-pre><code>require "anthropic"&#10;require "dotenv/load"&#10;require "json"&#10;require "mcp"&#10;&#10;class MCPClient&#10;  ANTHROPIC_MODEL = "claude-sonnet-4-20250514"&#10;&#10;  def initialize&#10;    @mcp_client = nil&#10;    @transport = nil&#10;    @anthropic_client = nil&#10;  end&#10;&#10;  # methods will go here&#10;end</code></pre>

### 管理服务器连接

接下来，我们将实施连接到一个 MCP 服务器的方法：

<details class="mcp-en"><summary>英文对照</summary><p>Next, we'll implement the method to connect to an MCP server:</p></details>

*ruby*

<pre v-pre><code>def connect_to_server(server_script_path)&#10;  command = case File.extname(server_script_path)&#10;  when ".rb"&#10;    "ruby"&#10;  when ".py"&#10;    "python3"&#10;  when ".js"&#10;    "node"&#10;  else&#10;    raise ArgumentError, "Server script must be a .rb, .py, or .js file."&#10;  end&#10;&#10;  @transport = MCP::Client::Stdio.new(command: command, args: [server_script_path])&#10;  @mcp_client = MCP::Client.new(transport: @transport)&#10;  @mcp_client.connect&#10;&#10;  tool_names = @mcp_client.tools.map(&amp;:name)&#10;  puts "\nConnected to server with tools: #{tool_names}"&#10;end</code></pre>

### 查询处理逻辑

现在让我们加入处理查询和处理工具调用的核心功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's add the core functionality for processing queries and handling tool calls:</p></details>

*ruby*

<pre v-pre><code>private&#10;&#10;def process_query(query)&#10;  messages = [{ role: "user", content: query }]&#10;&#10;  available_tools = @mcp_client.tools.map do |tool|&#10;    { name: tool.name, description: tool.description, input_schema: tool.input_schema }&#10;  end&#10;&#10;  # Initial Claude API call.&#10;  response = chat(messages, tools: available_tools)&#10;&#10;  # Process response and handle tool calls.&#10;  if response.content.any?(Anthropic::Models::ToolUseBlock)&#10;    assistant_content = response.content.filter_map do |content_block|&#10;      case content_block&#10;      when Anthropic::Models::TextBlock&#10;        { type: "text", text: content_block.text }&#10;      when Anthropic::Models::ToolUseBlock&#10;        { type: "tool_use", id: content_block.id, name: content_block.name, input: content_block.input }&#10;      end&#10;    end&#10;    messages &lt;&lt; { role: "assistant", content: assistant_content }&#10;  end&#10;&#10;  response.content.each_with_object([]) do |content, response_parts|&#10;    case content&#10;    when Anthropic::Models::TextBlock&#10;      response_parts &lt;&lt; content.text&#10;    when Anthropic::Models::ToolUseBlock&#10;      # Execute tool call via MCP.&#10;      result = @mcp_client.call_tool(name: content.name, arguments: content.input)&#10;      response_parts &lt;&lt; "[Calling tool #{content.name} with args #{content.input.to_json}]"&#10;&#10;      tool_result_content = result.dig("result", "content")&#10;      result_text = if tool_result_content.is_a?(Array)&#10;        tool_result_content.filter_map { |content_item| content_item["text"] }.join("\n")&#10;      else&#10;        tool_result_content.to_s&#10;      end&#10;&#10;      messages &lt;&lt; {&#10;        role: "user",&#10;        content: [{&#10;          type: "tool_result",&#10;          tool_use_id: content.id,&#10;          content: result_text&#10;        }]&#10;      }&#10;&#10;      # Get next response from Claude.&#10;      response = chat(messages)&#10;&#10;      response.content.each do |content_block|&#10;        response_parts &lt;&lt; content_block.text if content_block.is_a?(Anthropic::Models::TextBlock)&#10;      end&#10;    end&#10;  end.join("\n")&#10;end&#10;&#10;def chat(messages, tools: nil)&#10;  params = { model: ANTHROPIC_MODEL, max_tokens: 1000, messages: messages }&#10;  params[:tools] = tools if tools&#10;&#10;  anthropic_client.messages.create(**params)&#10;end&#10;&#10;def anthropic_client&#10;  @anthropic_client ||= Anthropic::Client.new(api_key: ENV["ANTHROPIC_API_KEY"])&#10;end</code></pre>

### 交互式聊天界面

现在我们要添加聊天循环和清理功能：

<details class="mcp-en"><summary>英文对照</summary><p>Now we'll add the chat loop and cleanup functionality:</p></details>

*ruby*

<pre v-pre><code>def chat_loop&#10;  puts &lt;&lt;~MESSAGE&#10;    MCP Client Started!&#10;    Type your queries or 'quit' to exit.&#10;  MESSAGE&#10;&#10;  loop do&#10;    print "\nQuery: "&#10;    line = $stdin.gets&#10;    break if line.nil?&#10;&#10;    query = line.chomp.strip&#10;    break if query.downcase == "quit"&#10;    next if query.empty?&#10;&#10;    begin&#10;      response = process_query(query)&#10;      puts "\n#{response}"&#10;    rescue =&gt; e&#10;      puts "\nError: #{e.message}"&#10;    end&#10;  end&#10;end&#10;&#10;def cleanup&#10;  @transport&amp;.close&#10;end</code></pre>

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

-在使用工具调用前，建立助手内容

<details class="mcp-en"><summary>英文对照</summary><p>- Builds assistant content once before iterating tool calls</p></details>

-通过执行工具调用 `@mcp_client.call_tool`

<details class="mcp-en"><summary>英文对照</summary><p>- Executes tool calls via &#96;@mcp_client.call_tool&#96;</p></details>

- 使用 `chat` 帮助方法来包装 Anthropic API 调用

<details class="mcp-en"><summary>英文对照</summary><p>- Uses &#96;chat&#96; helper method to wrap Anthropic API calls</p></details>

- 提取工具结果内容与 `result.dig("result", "content")`

<details class="mcp-en"><summary>英文对照</summary><p>- Extracts tool result content with &#96;result.dig("result", "content")&#96;</p></details>

- 将工具结果交给Claude，以便作出最后答复

<details class="mcp-en"><summary>英文对照</summary><p>- Passes tool results back to Claude for a final response</p></details>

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

4. 客户端通过服务器执行任何请求的工具调用

<details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details>

5. 结果会寄回Claude

<details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude</p></details>

6. Claude给出了自然语言的响应

<details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details>

7. 反应会显示给你

<details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

- 包装工具调用 `begin` ... `rescue` 块

<details class="mcp-en"><summary>英文对照</summary><p>- Wrap tool calls in &#96;begin&#96;...&#96;rescue&#96; blocks</p></details>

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

[工具（Tools）](/mcp/zh/specification/2025-11-25/server/tools)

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

- `Errno::ENOENT` :检查您的服务器路径，并确保命令( `ruby` , `python3` , `node` )是可用的

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Errno::ENOENT&#96;: Check your server path and ensure the command (&#96;ruby&#96;, &#96;python3&#96;, &#96;node&#96;) is available</p></details>

- `Connection refused` :确保服务器运行，路径正确

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Connection refused&#96;: Ensure the server is running and the path is correct</p></details>

- `Tool execution failed` :验证工具所需的环境变量已设定

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool execution failed&#96;: Verify the tool's required environment variables are set</p></details>

- `Anthropic::Errors::AuthenticationError` :检查您的 `.env` 文件是否有效 `ANTHROPIC_API_KEY`

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Anthropic::Errors::AuthenticationError&#96;: Check your &#96;.env&#96; file has a valid &#96;ANTHROPIC_API_KEY&#96;</p></details>

#### Rust

本教程的完整代码见下方链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-rust)

<details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details>

## 系统要求

在开始前，请确保您的 Linux 系统符合这些要求：

<details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your Linux system meets these requirements:</p></details>

- 最新稳定版的《锈和货物》

[Rust and Cargo](https://www.rust-lang.org/tools/install)

<details class="mcp-en"><summary>英文对照</summary><p>- Latest stable version of Rust and Cargo</p></details>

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

<pre v-pre><code>[package]&#10;name = "mcp-client-rust"&#10;version = "0.1.0"&#10;edition = "2024"&#10;&#10;[dependencies]&#10;anyhow = "1.0.100"&#10;genai = "0.4.2"&#10;rmcp = { version = "0.8.0", features = ["server", "client", "transport-io", "transport-child-process"] }&#10;tokio = { version = "1.47.1", features = ["full"] }&#10;tracing = "0.1.41"&#10;tracing-subscriber = { version = "0.3", features = ["env-filter"] }&#10;serde_json = "1.0.128"&#10;dotenvy = "0.15.7"&#10;reqwest = "0.12.23"</code></pre>

`rmcp` 箱型提供Rust MCP SDK和孩子-过程传输。 这个例子使用 `genai` 条框向Claude发送请求，并在模型请求中代表工具。

[rmcp](https://github.com/modelcontextprotocol/rust-sdk) · [genai](https://github.com/jeremychone/rust-genai)

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;rmcp&#96; crate provides the Rust MCP SDK and child-process transport. This example uses the &#96;genai&#96; crate to send requests to Claude and represent tools in the model request.</p></details>

## 配置 API 密钥

你需要安特罗皮克控制台的 API 键

[Anthropic Console](https://console.anthropic.com/settings/keys)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need an Anthropic API key from the Anthropic Console.</p></details>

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

打开 `src/main.rs` ，并替换其内容，通过以下各节进行工作。

<details class="mcp-en"><summary>英文对照</summary><p>Open &#96;src/main.rs&#96; and replace its contents as you work through the following sections.</p></details>

### 进口和客户结构

首先，加入进口、模型常数和基本客户结构：

<details class="mcp-en"><summary>英文对照</summary><p>First, add the imports, model constant, and basic client structure:</p></details>

*rust*

<pre v-pre><code>use anyhow::{Context, Result, bail};&#10;use genai::Client;&#10;use genai::chat::{&#10;    ChatMessage, ChatRequest, ChatResponse, ContentPart, Tool as GenaiTool, ToolResponse,&#10;};&#10;use rmcp::model::{CallToolRequestParam, Tool as McpTool};&#10;use rmcp::service::{RoleClient, RunningService, ServiceExt};&#10;use rmcp::transport::TokioChildProcess;&#10;use serde_json::Value;&#10;use tokio::io::{self, AsyncBufReadExt, BufReader};&#10;use tokio::process::Command;&#10;&#10;const MODEL_ANTHROPIC: &amp;str = "claude-sonnet-4-20250514";&#10;&#10;struct MCPClient {&#10;    anthropic: Client,&#10;    session: Option&lt;RunningService&lt;RoleClient, ()&gt;&gt;,&#10;    tools: Vec&lt;GenaiTool&gt;,&#10;}</code></pre>

客户端保留了模型API客户端，活动 MCP 会话，以及连接服务器所广告的工具。

<details class="mcp-en"><summary>英文对照</summary><p>The client keeps the model API client, the active MCP session, and the tools advertised by the connected server.</p></details>

### 客户端初始化

下一步，初始化模型客户端，并开始时不设 MCP 会话或工具：

<details class="mcp-en"><summary>英文对照</summary><p>Next, initialize the model client and start without an MCP session or tools:</p></details>

*rust*

<pre v-pre><code>impl MCPClient {&#10;    fn new() -&gt; Result&lt;Self&gt; {&#10;        Ok(MCPClient {&#10;            anthropic: Client::default(),&#10;            session: None,&#10;            tools: Vec::new(),&#10;        })&#10;    }&#10;&#10;    // Additional methods will go here.&#10;}</code></pre>

`genai::Client::default()` 当发送请求时，读取 `ANTHROPIC_API_KEY` 环境变量。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;genai::Client::default()&#96; reads the &#96;ANTHROPIC_API_KEY&#96; environment variable when it sends a request.</p></details>

### 管理服务器连接

在 `impl MCPClient` 块内添加此方法：

<details class="mcp-en"><summary>英文对照</summary><p>Add this method inside the &#96;impl MCPClient&#96; block:</p></details>

*rust*

<pre v-pre><code>async fn connect_to_server(&amp;mut self, server_args: &amp;[String]) -&gt; Result&lt;()&gt; {&#10;    if self.session.is_some() {&#10;        bail!("Client is already connected to a server");&#10;    }&#10;&#10;    let mut command = Command::new(&amp;server_args[0]);&#10;    command.args(&amp;server_args[1..]);&#10;&#10;    let process = TokioChildProcess::new(command)&#10;        .with_context(|| format!("Failed to spawn server process for {:?}", server_args))?;&#10;&#10;    let session = ().serve(process).await?;&#10;&#10;    let rmcp_tools = session&#10;        .list_all_tools()&#10;        .await&#10;        .context("Unable to list tools from server")?;&#10;&#10;    let tool_names: Vec&lt;String&gt; = rmcp_tools&#10;        .iter()&#10;        .map(|tool| tool.name.to_string())&#10;        .collect();&#10;&#10;    println!("Connected to server with tools: {tool_names:?}");&#10;&#10;    self.tools = convert_tools(&amp;rmcp_tools);&#10;    self.session = Some(session);&#10;    Ok(())&#10;}</code></pre>

这种方法：

<details class="mcp-en"><summary>英文对照</summary><p>This method:</p></details>

1. 使用命令行上提供的指令和参数启动服务器为子进程

<details class="mcp-en"><summary>英文对照</summary><p>1. Starts the server as a child process using the command and arguments supplied on the command line</p></details>

2. stdio 设立 MCP 个会话

<details class="mcp-en"><summary>英文对照</summary><p>2. Establishes an MCP session over stdio</p></details>

3. 列出服务器所广告的所有工具

<details class="mcp-en"><summary>英文对照</summary><p>3. Lists all tools advertised by the server</p></details>

4. 将这些工具转换为模型请求中使用的格式

<details class="mcp-en"><summary>英文对照</summary><p>4. Converts those tools into the format used in model requests</p></details>

### 转换 MCP 工具

在 `impl MCPClient` 块外添加此函数：

<details class="mcp-en"><summary>英文对照</summary><p>Add this function outside the &#96;impl MCPClient&#96; block:</p></details>

*rust*

<pre v-pre><code>fn convert_tools(tools: &amp;[McpTool]) -&gt; Vec&lt;GenaiTool&gt; {&#10;    tools&#10;        .iter()&#10;        .map(|tool| GenaiTool {&#10;            name: tool.name.to_string(),&#10;            description: tool.description.as_deref().map(str::to_string),&#10;            schema: Some(Value::Object(tool.input_schema.as_ref().clone())),&#10;            config: None,&#10;        })&#10;        .collect()&#10;}</code></pre>

MCP 和模型API描述具有类似信息但有不同Rust类型的工具。 `convert_tools` 将每个 MCP 工具的名称，描述，和输入的chema都映射到一个 `genai` 工具定义中。

<details class="mcp-en"><summary>英文对照</summary><p>MCP and model APIs describe tools with similar information but different Rust types. &#96;convert_tools&#96; maps each MCP tool's name, description, and input schema into a &#96;genai&#96; tool definition.</p></details>

### 发送模式请求

在内部添加此助动器方法 `impl MCPClient` :

<details class="mcp-en"><summary>英文对照</summary><p>Add this helper method inside &#96;impl MCPClient&#96;:</p></details>

*rust*

<pre v-pre><code>async fn request_model(&amp;self, chat_req: &amp;ChatRequest) -&gt; Result&lt;ChatResponse&gt; {&#10;    let response = self&#10;        .anthropic&#10;        .exec_chat(MODEL_ANTHROPIC, chat_req.clone(), None)&#10;        .await&#10;        .context("Anthropic chat request failed")?;&#10;&#10;    Ok(response)&#10;}</code></pre>

这将模型请求处理保存在一个地方，如果API请求失败，则会添加有用的上下文。

<details class="mcp-en"><summary>英文对照</summary><p>This keeps model request handling in one place and adds useful context if the API request fails.</p></details>

### 查询处理逻辑

现在在内部添加核心查询处理方法 `impl MCPClient` :

<details class="mcp-en"><summary>英文对照</summary><p>Now add the core query-processing method inside &#96;impl MCPClient&#96;:</p></details>

*rust*

<pre v-pre><code>async fn process_query(&amp;mut self, query: &amp;str) -&gt; Result&lt;String&gt; {&#10;    let session = self&#10;        .session&#10;        .as_ref()&#10;        .context("Client is not connected to any server")?;&#10;&#10;    let mut messages = vec![ChatMessage::user(query)];&#10;    let mut final_text = Vec::new();&#10;&#10;    // Initial Claude API call with tools&#10;    let mut chat_req = ChatRequest::new(messages.clone()).with_tools(self.tools.clone());&#10;    let mut chat_rsp = self.request_model(&amp;chat_req).await?;&#10;&#10;    // Process response content - collect text and handle tool calls&#10;    for text in chat_rsp.texts() {&#10;        final_text.push(text.to_string());&#10;    }&#10;&#10;    let tool_calls = chat_rsp.tool_calls();&#10;    if !tool_calls.is_empty() {&#10;        // Append assistant's response to message history&#10;        messages.push(ChatMessage::assistant(chat_rsp.content.clone()));&#10;&#10;        // Execute each tool call and collect responses&#10;        let mut tool_results = Vec::new();&#10;        for tool_call in tool_calls {&#10;            // Add information about the tool call to final text&#10;            let tool_args_str = serde_json::to_string(&amp;tool_call.fn_arguments)&#10;                .unwrap_or_else(|_| "{}".to_string());&#10;&#10;            final_text.push(format!(&#10;                "[Calling tool {} with args {}]",&#10;                tool_call.fn_name, tool_args_str&#10;            ));&#10;&#10;            // Query the MCP server&#10;            let tool_result = session&#10;                .call_tool(CallToolRequestParam {&#10;                    name: tool_call.fn_name.clone().into(),&#10;                    arguments: tool_call.fn_arguments.as_object().cloned(),&#10;                })&#10;                .await&#10;                .with_context(|| format!("Tool call {} failed", tool_call.fn_name))?;&#10;&#10;            let payload = serde_json::to_string(&amp;tool_result)&#10;                .context("Failed to serialize tool result")?;&#10;&#10;            tool_results.push(ContentPart::ToolResponse(ToolResponse::new(&#10;                tool_call.call_id.clone(),&#10;                payload,&#10;            )));&#10;        }&#10;&#10;        // Append tool responses to message history&#10;        messages.push(ChatMessage::user(tool_results));&#10;&#10;        // Build the next request and query model&#10;        chat_req = ChatRequest::new(messages.clone());&#10;        chat_rsp = self.request_model(&amp;chat_req).await?;&#10;&#10;        // Collect text from response&#10;        for text in chat_rsp.texts() {&#10;            final_text.push(text.to_string());&#10;        }&#10;    }&#10;&#10;    Ok(final_text.join("\n"))&#10;}</code></pre>

该方法首先将用户的查询和可用的工具发送给Claude. 当Claude请求工具时，客户端通过 MCP 会话执行每个请求，将结果送回Claude，并收集最终文本响应。

<details class="mcp-en"><summary>英文对照</summary><p>The method first sends the user's query and available tools to Claude. When Claude requests tools, the client executes each request through the MCP session, sends the results back to Claude, and collects the final text response.</p></details>

### 交互式聊天界面

将交互终端环路添加到内部 `impl MCPClient` :

<details class="mcp-en"><summary>英文对照</summary><p>Add the interactive terminal loop inside &#96;impl MCPClient&#96;:</p></details>

*rust*

<pre v-pre><code>async fn chat_loop(&amp;mut self) -&gt; Result&lt;()&gt; {&#10;    println!("\nMCP Client Started!");&#10;    println!("Type your queries or 'quit' to exit.");&#10;&#10;    let mut stdin = BufReader::new(io::stdin());&#10;    let mut input = String::new();&#10;&#10;    loop {&#10;        print!("\nQuery: ");&#10;        std::io::Write::flush(&amp;mut std::io::stdout())?;&#10;&#10;        input.clear();&#10;        if stdin.read_line(&amp;mut input).await? == 0 {&#10;            break; // EOF&#10;        }&#10;&#10;        let query = input.trim();&#10;        if query.eq_ignore_ascii_case("quit") {&#10;            break;&#10;        }&#10;        if query.is_empty() {&#10;            continue;&#10;        }&#10;&#10;        match self.process_query(query).await {&#10;            Ok(response) =&gt; println!("\n{}", response),&#10;            Err(err) =&gt; println!("\nError: {}", err),&#10;        }&#10;    }&#10;&#10;    Ok(())&#10;}</code></pre>

环接受查询，直到用户类型 `quit` 或关闭标准输入。 查询错误不终止客户端而打印。

<details class="mcp-en"><summary>英文对照</summary><p>The loop accepts queries until the user types &#96;quit&#96; or closes standard input. Query errors are printed without terminating the client.</p></details>

### 清理

将此方法添加到内部 `impl MCPClient` 以停止 MCP 会话和子进程：

<details class="mcp-en"><summary>英文对照</summary><p>Add this method inside &#96;impl MCPClient&#96; to stop the MCP session and child process:</p></details>

*rust*

<pre v-pre><code>async fn cleanup(&amp;mut self) -&gt; Result&lt;()&gt; {&#10;    if let Some(session) = self.session.take() {&#10;        let _ = session.cancel().await;&#10;    }&#10;    Ok(())&#10;}</code></pre>

### 主要入口

最后，在 `impl MCPClient` 块外添加一个同步入口：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, add the asynchronous entry point outside the &#96;impl MCPClient&#96; block:</p></details>

*rust*

<pre v-pre><code>#[tokio::main]&#10;async fn main() -&gt; Result&lt;()&gt; {&#10;    dotenvy::dotenv().context("Failed to load env file")?;&#10;&#10;    let mut args = std::env::args();&#10;    let _ = args.next();&#10;    let server_args: Vec&lt;String&gt; = args.collect();&#10;&#10;    if server_args.is_empty() {&#10;        eprintln!("Usage: cargo run -- &lt;server_script_or_binary&gt; [args...]");&#10;        std::process::exit(1);&#10;    }&#10;&#10;    let mut client = MCPClient::new()?;&#10;&#10;    let result = async {&#10;        client.connect_to_server(&amp;server_args).await?;&#10;        client.chat_loop().await&#10;    }&#10;    .await;&#10;&#10;    let cleanup_result = client.cleanup().await;&#10;&#10;    result?;&#10;    cleanup_result?;&#10;&#10;    Ok(())&#10;}</code></pre>

入口加载 `.env` ，将所有剩余的命令行参数作为服务器命令处理，连接客户端，启动聊天循环，并确保退出前的清理运行。

<details class="mcp-en"><summary>英文对照</summary><p>The entry point loads &#96;.env&#96;, treats all remaining command-line arguments as the server command, connects the client, starts the chat loop, and ensures cleanup runs before exiting.</p></details>

### 校验完整文件

在运行客户端之前，确认 `src/main.rs` 中的项目被置于正确的范围：

<details class="mcp-en"><summary>英文对照</summary><p>Before running the client, confirm the items in &#96;src/main.rs&#96; are placed at the correct scope:</p></details>

- `new` , `connect_to_server` , `process_query` , `request_model` , `chat_loop` , `cleanup` 是单 `impl MCPClient` 块内的方法。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;new&#96;, &#96;connect_to_server&#96;, &#96;process_query&#96;, &#96;request_model&#96;, &#96;chat_loop&#96;, and &#96;cleanup&#96; are methods inside the single &#96;impl MCPClient&#96; block.</p></details>

- `main` 和 `convert_tools` 是 `impl MCPClient` 块外的函数。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;main&#96; and &#96;convert_tools&#96; are functions outside the &#96;impl MCPClient&#96; block.</p></details>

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

2. 列出该服务器可用的工具

<details class="mcp-en"><summary>英文对照</summary><p>2. List the tools available from that server</p></details>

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

1. 客户端将您的查询和服务器可用的工具发送给Claude

<details class="mcp-en"><summary>英文对照</summary><p>1. The client sends your query and the server's available tools to Claude</p></details>

2. Claude决定使用哪些工具，如果有的话。

<details class="mcp-en"><summary>英文对照</summary><p>2. Claude decides which tools, if any, to use</p></details>

3. 客户端通过 MCP 会话执行请求的工具

<details class="mcp-en"><summary>英文对照</summary><p>3. The client executes requested tools through the MCP session</p></details>

4. 工具结果被送回Claude

<details class="mcp-en"><summary>英文对照</summary><p>4. Tool results are sent back to Claude</p></details>

5. Claude给出了自然语言的响应

<details class="mcp-en"><summary>英文对照</summary><p>5. Claude provides a natural language response</p></details>

6. 响应显示在终端

<details class="mcp-en"><summary>英文对照</summary><p>6. The response is displayed in the terminal</p></details>

## 最佳实践

1. 处理错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details>

- 添加上下文到进程、 MCP 、模型 API和序列化边界上

<details class="mcp-en"><summary>英文对照</summary><p>- Add context to errors at process, MCP, model API, and serialization boundaries</p></details>

- 报告单个查询错误，而不结束交互式会话

<details class="mcp-en"><summary>英文对照</summary><p>- Report individual query errors without terminating the interactive session</p></details>

-在运行服务器命令前验证其内容

<details class="mcp-en"><summary>英文对照</summary><p>- Validate server commands before running them</p></details>

2. 资源管理

<details class="mcp-en"><summary>英文对照</summary><p>2. Resource Management</p></details>

-在清理过程中总是取消 MCP 会话

<details class="mcp-en"><summary>英文对照</summary><p>- Always cancel the MCP session during cleanup</p></details>

- 即使在连接或聊天-浏览操作失败时，确保清理运行

<details class="mcp-en"><summary>英文对照</summary><p>- Ensure cleanup runs even when connection or chat-loop operations fail</p></details>

-在会话活动时避免启动第二个服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Avoid starting a second server while a session is active</p></details>

3. 安全

<details class="mcp-en"><summary>英文对照</summary><p>3. Security</p></details>

- 安全存储 API 密钥 `.env`

<details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in &#96;.env&#96;</p></details>

-在允许模型驱动的调用之前审查服务器暴露的工具

<details class="mcp-en"><summary>英文对照</summary><p>- Review the tools exposed by a server before allowing model-driven calls</p></details>

-只连接服务器和您信任的可执行命令

<details class="mcp-en"><summary>英文对照</summary><p>- Connect only to servers and executable commands you trust</p></details>

## 排查问题

### 服务器命令问题

`cargo run --` 之后的论证必须形成完整的命令。 解释的服务器脚本需要运行时间：

<details class="mcp-en"><summary>英文对照</summary><p>The arguments after &#96;cargo run --&#96; must form a complete command. Interpreted server scripts need their runtime:</p></details>

*bash*

<pre v-pre><code># Correct&#10;cargo run -- python ./server/weather.py&#10;cargo run -- node ./server/build/index.js&#10;&#10;# Incorrect: a Python script is not necessarily executable by itself&#10;cargo run -- ./server/weather.py</code></pre>

如果找不到命令，请使用其绝对路径，或者在您 `PATH` 中验证它。

<details class="mcp-en"><summary>英文对照</summary><p>If a command cannot be found, use its absolute path or verify it is available in your &#96;PATH&#96;.</p></details>

### 环境文件问题

如果您看到 `Failed to load env file` ，请确保 `.env` 存在于运行客户端的目录中。

<details class="mcp-en"><summary>英文对照</summary><p>If you see &#96;Failed to load env file&#96;, ensure &#96;.env&#96; exists in the directory where you run the client.</p></details>

如果模型请求报告缺失的 API 密钥，请确认 `.env` 包含：

<details class="mcp-en"><summary>英文对照</summary><p>If the model request reports a missing API key, confirm that &#96;.env&#96; contains:</p></details>

*text*

<pre v-pre><code>ANTHROPIC_API_KEY=your-api-key-goes-here</code></pre>

### 工具和反应错误

- `Unable to list tools from server` :验证服务器成功启动并进行通信 stdio

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Unable to list tools from server&#96;: Verify the server starts successfully and communicates over stdio</p></details>

- `Tool call ... failed` :验证服务器工具所需的参数和环境变量

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool call ... failed&#96;: Verify the server tool's required arguments and environment variables</p></details>

- `Failed to serialize tool result` :检查服务器对不支持或内容不规范的反应

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Failed to serialize tool result&#96;: Inspect the server's response for unsupported or malformed content</p></details>

## 下一步

#### 示例服务器

[示例服务器](/mcp/zh/examples)

查看我们的官方 MCP 服务器和执行的画廊

<details class="mcp-en"><summary>英文对照</summary><p>Check out our gallery of official MCP servers and implementations</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
