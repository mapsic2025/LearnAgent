import{_ as t,a}from"./chunks/quickstart-dotnet-client.mpWZgPkx.js";import{_ as s,o as l,c as r,a2 as n}from"./chunks/framework.B3-UceDD.js";const q=JSON.parse('{"title":"构建 MCP 客户端","description":"","frontmatter":{"title":"构建 MCP 客户端","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/docs/2025-11-25/develop/build-client.md","filePath":"mcp/zh/docs/2025-11-25/develop/build-client.md"}'),o={name:"mcp/zh/docs/2025-11-25/develop/build-client.md"};function i(p,e,c,m,u,d){return l(),r("div",null,[...e[0]||(e[0]=[n(`<h1 id="构建-mcp-客户端" tabindex="-1">构建 MCP 客户端 <a class="header-anchor" href="#构建-mcp-客户端" aria-label="Permalink to &quot;构建 MCP 客户端&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-11-25 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2025-11-25/develop/build-client.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Build an MCP client</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><div class="tip custom-block"><p class="custom-block-title">LearnAgent 提示</p><p>以下为上游的多语言示例，部分操作需要模型服务或联网。只想在本地练习 Python，可先做<a href="/LearnAgent/mcp/python.html">模拟 CloudWatch 实验</a>。</p></div><p>动手开发可以接入 MCP 服务器的客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>Get started building your own client that can integrate with all MCP servers.</p></details><p>本教程将构建一个由大语言模型驱动、能连接 MCP 服务器的聊天机器人客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>In this tutorial, you&#39;ll learn how to build an LLM-powered chatbot client that connects to MCP servers.</p></details><p>开始之前，建议先阅读构建 MCP 服务器的教程，了解客户端和服务器如何通信。</p><p><a href="/LearnAgent/mcp/zh/docs/2025-11-25/develop/build-server.html">构建 MCP 服务器</a></p><details class="mcp-en"><summary>英文对照</summary><p>Before you begin, it helps to have gone through our Build an MCP Server tutorial so you can understand how clients and servers communicate.</p></details><h4 id="python" tabindex="-1">Python <a class="header-anchor" href="#python" aria-label="Permalink to &quot;Python&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-python" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>麦克或视窗计算机</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Mac or Windows computer</p></details><ul><li>最新版本已安装 Python</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Latest Python version installed</p></details><ul><li>已安装最新版 <code>uv</code>。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Latest version of \`uv\` installed</p></details><h2 id="配置开发环境" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先用 <code>uv</code> 创建 Python 项目。</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a new Python project with \`uv\`:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create project directory
uv init mcp-client
cd mcp-client

# Create virtual environment
uv venv

# Activate virtual environment
source .venv/bin/activate

# Install required packages
uv add mcp anthropic python-dotenv

# Remove boilerplate files
rm main.py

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

# Remove boilerplate files
del main.py

# Create our main file
new-item client.py</code></pre><h2 id="配置-api-密钥" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要安特罗皮克控制台的 API 键</p><p><a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">Anthropic Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Anthropic Console.</p></details><p>创建 <code>.env</code> 文件存放密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`.env\` file to store it:</p></details><p><em>bash</em></p><pre><code>echo &quot;ANTHROPIC_API_KEY=your-api-key-goes-here&quot; &gt; .env</code></pre><p>把 <code>.env</code> 加到 <code>.gitignore</code> 中。</p><details class="mcp-en"><summary>英文对照</summary><p>Add \`.env\` to your \`.gitignore\`:</p></details><p><em>bash</em></p><pre><code>echo &quot;.env&quot; &gt;&gt; .gitignore</code></pre><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="客户端基本结构" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>首先，我们先安排进口品，并创造基本的客户类：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s set up our imports and create the basic client class:</p></details><p><em>python</em></p><pre><code>import asyncio
from typing import Optional
from contextlib import AsyncExitStack

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

from anthropic import Anthropic
from dotenv import load_dotenv

load_dotenv()  # load environment variables from .env

class MCPClient:
    def __init__(self):
        # Initialize session and client objects
        self.session: Optional[ClientSession] = None
        self.exit_stack = AsyncExitStack()
        self.anthropic = Anthropic()
    # methods will go here</code></pre><h3 id="管理服务器连接" tabindex="-1">管理服务器连接 <a class="header-anchor" href="#管理服务器连接" aria-label="Permalink to &quot;管理服务器连接&quot;">​</a></h3><p>接下来，我们将实施连接到一个 MCP 服务器的方法：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, we&#39;ll implement the method to connect to an MCP server:</p></details><p><em>python</em></p><pre><code>async def connect_to_server(self, server_script_path: str):
    &quot;&quot;&quot;Connect to an MCP server

    Args:
        server_script_path: Path to the server script (.py or .js)
    &quot;&quot;&quot;
    is_python = server_script_path.endswith(&#39;.py&#39;)
    is_js = server_script_path.endswith(&#39;.js&#39;)
    if not (is_python or is_js):
        raise ValueError(&quot;Server script must be a .py or .js file&quot;)

    command = &quot;python&quot; if is_python else &quot;node&quot;
    server_params = StdioServerParameters(
        command=command,
        args=[server_script_path],
        env=None
    )

    stdio_transport = await self.exit_stack.enter_async_context(stdio_client(server_params))
    self.stdio, self.write = stdio_transport
    self.session = await self.exit_stack.enter_async_context(ClientSession(self.stdio, self.write))

    await self.session.initialize()

    # List available tools
    response = await self.session.list_tools()
    tools = response.tools
    print(&quot;\\nConnected to server with tools:&quot;, [tool.name for tool in tools])</code></pre><h3 id="查询处理逻辑" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在让我们加入处理查询和处理工具调用的核心功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s add the core functionality for processing queries and handling tool calls:</p></details><p><em>python</em></p><pre><code>async def process_query(self, query: str) -&gt; str:
    &quot;&quot;&quot;Process a query using Claude and available tools&quot;&quot;&quot;
    messages = [
        {
            &quot;role&quot;: &quot;user&quot;,
            &quot;content&quot;: query
        }
    ]

    response = await self.session.list_tools()
    available_tools = [{
        &quot;name&quot;: tool.name,
        &quot;description&quot;: tool.description,
        &quot;input_schema&quot;: tool.inputSchema
    } for tool in response.tools]

    # Initial Claude API call
    response = self.anthropic.messages.create(
        model=&quot;claude-sonnet-4-20250514&quot;,
        max_tokens=1000,
        messages=messages,
        tools=available_tools
    )

    # Process response and handle tool calls
    final_text = []

    assistant_message_content = []
    for content in response.content:
        if content.type == &#39;text&#39;:
            final_text.append(content.text)
            assistant_message_content.append(content)
        elif content.type == &#39;tool_use&#39;:
            tool_name = content.name
            tool_args = content.input

            # Execute tool call
            result = await self.session.call_tool(tool_name, tool_args)
            final_text.append(f&quot;[Calling tool {tool_name} with args {tool_args}]&quot;)

            assistant_message_content.append(content)
            messages.append({
                &quot;role&quot;: &quot;assistant&quot;,
                &quot;content&quot;: assistant_message_content
            })
            messages.append({
                &quot;role&quot;: &quot;user&quot;,
                &quot;content&quot;: [
                    {
                        &quot;type&quot;: &quot;tool_result&quot;,
                        &quot;tool_use_id&quot;: content.id,
                        &quot;content&quot;: result.content
                    }
                ]
            })

            # Get next response from Claude
            response = self.anthropic.messages.create(
                model=&quot;claude-sonnet-4-20250514&quot;,
                max_tokens=1000,
                messages=messages,
                tools=available_tools
            )

            final_text.append(response.content[0].text)

    return &quot;\\n&quot;.join(final_text)</code></pre><h3 id="交互式聊天界面" tabindex="-1">交互式聊天界面 <a class="header-anchor" href="#交互式聊天界面" aria-label="Permalink to &quot;交互式聊天界面&quot;">​</a></h3><p>现在我们要添加聊天循环和清理功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now we&#39;ll add the chat loop and cleanup functionality:</p></details><p><em>python</em></p><pre><code>async def chat_loop(self):
    &quot;&quot;&quot;Run an interactive chat loop&quot;&quot;&quot;
    print(&quot;\\nMCP Client Started!&quot;)
    print(&quot;Type your queries or &#39;quit&#39; to exit.&quot;)

    while True:
        try:
            query = input(&quot;\\nQuery: &quot;).strip()

            if query.lower() == &#39;quit&#39;:
                break

            response = await self.process_query(query)
            print(&quot;\\n&quot; + response)

        except Exception as e:
            print(f&quot;\\nError: {str(e)}&quot;)

async def cleanup(self):
    &quot;&quot;&quot;Clean up resources&quot;&quot;&quot;
    await self.exit_stack.aclose()</code></pre><h3 id="主要入口" tabindex="-1">主要入口 <a class="header-anchor" href="#主要入口" aria-label="Permalink to &quot;主要入口&quot;">​</a></h3><p>最后，我们补充主要执行逻辑：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, we&#39;ll add the main execution logic:</p></details><p><em>python</em></p><pre><code>async def main():
    if len(sys.argv) &lt; 2:
        print(&quot;Usage: python client.py &lt;path_to_server_script&gt;&quot;)
        sys.exit(1)

    client = MCPClient()
    try:
        await client.connect_to_server(sys.argv[1])
        await client.chat_loop()
    finally:
        await client.cleanup()

if __name__ == &quot;__main__&quot;:
    import sys
    asyncio.run(main())</code></pre><p>您可以在这里找到完整的文件 <code>client.py</code> 。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-python/client.py" target="_blank" rel="noreferrer">here</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete \`client.py\` file here.</p></details><h2 id="关键组件详解" tabindex="-1">关键组件详解 <a class="header-anchor" href="#关键组件详解" aria-label="Permalink to &quot;关键组件详解&quot;">​</a></h2><h3 id="_1-客户端初始化" tabindex="-1">1. 客户端初始化 <a class="header-anchor" href="#_1-客户端初始化" aria-label="Permalink to &quot;1. 客户端初始化&quot;">​</a></h3><ul><li><code>MCPClient</code> 类初始化了会话管理和API客户端</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`MCPClient\` class initializes with session management and API clients</p></details><ul><li>用于 <code>AsyncExitStack</code> 适当的资源管理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`AsyncExitStack\` for proper resource management</p></details><ul><li>配置用于Claude互动的Anthropic客户端</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Configures the Anthropic client for Claude interactions</p></details><h3 id="_2-服务器连接" tabindex="-1">2. 服务器连接 <a class="header-anchor" href="#_2-服务器连接" aria-label="Permalink to &quot;2. 服务器连接&quot;">​</a></h3><ul><li>支持 Python 和Node.js服务器</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Supports both Python and Node.js servers</p></details><ul><li>验证服务器脚本类型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validates server script type</p></details><ul><li>建立适当的沟通渠道</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Sets up proper communication channels</p></details><ul><li>初始化会话并列出可用的工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Initializes the session and lists available tools</p></details><h3 id="_3-查询处理" tabindex="-1">3. 查询处理 <a class="header-anchor" href="#_3-查询处理" aria-label="Permalink to &quot;3. 查询处理&quot;">​</a></h3><ul><li>保持对话背景</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Maintains conversation context</p></details><ul><li>处理Claude的回复和工具调用</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handles Claude&#39;s responses and tool calls</p></details><ul><li>管理Claude和工具之间的信息流</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Manages the message flow between Claude and tools</p></details><ul><li>将成果综合为协调一致的对策</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Combines results into a coherent response</p></details><h3 id="_4-交互式接口" tabindex="-1">4. 交互式接口 <a class="header-anchor" href="#_4-交互式接口" aria-label="Permalink to &quot;4. 交互式接口&quot;">​</a></h3><ul><li>提供简单的命令行接口</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provides a simple command-line interface</p></details><ul><li>处理用户输入和显示回复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handles user input and displays responses</p></details><ul><li>包括基本错误处理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Includes basic error handling</p></details><ul><li>允许优雅的离开</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Allows graceful exit</p></details><h3 id="_5-资源管理" tabindex="-1">5. 资源管理 <a class="header-anchor" href="#_5-资源管理" aria-label="Permalink to &quot;5. 资源管理&quot;">​</a></h3><ul><li>适当清理资源</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Proper cleanup of resources</p></details><ul><li>连接问题处理错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Error handling for connection issues</p></details><ul><li>优雅的关闭程序</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Graceful shutdown procedures</p></details><h2 id="常见定制项" tabindex="-1">常见定制项 <a class="header-anchor" href="#常见定制项" aria-label="Permalink to &quot;常见定制项&quot;">​</a></h2><ol><li>工具处理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Tool Handling</p></details><ul><li>修改 <code>process_query()</code> 处理特定工具类型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Modify \`process_query()\` to handle specific tool types</p></details><ul><li>添加工具调用时的自定义错误处理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add custom error handling for tool calls</p></details><ul><li>实施针对具体工具的响应格式</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement tool-specific response formatting</p></details><ol start="2"><li>响应处理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Response Processing</p></details><ul><li>定制工具结果格式化方法</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Customize how tool results are formatted</p></details><ul><li>添加响应过滤或转换</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add response filtering or transformation</p></details><ul><li>实施自定义记录</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement custom logging</p></details><ol start="3"><li>用户界面</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. User Interface</p></details><ul><li>添加图形用户界面或网络界面</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add a GUI or web interface</p></details><ul><li>执行丰富的控制台输出</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement rich console output</p></details><ul><li>添加命令历史或自动补全</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add command history or auto-completion</p></details><h2 id="运行客户端" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>用任何 MCP 服务器运行客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details><p><em>bash</em></p><pre><code>uv run client.py path/to/server.py # python server
uv run client.py path/to/build/index.js # node server</code></pre><p><strong>说明</strong></p><p>如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： <code>python client.py .../quickstart-resources/weather-server-python/weather.py</code></p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-python" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, your command might look something like this: \`python client.py .../quickstart-resources/weather-server-python/weather.py\`</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>连接到指定的服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details><ol start="2"><li>列出可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><p>以下是一个实例，说明如果连接到服务器上的天气服务器，它应该是什么样子：快速启动：</p><details class="mcp-en"><summary>英文对照</summary><p>Here&#39;s an example of what it should look like if connected to the weather server from the server quickstart:</p></details><p><img src="`+t+`" alt="示意图"></p><h2 id="工作原理" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>当您提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details><ol><li>客户端从服务器获取可用的工具列表</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details><ol start="2"><li>您的查询随工具描述一起发送给 Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details><ol start="3"><li>Claude决定使用哪些工具(如果有的话)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details><ol start="4"><li>客户端通过服务器执行任何请求的工具调用</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details><ol start="5"><li>结果会寄回Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude</p></details><ol start="6"><li>Claude给出了自然语言的响应</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details><ol start="7"><li>反应会显示给你</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details><h2 id="最佳实践" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>总是在试捕区块中包起工具调用</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Always wrap tool calls in try-catch blocks</p></details><ul><li>提供有意义的错误信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details><ul><li>处理连接问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details><ol start="2"><li>资源管理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Resource Management</p></details><ul><li>使用 <code>AsyncExitStack</code> 进行适当的清理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`AsyncExitStack\` for proper cleanup</p></details><ul><li>完成后关闭连接</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Close connections when done</p></details><ul><li>处理服务器断开</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handle server disconnections</p></details><ol start="3"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Security</p></details><ul><li>安全存储 API 密钥 <code>.env</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in \`.env\`</p></details><ul><li>验证服务器的响应</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate server responses</p></details><ul><li>工具权限要小心</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with tool permissions</p></details><ol start="4"><li>工具名称</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Tool Names</p></details><ul><li>工具名称可按此处指定的格式验证</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/tools.html">工具（Tools）</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Tool names can be validated according to the format specified here</p></details><p>-如果工具名称符合指定格式，则不应失败 MCP 客户端的验证</p><details class="mcp-en"><summary>英文对照</summary><p>- If a tool name conforms to the specified format, it should not fail validation by an MCP client</p></details><h2 id="排查问题" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器路径问题" tabindex="-1">服务器路径问题 <a class="header-anchor" href="#服务器路径问题" aria-label="Permalink to &quot;服务器路径问题&quot;">​</a></h3><ul><li>双检查您服务器脚本的路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details><p>-如果相对路径不起作用，则使用绝对路径</p><details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn&#39;t working</p></details><p>-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)</p><details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\\\) in the path</p></details><ul><li>验证服务器文件有正确的扩展名(.py for Python 或。js for Node.js)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.py for Python or .js for Node.js)</p></details><p>正确路径使用示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details><p><em>bash</em></p><pre><code># Relative path
uv run client.py ./server/weather.py

# Absolute path
uv run client.py /Users/username/projects/mcp-server/weather.py

# Windows path (either format works)
uv run client.py C:/projects/mcp-server/weather.py
uv run client.py C:\\\\projects\\\\mcp-server\\\\weather.py</code></pre><h3 id="反应时间" tabindex="-1">反应时间 <a class="header-anchor" href="#反应时间" aria-label="Permalink to &quot;反应时间&quot;">​</a></h3><ul><li>第一次反应可能要30秒才能回来</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details><p>-这是正常的，而且发生的时候：</p><details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details><ul><li>服务器初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details><ul><li>Claude处理查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details><ul><li>工具正在执行中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details><p>-随后的反应通常更快</p><details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details><p>-在最初等待期间不要打断这一过程</p><details class="mcp-en"><summary>英文对照</summary><p>- Don&#39;t interrupt the process during this initial waiting period</p></details><h3 id="常见错误消息" tabindex="-1">常见错误消息 <a class="header-anchor" href="#常见错误消息" aria-label="Permalink to &quot;常见错误消息&quot;">​</a></h3><p>若见：</p><details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details><ul><li><code>FileNotFoundError</code> :检查您的服务器路径</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`FileNotFoundError\`: Check your server path</p></details><ul><li><code>Connection refused</code> :确保服务器运行，路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Connection refused\`: Ensure the server is running and the path is correct</p></details><ul><li><code>Tool execution failed</code> :验证工具所需的环境变量已设定</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool execution failed\`: Verify the tool&#39;s required environment variables are set</p></details><ul><li><code>Timeout error</code> :考虑增加客户端配置中的超时</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Timeout error\`: Consider increasing the timeout in your client configuration</p></details><h4 id="typescript" tabindex="-1">TypeScript <a class="header-anchor" href="#typescript" aria-label="Permalink to &quot;TypeScript&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-typescript" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-1" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-1" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>麦克或视窗计算机</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Mac or Windows computer</p></details><ul><li>安装17号或17号以上节点</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Node.js 17 or higher installed</p></details><ul><li>安装最新版本的 <code>npm</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Latest version of \`npm\` installed</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><h2 id="配置开发环境-1" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-1" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，让我们创造和建立我们的项目：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s create and set up our project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create project directory
mkdir mcp-client-typescript
cd mcp-client-typescript

# Initialize npm project
npm init -y

# Install dependencies
npm install @anthropic-ai/sdk @modelcontextprotocol/sdk dotenv

# Install dev dependencies
npm install -D @types/node typescript

# Create source file
touch index.ts</code></pre><p><em>powershell Windows</em></p><pre><code># Create project directory
md mcp-client-typescript
cd mcp-client-typescript

# Initialize npm project
npm init -y

# Install dependencies
npm install @anthropic-ai/sdk @modelcontextprotocol/sdk dotenv

# Install dev dependencies
npm install -D @types/node typescript

# Create source file
new-item index.ts</code></pre><p>更新您的 <code>package.json</code> 设置 <code>type: &quot;module&quot;</code> 和一个构建脚本：</p><details class="mcp-en"><summary>英文对照</summary><p>Update your \`package.json\` to set \`type: &quot;module&quot;\` and a build script:</p></details><p><em>json package.json</em></p><pre><code>{
  &quot;type&quot;: &quot;module&quot;,
  &quot;scripts&quot;: {
    &quot;build&quot;: &quot;tsc &amp;&amp; chmod 755 build/index.js&quot;
  }
}</code></pre><p>在您的工程根中创建一个 <code>tsconfig.json</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`tsconfig.json\` in the root of your project:</p></details><p><em>json tsconfig.json</em></p><pre><code>{
  &quot;compilerOptions&quot;: {
    &quot;target&quot;: &quot;ES2022&quot;,
    &quot;module&quot;: &quot;Node16&quot;,
    &quot;moduleResolution&quot;: &quot;Node16&quot;,
    &quot;outDir&quot;: &quot;./build&quot;,
    &quot;rootDir&quot;: &quot;./&quot;,
    &quot;strict&quot;: true,
    &quot;esModuleInterop&quot;: true,
    &quot;skipLibCheck&quot;: true,
    &quot;forceConsistentCasingInFileNames&quot;: true
  },
  &quot;include&quot;: [&quot;index.ts&quot;],
  &quot;exclude&quot;: [&quot;node_modules&quot;]
}</code></pre><h2 id="配置-api-密钥-1" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-1" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要安特罗皮克控制台的 API 键</p><p><a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">Anthropic Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Anthropic Console.</p></details><p>创建 <code>.env</code> 文件存放密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`.env\` file to store it:</p></details><p><em>bash</em></p><pre><code>echo &quot;ANTHROPIC_API_KEY=&lt;your key here&gt;&quot; &gt; .env</code></pre><p>把 <code>.env</code> 加到 <code>.gitignore</code> 中。</p><details class="mcp-en"><summary>英文对照</summary><p>Add \`.env\` to your \`.gitignore\`:</p></details><p><em>bash</em></p><pre><code>echo &quot;.env&quot; &gt;&gt; .gitignore</code></pre><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端-1" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-1" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="客户端基本结构-1" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构-1" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>首先，让我们建立进口，并在 <code>index.ts</code> 中创建基本的客户类：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s set up our imports and create the basic client class in \`index.ts\`:</p></details><p><em>typescript</em></p><pre><code>import { Anthropic } from &quot;@anthropic-ai/sdk&quot;;
import {
  MessageParam,
  Tool,
} from &quot;@anthropic-ai/sdk/resources/messages/messages.mjs&quot;;
import { Client } from &quot;@modelcontextprotocol/sdk/client/index.js&quot;;
import { StdioClientTransport } from &quot;@modelcontextprotocol/sdk/client/stdio.js&quot;;
import readline from &quot;readline/promises&quot;;
import dotenv from &quot;dotenv&quot;;

dotenv.config();

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
if (!ANTHROPIC_API_KEY) {
  throw new Error(&quot;ANTHROPIC_API_KEY is not set&quot;);
}

class MCPClient {
  private mcp: Client;
  private anthropic: Anthropic;
  private transport: StdioClientTransport | null = null;
  private tools: Tool[] = [];

  constructor() {
    this.anthropic = new Anthropic({
      apiKey: ANTHROPIC_API_KEY,
    });
    this.mcp = new Client({ name: &quot;mcp-client-cli&quot;, version: &quot;1.0.0&quot; });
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

  const response = await this.anthropic.messages.create({
    model: &quot;claude-sonnet-4-20250514&quot;,
    max_tokens: 1000,
    messages,
    tools: this.tools,
  });

  const finalText = [];

  for (const content of response.content) {
    if (content.type === &quot;text&quot;) {
      finalText.push(content.text);
    } else if (content.type === &quot;tool_use&quot;) {
      const toolName = content.name;
      const toolArgs = content.input as { [x: string]: unknown } | undefined;

      const result = await this.mcp.callTool({
        name: toolName,
        arguments: toolArgs,
      });
      finalText.push(
        \`[Calling tool \${toolName} with args \${JSON.stringify(toolArgs)}]\`
      );

      messages.push({
        role: &quot;user&quot;,
        content: result.content as string,
      });

      const response = await this.anthropic.messages.create({
        model: &quot;claude-sonnet-4-20250514&quot;,
        max_tokens: 1000,
        messages,
      });

      finalText.push(
        response.content[0].type === &quot;text&quot; ? response.content[0].text : &quot;&quot;
      );
    }
  }

  return finalText.join(&quot;\\n&quot;);
}</code></pre><h3 id="交互式聊天界面-1" tabindex="-1">交互式聊天界面 <a class="header-anchor" href="#交互式聊天界面-1" aria-label="Permalink to &quot;交互式聊天界面&quot;">​</a></h3><p>现在我们要添加聊天循环和清理功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now we&#39;ll add the chat loop and cleanup functionality:</p></details><p><em>typescript</em></p><pre><code>async chatLoop() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    console.log(&quot;\\nMCP Client Started!&quot;);
    console.log(&quot;Type your queries or &#39;quit&#39; to exit.&quot;);

    while (true) {
      const message = await rl.question(&quot;\\nQuery: &quot;);
      if (message.toLowerCase() === &quot;quit&quot;) {
        break;
      }
      const response = await this.processQuery(message);
      console.log(&quot;\\n&quot; + response);
    }
  } finally {
    rl.close();
  }
}

async cleanup() {
  await this.mcp.close();
}</code></pre><h3 id="主要入口-1" tabindex="-1">主要入口 <a class="header-anchor" href="#主要入口-1" aria-label="Permalink to &quot;主要入口&quot;">​</a></h3><p>最后，我们补充主要执行逻辑：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, we&#39;ll add the main execution logic:</p></details><p><em>typescript</em></p><pre><code>async function main() {
  if (process.argv.length &lt; 3) {
    console.log(&quot;Usage: node index.ts &lt;path_to_server_script&gt;&quot;);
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
node build/index.js path/to/build/index.js # node server</code></pre><p><strong>说明</strong></p><p>如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： <code>node build/index.js .../quickstart-resources/weather-server-typescript/build/index.js</code></p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-typescript" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, your command might look something like this: \`node build/index.js .../quickstart-resources/weather-server-typescript/build/index.js\`</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>连接到指定的服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details><ol start="2"><li>列出可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><h2 id="工作原理-1" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理-1" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>当您提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details><ol><li>客户端从服务器获取可用的工具列表</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details><ol start="2"><li>您的查询随工具描述一起发送给 Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details><ol start="3"><li>Claude决定使用哪些工具(如果有的话)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details><ol start="4"><li>客户端通过服务器执行任何请求的工具调用</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details><ol start="5"><li>结果会寄回Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude</p></details><ol start="6"><li>Claude给出了自然语言的响应</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details><ol start="7"><li>反应会显示给你</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details><h2 id="最佳实践-1" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-1" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>使用 TypeScript 的类型系统来更好地检测错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use TypeScript&#39;s type system for better error detection</p></details><ul><li>试捕区块的环工具调用</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Wrap tool calls in try-catch blocks</p></details><ul><li>提供有意义的错误信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details><ul><li>处理连接问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details><ol start="2"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Security</p></details><ul><li>安全存储 API 密钥 <code>.env</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in \`.env\`</p></details><ul><li>验证服务器的响应</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate server responses</p></details><ul><li>工具权限要小心</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with tool permissions</p></details><h2 id="排查问题-1" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题-1" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器路径问题-1" tabindex="-1">服务器路径问题 <a class="header-anchor" href="#服务器路径问题-1" aria-label="Permalink to &quot;服务器路径问题&quot;">​</a></h3><ul><li>双检查您服务器脚本的路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details><p>-如果相对路径不起作用，则使用绝对路径</p><details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn&#39;t working</p></details><p>-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)</p><details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\\\) in the path</p></details><ul><li>验证服务器文件有正确的扩展名(.js for Node.js或。py for Python )</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.js for Node.js or .py for Python)</p></details><p>正确路径使用示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details><p><em>bash</em></p><pre><code># Relative path
node build/index.js ./server/build/index.js

# Absolute path
node build/index.js /Users/username/projects/mcp-server/build/index.js

# Windows path (either format works)
node build/index.js C:/projects/mcp-server/build/index.js
node build/index.js C:\\\\projects\\\\mcp-server\\\\build\\\\index.js</code></pre><h3 id="反应时间-1" tabindex="-1">反应时间 <a class="header-anchor" href="#反应时间-1" aria-label="Permalink to &quot;反应时间&quot;">​</a></h3><ul><li>第一次反应可能要30秒才能回来</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details><p>-这是正常的，而且发生的时候：</p><details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details><ul><li>服务器初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details><ul><li>Claude处理查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details><ul><li>工具正在执行中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details><p>-随后的反应通常更快</p><details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details><p>-在最初等待期间不要打断这一过程</p><details class="mcp-en"><summary>英文对照</summary><p>- Don&#39;t interrupt the process during this initial waiting period</p></details><h3 id="常见错误消息-1" tabindex="-1">常见错误消息 <a class="header-anchor" href="#常见错误消息-1" aria-label="Permalink to &quot;常见错误消息&quot;">​</a></h3><p>若见：</p><details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details><ul><li><code>Error: Cannot find module</code> :检查您的构建文件夹并确保 TypeScript 汇编成功</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Error: Cannot find module\`: Check your build folder and ensure TypeScript compilation succeeded</p></details><ul><li><code>Connection refused</code> :确保服务器运行，路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Connection refused\`: Ensure the server is running and the path is correct</p></details><ul><li><code>Tool execution failed</code> :验证工具所需的环境变量已设定</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool execution failed\`: Verify the tool&#39;s required environment variables are set</p></details><ul><li><code>ANTHROPIC_API_KEY is not set</code> :检查您的。env文件和环境变量</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`ANTHROPIC_API_KEY is not set\`: Check your .env file and environment variables</p></details><ul><li><code>TypeError</code> :确保您使用正确的类型来进行工具参数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`TypeError\`: Ensure you&#39;re using the correct types for tool arguments</p></details><ul><li><code>BadRequestError</code> :确保您有足够的信用额度访问 Anthropic API</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`BadRequestError\`: Ensure you have enough credits to access the Anthropic API</p></details><h4 id="java" tabindex="-1">Java <a class="header-anchor" href="#java" aria-label="Permalink to &quot;Java&quot;">​</a></h4><p><strong>说明</strong></p><p>这是基于Spring AI MCP 的快速启动演示。自动配置和启动启动器。 要学习如何创建同步和async MCP 客户端手动操作，请查看Java SDK客户端文档</p><p><a href="https://java.sdk.modelcontextprotocol.io/" target="_blank" rel="noreferrer">Java SDK Client</a></p><details class="mcp-en"><summary>英文对照</summary><p>This is a quickstart demo based on Spring AI MCP auto-configuration and boot starters. To learn how to create sync and async MCP Clients manually, consult the Java SDK Client documentation</p></details><p>这个例子说明了如何构建一个交互式聊天器，将Spring AI的 模型上下文协议 ( MCP )与勇敢搜索 MCP 服务器结合。 该应用程序创建了一个对话界面，由Anthropic的Claude AI模型提供动力，可以通过Brave Search进行互联网搜索，使得自然语言与实时网络数据互动成为可能。 您可以在此找到此教程的完整代码。</p><p><a href="https://github.com/modelcontextprotocol/servers-archived/tree/main/src/brave-search" target="_blank" rel="noreferrer">Brave Search MCP Server</a> · <a href="https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/web-search/brave-chatbot" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>This example demonstrates how to build an interactive chatbot that combines Spring AI&#39;s Model Context Protocol (MCP) with the Brave Search MCP Server. The application creates a conversational interface powered by Anthropic&#39;s Claude AI model that can perform internet searches through Brave Search, enabling natural language interactions with real-time web data. You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-2" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-2" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>Java17级或以上</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Java 17 or higher</p></details><p>-马文3.6+</p><details class="mcp-en"><summary>英文对照</summary><p>- Maven 3.6+</p></details><ul><li>npx 软件包管理器</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- npx package manager</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><ul><li>勇敢的搜索 API 密钥</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Brave Search API key</p></details><h2 id="配置开发环境-2" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-2" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><ol><li>安装 npx(节点包 eXecute):首先，确保安装 npm 并运行：</li></ol><p><a href="https://docs.npmjs.com/downloading-and-installing-node-js-and-npm" target="_blank" rel="noreferrer">npm</a></p><details class="mcp-en"><summary>英文对照</summary><p>1. Install npx (Node Package eXecute): First, make sure to install npm and then run:</p></details><p><em>bash</em></p><pre><code>npm install -g npx</code></pre><ol start="2"><li>清除仓库：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Clone the repository:</p></details><p><em>bash</em></p><pre><code>git clone https://github.com/spring-projects/spring-ai-examples.git
cd model-context-protocol/web-search/brave-chatbot</code></pre><ol start="3"><li>设置您的 API 密钥：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Set up your API keys:</p></details><p><em>bash</em></p><pre><code>export ANTHROPIC_API_KEY=&#39;your-anthropic-api-key-here&#39;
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
          root-change-notification: true
          servers-configuration: classpath:/mcp-servers-config.json
        toolcallback:
          enabled: true
    anthropic:
      api-key: \${ANTHROPIC_API_KEY}</code></pre><p>这激活了 <code>spring-ai-starter-mcp-client</code> ，以根据提供的服务器配置创建一个或多个 <code>McpClient</code> s. <code>spring.ai.mcp.client.toolcallback.enabled=true</code> 属性可以使工具回调机制，自动将所有 MCP 工具登记为Spring AI工具。 默认已禁用。</p><details class="mcp-en"><summary>英文对照</summary><p>This activates the \`spring-ai-starter-mcp-client\` to create one or more \`McpClient\`s based on the provided server configuration. The \`spring.ai.mcp.client.toolcallback.enabled=true\` property enables the tool callback mechanism, that automatically registers all MCP tool as spring ai tools. It is disabled by default.</p></details><ol start="3"><li>MCP 服务器配置 ( <code>mcp-servers-config.json</code> ):</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. MCP Server Configuration (\`mcp-servers-config.json\`):</p></details><p><em>json</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;brave-search&quot;: {
      &quot;command&quot;: &quot;npx&quot;,
      &quot;args&quot;: [&quot;-y&quot;, &quot;@modelcontextprotocol/server-brave-search&quot;],
      &quot;env&quot;: {
        &quot;BRAVE_API_KEY&quot;: &quot;&lt;PUT YOUR BRAVE API KEY&gt;&quot;
      }
    }
  }
}</code></pre><h3 id="聊天执行" tabindex="-1">聊天执行 <a class="header-anchor" href="#聊天执行" aria-label="Permalink to &quot;聊天执行&quot;">​</a></h3><p>聊天器使用Spring AI的聊天集成 MCP 工具执行：</p><details class="mcp-en"><summary>英文对照</summary><p>The chatbot is implemented using Spring AI&#39;s ChatClient with MCP tool integration:</p></details><p><em>java</em></p><pre><code>var chatClient = chatClientBuilder
    .defaultSystem(&quot;You are useful assistant, expert in AI and Java.&quot;)
    .defaultToolCallbacks((Object[]) mcpToolAdapter.toolCallbacks())
    .defaultAdvisors(new MessageChatMemoryAdvisor(new InMemoryChatMemory()))
    .build();</code></pre><p>主要特点：</p><details class="mcp-en"><summary>英文对照</summary><p>Key features:</p></details><ul><li>使用Claude AI模型来理解自然语言</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses Claude AI model for natural language understanding</p></details><p>-通过 MCP 整合勇者搜索，以建立实时网络搜索能力</p><details class="mcp-en"><summary>英文对照</summary><p>- Integrates Brave Search through MCP for real-time web search capabilities</p></details><ul><li>使用InMemoryChatMemory维持对话记忆</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Maintains conversation memory using InMemoryChatMemory</p></details><p>-作为交互式命令行应用程序运行</p><details class="mcp-en"><summary>英文对照</summary><p>- Runs as an interactive command-line application</p></details><h3 id="构建和运行" tabindex="-1">构建和运行 <a class="header-anchor" href="#构建和运行" aria-label="Permalink to &quot;构建和运行&quot;">​</a></h3><p><em>bash</em></p><pre><code>./mvnw clean install
java -jar ./target/ai-mcp-brave-chatbot-0.0.1-SNAPSHOT.jar</code></pre><p>或</p><details class="mcp-en"><summary>英文对照</summary><p>or</p></details><p><em>bash</em></p><pre><code>./mvnw spring-boot:run</code></pre><p>应用程序将启动一个交互式聊天会话，以便您提问。 聊天组在需要从互联网上找到信息时会使用勇者搜索来回答您的询问。</p><details class="mcp-en"><summary>英文对照</summary><p>The application will start an interactive chat session where you can ask questions. The chatbot will use Brave Search when it needs to find information from the internet to answer your queries.</p></details><p>聊天员可以：</p><details class="mcp-en"><summary>英文对照</summary><p>The chatbot can:</p></details><ul><li>利用内在知识回答问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Answer questions using its built-in knowledge</p></details><ul><li>必要时使用勇敢的搜索进行网页搜索</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Perform web searches when needed using Brave Search</p></details><ul><li>记住谈话中以前的信息的背景</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Remember context from previous messages in the conversation</p></details><ul><li>综合多种来源的信息，以提供全面答案</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Combine information from multiple sources to provide comprehensive answers</p></details><h3 id="高级配置" tabindex="-1">高级配置 <a class="header-anchor" href="#高级配置" aria-label="Permalink to &quot;高级配置&quot;">​</a></h3><p>MCP 客户端支持额外的配置选项：</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP client supports additional configuration options:</p></details><p>-通过 <code>McpSyncClientCustomizer</code> 或 <code>McpAsyncClientCustomizer</code> 客户定制</p><details class="mcp-en"><summary>英文对照</summary><p>- Client customization through \`McpSyncClientCustomizer\` or \`McpAsyncClientCustomizer\`</p></details><ul><li>具有多种传输类型的多个客户： <code>STDIO</code> 和 <code>SSE</code> (服务员-恒星事件)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Multiple clients with multiple transport types: \`STDIO\` and \`SSE\` (Server-Sent Events)</p></details><ul><li>与Spring AI的工具执行框架相结合</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Integration with Spring AI&#39;s tool execution framework</p></details><ul><li>客户自动初始化和生命周期管理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Automatic client initialization and lifecycle management</p></details><p>对于基于WebFlux的应用程序，您可以使用WebFlux启动器代替：</p><details class="mcp-en"><summary>英文对照</summary><p>For WebFlux-based applications, you can use the WebFlux starter instead:</p></details><p><em>xml</em></p><pre><code>&lt;dependency&gt;
    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;
    &lt;artifactId&gt;spring-ai-mcp-client-webflux-spring-boot-starter&lt;/artifactId&gt;
&lt;/dependency&gt;</code></pre><p>这提供了类似的功能，但采用了基于WebFlux的SSE传输执行，推荐用于生产部署。</p><details class="mcp-en"><summary>英文对照</summary><p>This provides similar functionality but uses a WebFlux-based SSE transport implementation, recommended for production deployments.</p></details><h4 id="kotlin" tabindex="-1">Kotlin <a class="header-anchor" href="#kotlin" aria-label="Permalink to &quot;Kotlin&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/kotlin-sdk/tree/main/samples/kotlin-mcp-client" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-3" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-3" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>11号或以上的约旦第纳尔</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- JDK 11 or higher</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><h2 id="配置开发环境-3" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-3" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，我们安装 <code>java</code> 和 <code>gradle</code> 如果你还没有安装。 您可以从Oracle JDK官方网站下载 <code>java</code> . 验证您的 <code>java</code> 安装：</p><p><a href="https://www.oracle.com/java/technologies/downloads/" target="_blank" rel="noreferrer">official Oracle JDK website</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s install \`java\` and \`gradle\` if you haven&#39;t already. You can download \`java\` from official Oracle JDK website. Verify your \`java\` installation:</p></details><p><em>bash</em></p><pre><code>java --version</code></pre><p>现在，让我们创建和设置你的项目：</p><details class="mcp-en"><summary>英文对照</summary><p>Now, let&#39;s create and set up your project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create a new directory for our project
mkdir kotlin-mcp-client
cd kotlin-mcp-client

# Initialize a new kotlin project
gradle init</code></pre><p><em>powershell Windows</em></p><pre><code># Create a new directory for our project
md kotlin-mcp-client
cd kotlin-mcp-client
# Initialize a new kotlin project
gradle init</code></pre><p>运行 <code>gradle init</code> 后，选择应用程序作为项目类型， Kotlin 作为编程语言。</p><details class="mcp-en"><summary>英文对照</summary><p>After running \`gradle init\`, select Application as the project type, Kotlin as the programming language.</p></details><p>或者，您可以使用 IntelliJ EIDO 工程向导创建一个 Kotlin 应用程序。</p><p><a href="https://kotlinlang.org/docs/jvm-get-started.html" target="_blank" rel="noreferrer">IntelliJ IDEA project wizard</a></p><details class="mcp-en"><summary>英文对照</summary><p>Alternatively, you can create a Kotlin application using the IntelliJ IDEA project wizard.</p></details><p>在创建项目后，将您 <code>build.gradle.kts</code> 的内容替换为：</p><details class="mcp-en"><summary>英文对照</summary><p>After creating the project, replace the contents of your \`build.gradle.kts\` with:</p></details><p><em>kotlin build.gradle.kts</em></p><pre><code>// Check latest versions at https://github.com/modelcontextprotocol/kotlin-sdk/releases
val mcpVersion = &quot;0.9.0&quot;
val ktorVersion = &quot;3.2.3&quot;
val anthropicVersion = &quot;2.15.0&quot;
val slf4jVersion = &quot;2.0.17&quot;

plugins {
    kotlin(&quot;jvm&quot;) version &quot;2.3.20&quot;
    id(&quot;com.gradleup.shadow&quot;) version &quot;8.3.9&quot;
    application
}

application {
    mainClass.set(&quot;MainKt&quot;)
}

dependencies {
    implementation(&quot;io.modelcontextprotocol:kotlin-sdk:$mcpVersion&quot;)
    implementation(&quot;io.ktor:ktor-client-cio:$ktorVersion&quot;)
    implementation(&quot;com.anthropic:anthropic-java:$anthropicVersion&quot;)
    implementation(&quot;org.slf4j:slf4j-simple:$slf4jVersion&quot;)
}</code></pre><p>校验所有设置是否正确：</p><details class="mcp-en"><summary>英文对照</summary><p>Verify that everything is set up correctly:</p></details><p><em>bash</em></p><pre><code>./gradlew build</code></pre><h2 id="配置-api-密钥-2" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-2" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要安特罗皮克控制台的 API 键</p><p><a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">Anthropic Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Anthropic Console.</p></details><p>设置您的 API 密钥：</p><details class="mcp-en"><summary>英文对照</summary><p>Set up your API key:</p></details><p><em>bash</em></p><pre><code>export ANTHROPIC_API_KEY=&#39;your-anthropic-api-key-here&#39;</code></pre><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端-2" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-2" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="客户端基本结构-2" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构-2" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>首先，让我们创建基本的客户类：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s create the basic client class:</p></details><p><em>kotlin</em></p><pre><code>class MCPClient(apiKey: String) : AutoCloseable {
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
}</code></pre><h3 id="查询处理逻辑-2" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑-2" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在让我们加入处理查询和处理工具调用的核心功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s add the core functionality for processing queries and handling tool calls:</p></details><p><em>kotlin</em></p><pre><code>suspend fun processQuery(query: String): String {
    val messages = mutableListOf(
        MessageParam.builder()
            .role(MessageParam.Role.USER)
            .content(query)
            .build(),
    )

    val response = anthropic.messages().create(
        MessageCreateParams.builder()
            .model(&quot;claude-sonnet-4-20250514&quot;)
            .maxTokens(1024)
            .messages(messages)
            .tools(tools)
            .build(),
    )

    val finalText = mutableListOf&lt;String&gt;()
    response.content().forEach { content -&gt;
        when {
            content.isText() -&gt; finalText.add(content.text().get().text())

            content.isToolUse() -&gt; {
                val toolName = content.toolUse().get().name()
                val toolArgs =
                    content.toolUse().get()._input().convert(object : TypeReference&lt;Map&lt;String, JsonValue&gt;&gt;() {})

                val result = mcp.callTool(
                    name = toolName,
                    arguments = toolArgs ?: emptyMap(),
                )
                finalText.add(&quot;[Calling tool $toolName with args $toolArgs]&quot;)

                messages.add(
                    MessageParam.builder()
                        .role(MessageParam.Role.USER)
                        .content(
                            result.content
                                .filterIsInstance&lt;TextContent&gt;()
                                .joinToString(&quot;\\n&quot;) { it.text }
                        )
                        .build(),
                )

                val aiResponse = anthropic.messages().create(
                    MessageCreateParams.builder()
                        .model(&quot;claude-sonnet-4-20250514&quot;)
                        .maxTokens(1024)
                        .messages(messages)
                        .build(),
                )

                finalText.add(aiResponse.content().first().text().get().text())
            }
        }
    }

    return finalText.joinToString(&quot;\\n&quot;)
}</code></pre><h3 id="交互式聊天" tabindex="-1">交互式聊天 <a class="header-anchor" href="#交互式聊天" aria-label="Permalink to &quot;交互式聊天&quot;">​</a></h3><p>我们再加一个聊天圈：</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll add the chat loop:</p></details><p><em>kotlin</em></p><pre><code>suspend fun chatLoop() {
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
    Claude--&gt;&gt;Client: Decide tool execution
    Client-&gt;&gt;MCP_Server: Request tool execution
    MCP_Server-&gt;&gt;Tools: Execute chosen tools
    Tools--&gt;&gt;MCP_Server: Return results
    MCP_Server--&gt;&gt;Client: Send results
    Client-&gt;&gt;Claude: Send tool results
    Claude--&gt;&gt;Client: Provide final response
    Client--&gt;&gt;User: Display response</code></pre><p>当您提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details><ol><li>客户端从服务器获取可用的工具列表</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details><ol start="2"><li>您的查询随工具描述一起发送给 Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details><ol start="3"><li>Claude决定使用哪些工具(如果有的话)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details><ol start="4"><li>客户端通过服务器执行任何请求的工具调用</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details><ol start="5"><li>结果会寄回Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude</p></details><ol start="6"><li>Claude给出了自然语言的响应</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details><ol start="7"><li>反应会显示给你</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details><h2 id="最佳实践-2" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-2" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>利用 Kotlin 的型号系统，明确模拟错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Leverage Kotlin&#39;s type system to model errors explicitly</p></details><ul><li>可能例外时，将外部工具和API调用区块 <code>try-catch</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Wrap external tool and API calls in \`try-catch\` blocks when exceptions are possible</p></details><ul><li>提供明确和有意义的错误信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide clear and meaningful error messages</p></details><ul><li>处理网络超时和连接问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handle network timeouts and connection issues gracefully</p></details><ol start="2"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Security</p></details><ul><li>安全存储 API 密钥和秘密 <code>local.properties</code> ，环境变量，或秘密管理器</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys and secrets securely in \`local.properties\`, environment variables, or secret managers</p></details><ul><li>验证所有外部反应，以避免意外或不安全的数据使用</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate all external responses to avoid unexpected or unsafe data usage</p></details><p>-在使用工具时，要谨慎，有权限和信任界限</p><details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with permissions and trust boundaries when using tools</p></details><ol start="3"><li>环境</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Environment</p></details><p>-通过环境变量而不是硬编码设定 <code>ANTHROPIC_API_KEY</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Set \`ANTHROPIC_API_KEY\` through environment variables rather than hardcoding</p></details><ul><li>使用 <code>.env</code> 适当 <code>.gitignore</code> 规则的文件，用于本地发展</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`.env\` files with appropriate \`.gitignore\` rules for local development</p></details><h2 id="排查问题-2" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题-2" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器路径问题-2" tabindex="-1">服务器路径问题 <a class="header-anchor" href="#服务器路径问题-2" aria-label="Permalink to &quot;服务器路径问题&quot;">​</a></h3><ul><li>双检查您服务器脚本的路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details><p>-如果相对路径不起作用，则使用绝对路径</p><details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn&#39;t working</p></details><p>-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)</p><details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\\\) in the path</p></details><p>-确保安装所需的运行时间(Java的java,Node.js的npm，或uv的 Python )</p><details class="mcp-en"><summary>英文对照</summary><p>- Make sure that the required runtime is installed (java for Java, npm for Node.js, or uv for Python)</p></details><ul><li>验证服务器文件有正确的扩展名(Java的。jar，节点的。js或。py的 Python )</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.jar for Java, .js for Node.js or .py for Python)</p></details><p>正确路径使用示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details><p><em>bash</em></p><pre><code># Relative path
java -jar build/libs/client.jar ./server/build/libs/server.jar

# Absolute path
java -jar build/libs/client.jar /Users/username/projects/mcp-server/build/libs/server.jar

# Windows path (either format works)
java -jar build/libs/client.jar C:/projects/mcp-server/build/libs/server.jar
java -jar build/libs/client.jar C:\\\\projects\\\\mcp-server\\\\build\\\\libs\\\\server.jar</code></pre><h3 id="构建问题" tabindex="-1">构建问题 <a class="header-anchor" href="#构建问题" aria-label="Permalink to &quot;构建问题&quot;">​</a></h3><ul><li>使用 <code>./gradlew build</code> 或 <code>./gradlew shadowJar</code> (不是 <code>./gradlew jar</code> ) 创建带有所有依赖性的阴影 JAR</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`./gradlew build\` or \`./gradlew shadowJar\` (not \`./gradlew jar\`) to create the shadow JAR with all dependencies</p></details><p>-如果您得到 JDK 版本错误，请确保您安装的 JDK 版本匹配或超过 <code>jvmToolchain</code> 设置于 <code>build.gradle.kts</code></p><details class="mcp-en"><summary>英文对照</summary><p>- If you get JDK version errors, ensure your installed JDK version matches or exceeds the \`jvmToolchain\` setting in \`build.gradle.kts\`</p></details><h3 id="反应时间-2" tabindex="-1">反应时间 <a class="header-anchor" href="#反应时间-2" aria-label="Permalink to &quot;反应时间&quot;">​</a></h3><ul><li>第一次反应可能要30秒才能回来</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details><p>-这是正常的，而且发生的时候：</p><details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details><ul><li>服务器初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details><ul><li>Claude处理查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details><ul><li>工具正在执行中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details><p>-随后的反应通常更快</p><details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details><p>-在最初等待期间不要打断这一过程</p><details class="mcp-en"><summary>英文对照</summary><p>- Don&#39;t interrupt the process during this initial waiting period</p></details><h3 id="常见错误消息-2" tabindex="-1">常见错误消息 <a class="header-anchor" href="#常见错误消息-2" aria-label="Permalink to &quot;常见错误消息&quot;">​</a></h3><p>若见：</p><details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details><ul><li><code>Connection refused</code> :确保服务器运行，路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Connection refused\`: Ensure the server is running and the path is correct</p></details><ul><li><code>Tool execution failed</code> :验证工具所需的环境变量已设定</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool execution failed\`: Verify the tool&#39;s required environment variables are set</p></details><ul><li><code>ANTHROPIC_API_KEY is not set</code> :检查您的环境变量</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`ANTHROPIC_API_KEY is not set\`: Check your environment variables</p></details><h4 id="c" tabindex="-1">C# <a class="header-anchor" href="#c" aria-label="Permalink to &quot;C\\#&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/csharp-sdk/tree/main/samples/QuickstartClient" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-4" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-4" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><p>-.NET 8.0或更高</p><details class="mcp-en"><summary>英文对照</summary><p>- .NET 8.0 or higher</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><ul><li>视窗、Linux或macOS</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Windows, Linux, or macOS</p></details><h2 id="配置开发环境-4" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-4" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，创建一个新的。NET项目：</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a new .NET project:</p></details><p><em>bash</em></p><pre><code>dotnet new console -n QuickstartClient
cd QuickstartClient</code></pre><p>然后，在您的项目中添加所需的依赖性：</p><details class="mcp-en"><summary>英文对照</summary><p>Then, add the required dependencies to your project:</p></details><p><em>bash</em></p><pre><code>dotnet add package ModelContextProtocol --prerelease
dotnet add package Anthropic.SDK
dotnet add package Microsoft.Extensions.Hosting
dotnet add package Microsoft.Extensions.AI</code></pre><h2 id="配置-api-密钥-3" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-3" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要安特罗皮克控制台的 API 键</p><p><a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">Anthropic Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Anthropic Console.</p></details><p><em>bash</em></p><pre><code>dotnet user-secrets init
dotnet user-secrets set &quot;ANTHROPIC_API_KEY&quot; &quot;&lt;your key here&gt;&quot;</code></pre><h2 id="创建客户端-3" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-3" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="客户端基本结构-3" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构-3" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>首先，让我们在文件中设置基本的客户类 <code>Program.cs</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s setup the basic client class in the file \`Program.cs\`:</p></details><p><em>csharp</em></p><pre><code>using Anthropic.SDK;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;
using ModelContextProtocol.Client;
using ModelContextProtocol.Protocol.Transport;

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
}</code></pre><p>这创造了一个 MCP 客户端，将连接到作为命令行参数提供的服务器。 然后它列出连接服务器上可用的工具。</p><details class="mcp-en"><summary>英文对照</summary><p>This creates an MCP client that will connect to a server that is provided as a command line argument. It then lists the available tools from the connected server.</p></details><h3 id="查询处理逻辑-3" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑-3" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在让我们加入处理查询和处理工具调用的核心功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s add the core functionality for processing queries and handling tool calls:</p></details><p><em>csharp</em></p><pre><code>using var anthropicClient = new AnthropicClient(new APIAuthentication(builder.Configuration[&quot;ANTHROPIC_API_KEY&quot;]))
    .Messages
    .AsBuilder()
    .UseFunctionInvocation()
    .Build();

var options = new ChatOptions
{
    MaxOutputTokens = 1000,
    ModelId = &quot;claude-sonnet-4-20250514&quot;,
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
}</code></pre><h2 id="关键组件详解-1" tabindex="-1">关键组件详解 <a class="header-anchor" href="#关键组件详解-1" aria-label="Permalink to &quot;关键组件详解&quot;">​</a></h2><h3 id="_1-客户端初始化-1" tabindex="-1">1. 客户端初始化 <a class="header-anchor" href="#_1-客户端初始化-1" aria-label="Permalink to &quot;1. 客户端初始化&quot;">​</a></h3><p>-客户端初始化使用 <code>McpClient.CreateAsync()</code> ，它设置了传输类型和命令来运行服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>- The client is initialized using \`McpClient.CreateAsync()\`, which sets up the transport type and command to run the server.</p></details><h3 id="_2-服务器连接-1" tabindex="-1">2. 服务器连接 <a class="header-anchor" href="#_2-服务器连接-1" aria-label="Permalink to &quot;2. 服务器连接&quot;">​</a></h3><ul><li>支持 Python ,Node.js，和。NET服务器。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Supports Python, Node.js, and .NET servers.</p></details><ul><li>服务器开始使用参数中指定的命令。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server is started using the command specified in the arguments.</p></details><ul><li>用于与服务器通信的配置 stdio 。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Configures to use stdio for communication with the server.</p></details><ul><li>启动会话和可用工具。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Initializes the session and available tools.</p></details><h3 id="_3-查询处理-1" tabindex="-1">3. 查询处理 <a class="header-anchor" href="#_3-查询处理-1" aria-label="Permalink to &quot;3. 查询处理&quot;">​</a></h3><ul><li>微软的Leverages Microsoft.Extensions.AI的聊天客户端。</li></ul><p><a href="https://learn.microsoft.com/dotnet/ai/ai-extensions" target="_blank" rel="noreferrer">Microsoft.Extensions.AI</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Leverages Microsoft.Extensions.AI for the chat client.</p></details><ul><li>配置 <code>IChatClient</code> 以使用自动工具(功能)引用。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Configures the \`IChatClient\` to use automatic tool (function) invocation.</p></details><p>-客户端读取用户输入，并发送到服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>- The client reads user input and sends it to the server.</p></details><ul><li>服务器处理查询并返回回复。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server processes the query and returns a response.</p></details><ul><li>反应显示在用户身上。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The response is displayed to the user.</p></details><h2 id="运行客户端-3" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端-3" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>用任何 MCP 服务器运行客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details><p><em>bash</em></p><pre><code>dotnet run -- path/to/server.csproj # dotnet server
dotnet run -- path/to/server.py # python server
dotnet run -- path/to/server.js # node server</code></pre><p><strong>说明</strong></p><p>如果你继续从服务器快速启动的天气辅导，你的命令可能看起来是这样： <code>dotnet run -- path/to/QuickstartWeatherServer</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, your command might look something like this: \`dotnet run -- path/to/QuickstartWeatherServer\`.</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>连接到指定的服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details><ol start="2"><li>列出可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><ol start="4"><li>完成时退出会话</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Exit the session when done</p></details><p>以下是一个实例，说明如果连接到天气服务器的快速启动，它应该是什么样子：</p><details class="mcp-en"><summary>英文对照</summary><p>Here&#39;s an example of what it should look like if connected to the weather server quickstart:</p></details><p><img src="`+a+`" alt="示意图"></p><h4 id="ruby" tabindex="-1">Ruby <a class="header-anchor" href="#ruby" aria-label="Permalink to &quot;Ruby&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-ruby" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-5" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-5" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>开始之前，请确认系统满足以下条件。</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your system meets these requirements:</p></details><ul><li>麦克或视窗计算机</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Mac or Windows computer</p></details><ul><li>Ruby 3.2.0或更高安装(Anthropic SDK要求)</li></ul><p><a href="https://github.com/anthropics/anthropic-sdk-ruby" target="_blank" rel="noreferrer">Anthropic SDK</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Ruby 3.2.0 or higher installed (required by the Anthropic SDK)</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><h2 id="配置开发环境-5" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-5" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，创建一个新的Ruby项目：</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a new Ruby project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create project directory
mkdir mcp-client
cd mcp-client

# Create a Gemfile
bundle init

# Add required dependencies
bundle add anthropic base64 dotenv mcp

# Create our main file
touch client.rb</code></pre><p><em>powershell Windows</em></p><pre><code># Create project directory
mkdir mcp-client
cd mcp-client

# Create a Gemfile
bundle init

# Add required dependencies
bundle add anthropic base64 dotenv mcp

# Create our main file
new-item client.rb</code></pre><h2 id="配置-api-密钥-4" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-4" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要安特罗皮克控制台的 API 键</p><p><a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">Anthropic Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Anthropic Console.</p></details><p>创建 <code>.env</code> 文件存放密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`.env\` file to store it:</p></details><p><em>bash</em></p><pre><code>echo &quot;ANTHROPIC_API_KEY=your-api-key-goes-here&quot; &gt; .env</code></pre><p>把 <code>.env</code> 加到 <code>.gitignore</code> 中。</p><details class="mcp-en"><summary>英文对照</summary><p>Add \`.env\` to your \`.gitignore\`:</p></details><p><em>bash</em></p><pre><code>echo &quot;.env&quot; &gt;&gt; .gitignore</code></pre><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端-4" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-4" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><h3 id="客户端基本结构-4" tabindex="-1">客户端基本结构 <a class="header-anchor" href="#客户端基本结构-4" aria-label="Permalink to &quot;客户端基本结构&quot;">​</a></h3><p>首先，让我们建立我们的要求并创建基本的客户阶层：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s set up our requires and create the basic client class:</p></details><p><em>ruby</em></p><pre><code>require &quot;anthropic&quot;
require &quot;dotenv/load&quot;
require &quot;json&quot;
require &quot;mcp&quot;

class MCPClient
  ANTHROPIC_MODEL = &quot;claude-sonnet-4-20250514&quot;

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
end</code></pre><h3 id="查询处理逻辑-4" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑-4" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在让我们加入处理查询和处理工具调用的核心功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s add the core functionality for processing queries and handling tool calls:</p></details><p><em>ruby</em></p><pre><code>private

def process_query(query)
  messages = [{ role: &quot;user&quot;, content: query }]

  available_tools = @mcp_client.tools.map do |tool|
    { name: tool.name, description: tool.description, input_schema: tool.input_schema }
  end

  # Initial Claude API call.
  response = chat(messages, tools: available_tools)

  # Process response and handle tool calls.
  if response.content.any?(Anthropic::Models::ToolUseBlock)
    assistant_content = response.content.filter_map do |content_block|
      case content_block
      when Anthropic::Models::TextBlock
        { type: &quot;text&quot;, text: content_block.text }
      when Anthropic::Models::ToolUseBlock
        { type: &quot;tool_use&quot;, id: content_block.id, name: content_block.name, input: content_block.input }
      end
    end
    messages &lt;&lt; { role: &quot;assistant&quot;, content: assistant_content }
  end

  response.content.each_with_object([]) do |content, response_parts|
    case content
    when Anthropic::Models::TextBlock
      response_parts &lt;&lt; content.text
    when Anthropic::Models::ToolUseBlock
      # Execute tool call via MCP.
      result = @mcp_client.call_tool(name: content.name, arguments: content.input)
      response_parts &lt;&lt; &quot;[Calling tool #{content.name} with args #{content.input.to_json}]&quot;

      tool_result_content = result.dig(&quot;result&quot;, &quot;content&quot;)
      result_text = if tool_result_content.is_a?(Array)
        tool_result_content.filter_map { |content_item| content_item[&quot;text&quot;] }.join(&quot;\\n&quot;)
      else
        tool_result_content.to_s
      end

      messages &lt;&lt; {
        role: &quot;user&quot;,
        content: [{
          type: &quot;tool_result&quot;,
          tool_use_id: content.id,
          content: result_text
        }]
      }

      # Get next response from Claude.
      response = chat(messages)

      response.content.each do |content_block|
        response_parts &lt;&lt; content_block.text if content_block.is_a?(Anthropic::Models::TextBlock)
      end
    end
  end.join(&quot;\\n&quot;)
end

def chat(messages, tools: nil)
  params = { model: ANTHROPIC_MODEL, max_tokens: 1000, messages: messages }
  params[:tools] = tools if tools

  anthropic_client.messages.create(**params)
end

def anthropic_client
  @anthropic_client ||= Anthropic::Client.new(api_key: ENV[&quot;ANTHROPIC_API_KEY&quot;])
end</code></pre><h3 id="交互式聊天界面-2" tabindex="-1">交互式聊天界面 <a class="header-anchor" href="#交互式聊天界面-2" aria-label="Permalink to &quot;交互式聊天界面&quot;">​</a></h3><p>现在我们要添加聊天循环和清理功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Now we&#39;ll add the chat loop and cleanup functionality:</p></details><p><em>ruby</em></p><pre><code>def chat_loop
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
end</code></pre><p>您可以在这里找到完整的文件 <code>client.rb</code> 。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-ruby/client.rb" target="_blank" rel="noreferrer">here</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete \`client.rb\` file here.</p></details><h2 id="关键组件详解-2" tabindex="-1">关键组件详解 <a class="header-anchor" href="#关键组件详解-2" aria-label="Permalink to &quot;关键组件详解&quot;">​</a></h2><h3 id="_1-客户端初始化-2" tabindex="-1">1. 客户端初始化 <a class="header-anchor" href="#_1-客户端初始化-2" aria-label="Permalink to &quot;1. 客户端初始化&quot;">​</a></h3><ul><li><code>MCPClient</code> 类初始化，零参考懒惰设置</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`MCPClient\` class initializes with nil references for lazy setup</p></details><ul><li>使用Anthropic客户端通过 <code>anthropic_client</code> 方法懒化初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The Anthropic client is lazily initialized via the \`anthropic_client\` method</p></details><ul><li><code>dotenv</code> 从 <code>.env</code> 装入环境变量</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`dotenv\` to load environment variables from \`.env\`</p></details><h3 id="_2-服务器连接-2" tabindex="-1">2. 服务器连接 <a class="header-anchor" href="#_2-服务器连接-2" aria-label="Permalink to &quot;2. 服务器连接&quot;">​</a></h3><ul><li>支持Ruby, Python ，和Node.js服务器</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Supports Ruby, Python, and Node.js servers</p></details><ul><li>用于确定服务器脚本类型 <code>File.extname</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`File.extname\` to determine the server script type</p></details><ul><li>stdio 传输的 <code>MCP::Client::Stdio</code> 用途</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`MCP::Client::Stdio\` for stdio transport</p></details><ul><li>初始化 MCP 客户端并列出可用的工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Initializes the MCP client and lists available tools</p></details><h3 id="_3-查询处理-2" tabindex="-1">3. 查询处理 <a class="header-anchor" href="#_3-查询处理-2" aria-label="Permalink to &quot;3. 查询处理&quot;">​</a></h3><ul><li>地图 MCP 工具到Anthropic工具格式 ( <code>name</code> , <code>description</code> , <code>input_schema</code> )</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Maps MCP tools to Anthropic tool format (\`name\`, \`description\`, \`input_schema\`)</p></details><ul><li>用于 <code>Anthropic::Models::TextBlock</code> 和 <code>Anthropic::Models::ToolUseBlock</code> 匹配图案</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`Anthropic::Models::TextBlock\` and \`Anthropic::Models::ToolUseBlock\` for pattern matching</p></details><p>-在使用工具调用前，建立助手内容</p><details class="mcp-en"><summary>英文对照</summary><p>- Builds assistant content once before iterating tool calls</p></details><p>-通过执行工具调用 <code>@mcp_client.call_tool</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Executes tool calls via \`@mcp_client.call_tool\`</p></details><ul><li>使用 <code>chat</code> 帮助方法来包装 Anthropic API 调用</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Uses \`chat\` helper method to wrap Anthropic API calls</p></details><ul><li>提取工具结果内容与 <code>result.dig(&quot;result&quot;, &quot;content&quot;)</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Extracts tool result content with \`result.dig(&quot;result&quot;, &quot;content&quot;)\`</p></details><ul><li>将工具结果交给Claude，以便作出最后答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Passes tool results back to Claude for a final response</p></details><h3 id="_4-交互式接口-1" tabindex="-1">4. 交互式接口 <a class="header-anchor" href="#_4-交互式接口-1" aria-label="Permalink to &quot;4. 交互式接口&quot;">​</a></h3><ul><li>提供简单的命令行接口</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provides a simple command-line interface</p></details><ul><li>处理用户输入和显示回复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handles user input and displays responses</p></details><ul><li>跳过空查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Skips empty queries</p></details><ul><li>包括基本错误处理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Includes basic error handling</p></details><h3 id="_5-资源管理-1" tabindex="-1">5. 资源管理 <a class="header-anchor" href="#_5-资源管理-1" aria-label="Permalink to &quot;5. 资源管理&quot;">​</a></h3><p>-通过 <code>begin</code> . <code>ensure</code> 对传输进行适当清理</p><details class="mcp-en"><summary>英文对照</summary><p>- Proper cleanup of the transport via \`begin\`...\`ensure\`</p></details><ul><li>顶级 <code>rescue</code> 处理错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Top-level \`rescue\` for error handling</p></details><ul><li>服务器连接后 API 密钥验证</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- API key validation after server connection</p></details><h2 id="运行客户端-4" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端-4" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>用任何 MCP 服务器运行客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>To run your client with any MCP server:</p></details><p><em>bash</em></p><pre><code>bundle exec ruby client.rb path/to/server.rb # ruby server
bundle exec ruby client.rb path/to/server.py # python server
bundle exec ruby client.rb path/to/build/index.js # node server</code></pre><p><strong>说明</strong></p><p>如果你继续从服务器快速启动的天气辅导，您的命令可能看起来是这样的： <code>bundle exec ruby client.rb /path/to/weather-server-ruby/weather.rb</code></p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-ruby" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, your command might look something like this: \`bundle exec ruby client.rb /path/to/weather-server-ruby/weather.rb\`</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>连接到指定的服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Connect to the specified server</p></details><ol start="2"><li>列出可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List available tools</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><h2 id="工作原理-4" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理-4" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>当您提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details><ol><li>客户端从服务器获取可用的工具列表</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client gets the list of available tools from the server</p></details><ol start="2"><li>您的查询随工具描述一起发送给 Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Your query is sent to Claude along with tool descriptions</p></details><ol start="3"><li>Claude决定使用哪些工具(如果有的话)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Claude decides which tools (if any) to use</p></details><ol start="4"><li>客户端通过服务器执行任何请求的工具调用</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The client executes any requested tool calls through the server</p></details><ol start="5"><li>结果会寄回Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Results are sent back to Claude</p></details><ol start="6"><li>Claude给出了自然语言的响应</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Claude provides a natural language response</p></details><ol start="7"><li>反应会显示给你</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. The response is displayed to you</p></details><h2 id="最佳实践-3" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-3" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>包装工具调用 <code>begin</code> ... <code>rescue</code> 块</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Wrap tool calls in \`begin\`...\`rescue\` blocks</p></details><ul><li>提供有意义的错误信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide meaningful error messages</p></details><ul><li>处理连接问题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Gracefully handle connection issues</p></details><ol start="2"><li>资源管理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Resource Management</p></details><ul><li>完成后总是关闭传输</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Always close the transport when done</p></details><ul><li>使用 <code>begin</code> ... <code>ensure</code> 进行适当的清理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`begin\`...\`ensure\` for proper cleanup</p></details><ul><li>处理服务器断开</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handle server disconnections</p></details><ol start="3"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Security</p></details><ul><li>安全存储 API 密钥 <code>.env</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in \`.env\`</p></details><ul><li>验证服务器的响应</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate server responses</p></details><ul><li>工具权限要小心</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Be cautious with tool permissions</p></details><ol start="4"><li>工具名称</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Tool Names</p></details><ul><li>工具名称可按此处指定的格式验证</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/tools.html">工具（Tools）</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Tool names can be validated according to the format specified here</p></details><p>-如果工具名称符合指定格式，则不应失败 MCP 客户端的验证</p><details class="mcp-en"><summary>英文对照</summary><p>- If a tool name conforms to the specified format, it should not fail validation by an MCP client</p></details><h2 id="排查问题-3" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题-3" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器路径问题-3" tabindex="-1">服务器路径问题 <a class="header-anchor" href="#服务器路径问题-3" aria-label="Permalink to &quot;服务器路径问题&quot;">​</a></h3><ul><li>双检查您服务器脚本的路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Double-check the path to your server script is correct</p></details><p>-如果相对路径不起作用，则使用绝对路径</p><details class="mcp-en"><summary>英文对照</summary><p>- Use the absolute path if the relative path isn&#39;t working</p></details><p>-对于Windows用户，确保路径中使用前斜鞭(/)或逃逸后斜鞭(\\\\)</p><details class="mcp-en"><summary>英文对照</summary><p>- For Windows users, make sure to use forward slashes (/) or escaped backslashes (\\\\) in the path</p></details><ul><li>验证服务器文件有正确的扩展名(.py for Python ,.js for Node.js，或。rb for Ruby)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Verify the server file has the correct extension (.py for Python, .js for Node.js, or .rb for Ruby)</p></details><p>正确路径使用示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Example of correct path usage:</p></details><p><em>bash</em></p><pre><code># Relative path
bundle exec ruby client.rb ./server/weather.rb

# Absolute path
bundle exec ruby client.rb /Users/username/projects/mcp-server/weather.rb

# Windows path (either format works)
bundle exec ruby client.rb C:/projects/mcp-server/weather.rb
bundle exec ruby client.rb C:\\\\projects\\\\mcp-server\\\\weather.rb</code></pre><h3 id="反应时间-3" tabindex="-1">反应时间 <a class="header-anchor" href="#反应时间-3" aria-label="Permalink to &quot;反应时间&quot;">​</a></h3><ul><li>第一次反应可能要30秒才能回来</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The first response might take up to 30 seconds to return</p></details><p>-这是正常的，而且发生的时候：</p><details class="mcp-en"><summary>英文对照</summary><p>- This is normal and happens while:</p></details><ul><li>服务器初始化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The server initializes</p></details><ul><li>Claude处理查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Claude processes the query</p></details><ul><li>工具正在执行中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tools are being executed</p></details><p>-随后的反应通常更快</p><details class="mcp-en"><summary>英文对照</summary><p>- Subsequent responses are typically faster</p></details><p>-在最初等待期间不要打断这一过程</p><details class="mcp-en"><summary>英文对照</summary><p>- Don&#39;t interrupt the process during this initial waiting period</p></details><h3 id="常见错误消息-3" tabindex="-1">常见错误消息 <a class="header-anchor" href="#常见错误消息-3" aria-label="Permalink to &quot;常见错误消息&quot;">​</a></h3><p>若见：</p><details class="mcp-en"><summary>英文对照</summary><p>If you see:</p></details><ul><li><code>Errno::ENOENT</code> :检查您的服务器路径，并确保命令( <code>ruby</code> , <code>python3</code> , <code>node</code> )是可用的</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Errno::ENOENT\`: Check your server path and ensure the command (\`ruby\`, \`python3\`, \`node\`) is available</p></details><ul><li><code>Connection refused</code> :确保服务器运行，路径正确</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Connection refused\`: Ensure the server is running and the path is correct</p></details><ul><li><code>Tool execution failed</code> :验证工具所需的环境变量已设定</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool execution failed\`: Verify the tool&#39;s required environment variables are set</p></details><ul><li><code>Anthropic::Errors::AuthenticationError</code> :检查您的 <code>.env</code> 文件是否有效 <code>ANTHROPIC_API_KEY</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Anthropic::Errors::AuthenticationError\`: Check your \`.env\` file has a valid \`ANTHROPIC_API_KEY\`</p></details><h4 id="rust" tabindex="-1">Rust <a class="header-anchor" href="#rust" aria-label="Permalink to &quot;Rust&quot;">​</a></h4><p>本教程的完整代码见下方链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/mcp-client-rust" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can find the complete code for this tutorial here.</p></details><h2 id="系统要求-6" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-6" aria-label="Permalink to &quot;系统要求&quot;">​</a></h2><p>在开始前，请确保您的 Linux 系统符合这些要求：</p><details class="mcp-en"><summary>英文对照</summary><p>Before starting, ensure your Linux system meets these requirements:</p></details><ul><li>最新稳定版的《锈和货物》</li></ul><p><a href="https://www.rust-lang.org/tools/install" target="_blank" rel="noreferrer">Rust and Cargo</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Latest stable version of Rust and Cargo</p></details><ul><li>API 自动键(克洛德)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Anthropic API key (Claude)</p></details><ul><li>A Python ，节点js，或可执行的 MCP 服务器连接到</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- A Python, Node.js, or executable MCP server to connect to</p></details><h2 id="配置开发环境-6" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-6" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h2><p>首先，创建一个新的 Rust项目：</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a new Rust project:</p></details><p><em>bash</em></p><pre><code>cargo new mcp-client-rust
cd mcp-client-rust</code></pre><p>将 <code>Cargo.toml</code> 的内容改为：</p><details class="mcp-en"><summary>英文对照</summary><p>Replace the contents of \`Cargo.toml\` with the following:</p></details><p><em>toml Cargo.toml</em></p><pre><code>[package]
name = &quot;mcp-client-rust&quot;
version = &quot;0.1.0&quot;
edition = &quot;2024&quot;

[dependencies]
anyhow = &quot;1.0.100&quot;
genai = &quot;0.4.2&quot;
rmcp = { version = &quot;0.8.0&quot;, features = [&quot;server&quot;, &quot;client&quot;, &quot;transport-io&quot;, &quot;transport-child-process&quot;] }
tokio = { version = &quot;1.47.1&quot;, features = [&quot;full&quot;] }
tracing = &quot;0.1.41&quot;
tracing-subscriber = { version = &quot;0.3&quot;, features = [&quot;env-filter&quot;] }
serde_json = &quot;1.0.128&quot;
dotenvy = &quot;0.15.7&quot;
reqwest = &quot;0.12.23&quot;</code></pre><p><code>rmcp</code> 箱型提供Rust MCP SDK和孩子-过程传输。 这个例子使用 <code>genai</code> 条框向Claude发送请求，并在模型请求中代表工具。</p><p><a href="https://github.com/modelcontextprotocol/rust-sdk" target="_blank" rel="noreferrer">rmcp</a> · <a href="https://github.com/jeremychone/rust-genai" target="_blank" rel="noreferrer">genai</a></p><details class="mcp-en"><summary>英文对照</summary><p>The \`rmcp\` crate provides the Rust MCP SDK and child-process transport. This example uses the \`genai\` crate to send requests to Claude and represent tools in the model request.</p></details><h2 id="配置-api-密钥-5" tabindex="-1">配置 API 密钥 <a class="header-anchor" href="#配置-api-密钥-5" aria-label="Permalink to &quot;配置 API 密钥&quot;">​</a></h2><p>你需要安特罗皮克控制台的 API 键</p><p><a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">Anthropic Console</a></p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll need an Anthropic API key from the Anthropic Console.</p></details><p>创建 <code>.env</code> 文件存放密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`.env\` file to store it:</p></details><p><em>bash</em></p><pre><code>echo &quot;ANTHROPIC_API_KEY=your-api-key-goes-here&quot; &gt; .env</code></pre><p>把 <code>.env</code> 加到 <code>.gitignore</code> 中。</p><details class="mcp-en"><summary>英文对照</summary><p>Add \`.env\` to your \`.gitignore\`:</p></details><p><em>bash</em></p><pre><code>echo &quot;.env&quot; &gt;&gt; .gitignore</code></pre><p><strong>警告</strong></p><p>注意保管 <code>ANTHROPIC_API_KEY</code>，不要把它提交到版本控制系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you keep your \`ANTHROPIC_API_KEY\` secure!</p></details><h2 id="创建客户端-5" tabindex="-1">创建客户端 <a class="header-anchor" href="#创建客户端-5" aria-label="Permalink to &quot;创建客户端&quot;">​</a></h2><p>打开 <code>src/main.rs</code> ，并替换其内容，通过以下各节进行工作。</p><details class="mcp-en"><summary>英文对照</summary><p>Open \`src/main.rs\` and replace its contents as you work through the following sections.</p></details><h3 id="进口和客户结构" tabindex="-1">进口和客户结构 <a class="header-anchor" href="#进口和客户结构" aria-label="Permalink to &quot;进口和客户结构&quot;">​</a></h3><p>首先，加入进口、模型常数和基本客户结构：</p><details class="mcp-en"><summary>英文对照</summary><p>First, add the imports, model constant, and basic client structure:</p></details><p><em>rust</em></p><pre><code>use anyhow::{Context, Result, bail};
use genai::Client;
use genai::chat::{
    ChatMessage, ChatRequest, ChatResponse, ContentPart, Tool as GenaiTool, ToolResponse,
};
use rmcp::model::{CallToolRequestParam, Tool as McpTool};
use rmcp::service::{RoleClient, RunningService, ServiceExt};
use rmcp::transport::TokioChildProcess;
use serde_json::Value;
use tokio::io::{self, AsyncBufReadExt, BufReader};
use tokio::process::Command;

const MODEL_ANTHROPIC: &amp;str = &quot;claude-sonnet-4-20250514&quot;;

struct MCPClient {
    anthropic: Client,
    session: Option&lt;RunningService&lt;RoleClient, ()&gt;&gt;,
    tools: Vec&lt;GenaiTool&gt;,
}</code></pre><p>客户端保留了模型API客户端，活动 MCP 会话，以及连接服务器所广告的工具。</p><details class="mcp-en"><summary>英文对照</summary><p>The client keeps the model API client, the active MCP session, and the tools advertised by the connected server.</p></details><h3 id="客户端初始化" tabindex="-1">客户端初始化 <a class="header-anchor" href="#客户端初始化" aria-label="Permalink to &quot;客户端初始化&quot;">​</a></h3><p>下一步，初始化模型客户端，并开始时不设 MCP 会话或工具：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, initialize the model client and start without an MCP session or tools:</p></details><p><em>rust</em></p><pre><code>impl MCPClient {
    fn new() -&gt; Result&lt;Self&gt; {
        Ok(MCPClient {
            anthropic: Client::default(),
            session: None,
            tools: Vec::new(),
        })
    }

    // Additional methods will go here.
}</code></pre><p><code>genai::Client::default()</code> 当发送请求时，读取 <code>ANTHROPIC_API_KEY</code> 环境变量。</p><details class="mcp-en"><summary>英文对照</summary><p>\`genai::Client::default()\` reads the \`ANTHROPIC_API_KEY\` environment variable when it sends a request.</p></details><h3 id="管理服务器连接-4" tabindex="-1">管理服务器连接 <a class="header-anchor" href="#管理服务器连接-4" aria-label="Permalink to &quot;管理服务器连接&quot;">​</a></h3><p>在 <code>impl MCPClient</code> 块内添加此方法：</p><details class="mcp-en"><summary>英文对照</summary><p>Add this method inside the \`impl MCPClient\` block:</p></details><p><em>rust</em></p><pre><code>async fn connect_to_server(&amp;mut self, server_args: &amp;[String]) -&gt; Result&lt;()&gt; {
    if self.session.is_some() {
        bail!(&quot;Client is already connected to a server&quot;);
    }

    let mut command = Command::new(&amp;server_args[0]);
    command.args(&amp;server_args[1..]);

    let process = TokioChildProcess::new(command)
        .with_context(|| format!(&quot;Failed to spawn server process for {:?}&quot;, server_args))?;

    let session = ().serve(process).await?;

    let rmcp_tools = session
        .list_all_tools()
        .await
        .context(&quot;Unable to list tools from server&quot;)?;

    let tool_names: Vec&lt;String&gt; = rmcp_tools
        .iter()
        .map(|tool| tool.name.to_string())
        .collect();

    println!(&quot;Connected to server with tools: {tool_names:?}&quot;);

    self.tools = convert_tools(&amp;rmcp_tools);
    self.session = Some(session);
    Ok(())
}</code></pre><p>这种方法：</p><details class="mcp-en"><summary>英文对照</summary><p>This method:</p></details><ol><li>使用命令行上提供的指令和参数启动服务器为子进程</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Starts the server as a child process using the command and arguments supplied on the command line</p></details><ol start="2"><li>stdio 设立 MCP 个会话</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Establishes an MCP session over stdio</p></details><ol start="3"><li>列出服务器所广告的所有工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Lists all tools advertised by the server</p></details><ol start="4"><li>将这些工具转换为模型请求中使用的格式</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Converts those tools into the format used in model requests</p></details><h3 id="转换-mcp-工具" tabindex="-1">转换 MCP 工具 <a class="header-anchor" href="#转换-mcp-工具" aria-label="Permalink to &quot;转换 MCP 工具&quot;">​</a></h3><p>在 <code>impl MCPClient</code> 块外添加此函数：</p><details class="mcp-en"><summary>英文对照</summary><p>Add this function outside the \`impl MCPClient\` block:</p></details><p><em>rust</em></p><pre><code>fn convert_tools(tools: &amp;[McpTool]) -&gt; Vec&lt;GenaiTool&gt; {
    tools
        .iter()
        .map(|tool| GenaiTool {
            name: tool.name.to_string(),
            description: tool.description.as_deref().map(str::to_string),
            schema: Some(Value::Object(tool.input_schema.as_ref().clone())),
            config: None,
        })
        .collect()
}</code></pre><p>MCP 和模型API描述具有类似信息但有不同Rust类型的工具。 <code>convert_tools</code> 将每个 MCP 工具的名称，描述，和输入的chema都映射到一个 <code>genai</code> 工具定义中。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP and model APIs describe tools with similar information but different Rust types. \`convert_tools\` maps each MCP tool&#39;s name, description, and input schema into a \`genai\` tool definition.</p></details><h3 id="发送模式请求" tabindex="-1">发送模式请求 <a class="header-anchor" href="#发送模式请求" aria-label="Permalink to &quot;发送模式请求&quot;">​</a></h3><p>在内部添加此助动器方法 <code>impl MCPClient</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Add this helper method inside \`impl MCPClient\`:</p></details><p><em>rust</em></p><pre><code>async fn request_model(&amp;self, chat_req: &amp;ChatRequest) -&gt; Result&lt;ChatResponse&gt; {
    let response = self
        .anthropic
        .exec_chat(MODEL_ANTHROPIC, chat_req.clone(), None)
        .await
        .context(&quot;Anthropic chat request failed&quot;)?;

    Ok(response)
}</code></pre><p>这将模型请求处理保存在一个地方，如果API请求失败，则会添加有用的上下文。</p><details class="mcp-en"><summary>英文对照</summary><p>This keeps model request handling in one place and adds useful context if the API request fails.</p></details><h3 id="查询处理逻辑-5" tabindex="-1">查询处理逻辑 <a class="header-anchor" href="#查询处理逻辑-5" aria-label="Permalink to &quot;查询处理逻辑&quot;">​</a></h3><p>现在在内部添加核心查询处理方法 <code>impl MCPClient</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Now add the core query-processing method inside \`impl MCPClient\`:</p></details><p><em>rust</em></p><pre><code>async fn process_query(&amp;mut self, query: &amp;str) -&gt; Result&lt;String&gt; {
    let session = self
        .session
        .as_ref()
        .context(&quot;Client is not connected to any server&quot;)?;

    let mut messages = vec![ChatMessage::user(query)];
    let mut final_text = Vec::new();

    // Initial Claude API call with tools
    let mut chat_req = ChatRequest::new(messages.clone()).with_tools(self.tools.clone());
    let mut chat_rsp = self.request_model(&amp;chat_req).await?;

    // Process response content - collect text and handle tool calls
    for text in chat_rsp.texts() {
        final_text.push(text.to_string());
    }

    let tool_calls = chat_rsp.tool_calls();
    if !tool_calls.is_empty() {
        // Append assistant&#39;s response to message history
        messages.push(ChatMessage::assistant(chat_rsp.content.clone()));

        // Execute each tool call and collect responses
        let mut tool_results = Vec::new();
        for tool_call in tool_calls {
            // Add information about the tool call to final text
            let tool_args_str = serde_json::to_string(&amp;tool_call.fn_arguments)
                .unwrap_or_else(|_| &quot;{}&quot;.to_string());

            final_text.push(format!(
                &quot;[Calling tool {} with args {}]&quot;,
                tool_call.fn_name, tool_args_str
            ));

            // Query the MCP server
            let tool_result = session
                .call_tool(CallToolRequestParam {
                    name: tool_call.fn_name.clone().into(),
                    arguments: tool_call.fn_arguments.as_object().cloned(),
                })
                .await
                .with_context(|| format!(&quot;Tool call {} failed&quot;, tool_call.fn_name))?;

            let payload = serde_json::to_string(&amp;tool_result)
                .context(&quot;Failed to serialize tool result&quot;)?;

            tool_results.push(ContentPart::ToolResponse(ToolResponse::new(
                tool_call.call_id.clone(),
                payload,
            )));
        }

        // Append tool responses to message history
        messages.push(ChatMessage::user(tool_results));

        // Build the next request and query model
        chat_req = ChatRequest::new(messages.clone());
        chat_rsp = self.request_model(&amp;chat_req).await?;

        // Collect text from response
        for text in chat_rsp.texts() {
            final_text.push(text.to_string());
        }
    }

    Ok(final_text.join(&quot;\\n&quot;))
}</code></pre><p>该方法首先将用户的查询和可用的工具发送给Claude. 当Claude请求工具时，客户端通过 MCP 会话执行每个请求，将结果送回Claude，并收集最终文本响应。</p><details class="mcp-en"><summary>英文对照</summary><p>The method first sends the user&#39;s query and available tools to Claude. When Claude requests tools, the client executes each request through the MCP session, sends the results back to Claude, and collects the final text response.</p></details><h3 id="交互式聊天界面-3" tabindex="-1">交互式聊天界面 <a class="header-anchor" href="#交互式聊天界面-3" aria-label="Permalink to &quot;交互式聊天界面&quot;">​</a></h3><p>将交互终端环路添加到内部 <code>impl MCPClient</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Add the interactive terminal loop inside \`impl MCPClient\`:</p></details><p><em>rust</em></p><pre><code>async fn chat_loop(&amp;mut self) -&gt; Result&lt;()&gt; {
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
            Err(err) =&gt; println!(&quot;\\nError: {}&quot;, err),
        }
    }

    Ok(())
}</code></pre><p>环接受查询，直到用户类型 <code>quit</code> 或关闭标准输入。 查询错误不终止客户端而打印。</p><details class="mcp-en"><summary>英文对照</summary><p>The loop accepts queries until the user types \`quit\` or closes standard input. Query errors are printed without terminating the client.</p></details><h3 id="清理" tabindex="-1">清理 <a class="header-anchor" href="#清理" aria-label="Permalink to &quot;清理&quot;">​</a></h3><p>将此方法添加到内部 <code>impl MCPClient</code> 以停止 MCP 会话和子进程：</p><details class="mcp-en"><summary>英文对照</summary><p>Add this method inside \`impl MCPClient\` to stop the MCP session and child process:</p></details><p><em>rust</em></p><pre><code>async fn cleanup(&amp;mut self) -&gt; Result&lt;()&gt; {
    if let Some(session) = self.session.take() {
        let _ = session.cancel().await;
    }
    Ok(())
}</code></pre><h3 id="主要入口-3" tabindex="-1">主要入口 <a class="header-anchor" href="#主要入口-3" aria-label="Permalink to &quot;主要入口&quot;">​</a></h3><p>最后，在 <code>impl MCPClient</code> 块外添加一个同步入口：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, add the asynchronous entry point outside the \`impl MCPClient\` block:</p></details><p><em>rust</em></p><pre><code>#[tokio::main]
async fn main() -&gt; Result&lt;()&gt; {
    dotenvy::dotenv().context(&quot;Failed to load env file&quot;)?;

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
        client.chat_loop().await
    }
    .await;

    let cleanup_result = client.cleanup().await;

    result?;
    cleanup_result?;

    Ok(())
}</code></pre><p>入口加载 <code>.env</code> ，将所有剩余的命令行参数作为服务器命令处理，连接客户端，启动聊天循环，并确保退出前的清理运行。</p><details class="mcp-en"><summary>英文对照</summary><p>The entry point loads \`.env\`, treats all remaining command-line arguments as the server command, connects the client, starts the chat loop, and ensures cleanup runs before exiting.</p></details><h3 id="校验完整文件" tabindex="-1">校验完整文件 <a class="header-anchor" href="#校验完整文件" aria-label="Permalink to &quot;校验完整文件&quot;">​</a></h3><p>在运行客户端之前，确认 <code>src/main.rs</code> 中的项目被置于正确的范围：</p><details class="mcp-en"><summary>英文对照</summary><p>Before running the client, confirm the items in \`src/main.rs\` are placed at the correct scope:</p></details><ul><li><code>new</code> , <code>connect_to_server</code> , <code>process_query</code> , <code>request_model</code> , <code>chat_loop</code> , <code>cleanup</code> 是单 <code>impl MCPClient</code> 块内的方法。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`new\`, \`connect_to_server\`, \`process_query\`, \`request_model\`, \`chat_loop\`, and \`cleanup\` are methods inside the single \`impl MCPClient\` block.</p></details><ul><li><code>main</code> 和 <code>convert_tools</code> 是 <code>impl MCPClient</code> 块外的函数。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`main\` and \`convert_tools\` are functions outside the \`impl MCPClient\` block.</p></details><p>Rust并不要求这些项目以特定的顺序出现，但方法和自由函数必须置于正确的范围。 将您的文件与完整的 <code>src/main.rs</code> 示例进行比较，然后检查它是否编译：</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/blob/main/mcp-client-rust/src/main.rs" target="_blank" rel="noreferrer">complete src/main.rs example</a></p><details class="mcp-en"><summary>英文对照</summary><p>Rust does not require these items to appear in a particular order, but methods and free functions must be placed in the correct scope. Compare your file with the complete \`src/main.rs\` example, then check that it compiles:</p></details><p><em>bash</em></p><pre><code>cargo fmt --check
cargo check</code></pre><h2 id="运行客户端-5" tabindex="-1">运行客户端 <a class="header-anchor" href="#运行客户端-5" aria-label="Permalink to &quot;运行客户端&quot;">​</a></h2><p>使用 <code>cargo run --</code> 之后是您通常启动 MCP 服务器时使用的命令：</p><details class="mcp-en"><summary>英文对照</summary><p>Use \`cargo run --\` followed by the command you would normally use to start the MCP server:</p></details><p><em>bash</em></p><pre><code># Python server
cargo run -- python path/to/server.py

# Node.js server
cargo run -- node path/to/build/index.js

# Executable server
cargo run -- path/to/server-binary</code></pre><p>运行赤 <code>cargo run</code> ，没有服务器命令打印使用消息和退出。</p><details class="mcp-en"><summary>英文对照</summary><p>Running bare \`cargo run\` without a server command prints the usage message and exits.</p></details><p><strong>说明</strong></p><p>如果您继续从服务器快速启动的天气教程，请先构建服务器，然后运行一个类似于： <code>cargo run -- ../weather-server-rust/target/debug/weather</code> 的命令</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-rust" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re continuing the weather tutorial from the server quickstart, build the server first and then run a command similar to: \`cargo run -- ../weather-server-rust/target/debug/weather\`</p></details><p>客户将：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will:</p></details><ol><li>启动并连接到指定的 MCP 服务器</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Start and connect to the specified MCP server</p></details><ol start="2"><li>列出该服务器可用的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. List the tools available from that server</p></details><ol start="3"><li>启动交互式聊天会话，您可以在此进行：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Start an interactive chat session where you can:</p></details><ul><li>输入查询</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enter queries</p></details><p>-见工具处决</p><details class="mcp-en"><summary>英文对照</summary><p>- See tool executions</p></details><ul><li>得到Claude的答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Get responses from Claude</p></details><h2 id="工作原理-5" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理-5" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>当您提交查询时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you submit a query:</p></details><ol><li>客户端将您的查询和服务器可用的工具发送给Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client sends your query and the server&#39;s available tools to Claude</p></details><ol start="2"><li>Claude决定使用哪些工具，如果有的话。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Claude decides which tools, if any, to use</p></details><ol start="3"><li>客户端通过 MCP 会话执行请求的工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. The client executes requested tools through the MCP session</p></details><ol start="4"><li>工具结果被送回Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Tool results are sent back to Claude</p></details><ol start="5"><li>Claude给出了自然语言的响应</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Claude provides a natural language response</p></details><ol start="6"><li>响应显示在终端</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. The response is displayed in the terminal</p></details><h2 id="最佳实践-4" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-4" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><ol><li>处理错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Error Handling</p></details><ul><li>添加上下文到进程、 MCP 、模型 API和序列化边界上</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Add context to errors at process, MCP, model API, and serialization boundaries</p></details><ul><li>报告单个查询错误，而不结束交互式会话</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Report individual query errors without terminating the interactive session</p></details><p>-在运行服务器命令前验证其内容</p><details class="mcp-en"><summary>英文对照</summary><p>- Validate server commands before running them</p></details><ol start="2"><li>资源管理</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Resource Management</p></details><p>-在清理过程中总是取消 MCP 会话</p><details class="mcp-en"><summary>英文对照</summary><p>- Always cancel the MCP session during cleanup</p></details><ul><li>即使在连接或聊天-浏览操作失败时，确保清理运行</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Ensure cleanup runs even when connection or chat-loop operations fail</p></details><p>-在会话活动时避免启动第二个服务器</p><details class="mcp-en"><summary>英文对照</summary><p>- Avoid starting a second server while a session is active</p></details><ol start="3"><li>安全</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Security</p></details><ul><li>安全存储 API 密钥 <code>.env</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store API keys securely in \`.env\`</p></details><p>-在允许模型驱动的调用之前审查服务器暴露的工具</p><details class="mcp-en"><summary>英文对照</summary><p>- Review the tools exposed by a server before allowing model-driven calls</p></details><p>-只连接服务器和您信任的可执行命令</p><details class="mcp-en"><summary>英文对照</summary><p>- Connect only to servers and executable commands you trust</p></details><h2 id="排查问题-4" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题-4" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h3 id="服务器命令问题" tabindex="-1">服务器命令问题 <a class="header-anchor" href="#服务器命令问题" aria-label="Permalink to &quot;服务器命令问题&quot;">​</a></h3><p><code>cargo run --</code> 之后的论证必须形成完整的命令。 解释的服务器脚本需要运行时间：</p><details class="mcp-en"><summary>英文对照</summary><p>The arguments after \`cargo run --\` must form a complete command. Interpreted server scripts need their runtime:</p></details><p><em>bash</em></p><pre><code># Correct
cargo run -- python ./server/weather.py
cargo run -- node ./server/build/index.js

# Incorrect: a Python script is not necessarily executable by itself
cargo run -- ./server/weather.py</code></pre><p>如果找不到命令，请使用其绝对路径，或者在您 <code>PATH</code> 中验证它。</p><details class="mcp-en"><summary>英文对照</summary><p>If a command cannot be found, use its absolute path or verify it is available in your \`PATH\`.</p></details><h3 id="环境文件问题" tabindex="-1">环境文件问题 <a class="header-anchor" href="#环境文件问题" aria-label="Permalink to &quot;环境文件问题&quot;">​</a></h3><p>如果您看到 <code>Failed to load env file</code> ，请确保 <code>.env</code> 存在于运行客户端的目录中。</p><details class="mcp-en"><summary>英文对照</summary><p>If you see \`Failed to load env file\`, ensure \`.env\` exists in the directory where you run the client.</p></details><p>如果模型请求报告缺失的 API 密钥，请确认 <code>.env</code> 包含：</p><details class="mcp-en"><summary>英文对照</summary><p>If the model request reports a missing API key, confirm that \`.env\` contains:</p></details><p><em>text</em></p><pre><code>ANTHROPIC_API_KEY=your-api-key-goes-here</code></pre><h3 id="工具和反应错误" tabindex="-1">工具和反应错误 <a class="header-anchor" href="#工具和反应错误" aria-label="Permalink to &quot;工具和反应错误&quot;">​</a></h3><ul><li><code>Unable to list tools from server</code> :验证服务器成功启动并进行通信 stdio</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Unable to list tools from server\`: Verify the server starts successfully and communicates over stdio</p></details><ul><li><code>Tool call ... failed</code> :验证服务器工具所需的参数和环境变量</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Tool call ... failed\`: Verify the server tool&#39;s required arguments and environment variables</p></details><ul><li><code>Failed to serialize tool result</code> :检查服务器对不支持或内容不规范的反应</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`Failed to serialize tool result\`: Inspect the server&#39;s response for unsupported or malformed content</p></details><h2 id="下一步" tabindex="-1">下一步 <a class="header-anchor" href="#下一步" aria-label="Permalink to &quot;下一步&quot;">​</a></h2><h4 id="示例服务器" tabindex="-1">示例服务器 <a class="header-anchor" href="#示例服务器" aria-label="Permalink to &quot;示例服务器&quot;">​</a></h4><p><a href="/LearnAgent/mcp/zh/examples.html">示例服务器</a></p><p>查看我们的官方 MCP 服务器和执行的画廊</p><details class="mcp-en"><summary>英文对照</summary><p>Check out our gallery of official MCP servers and implementations</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,1288)])])}const g=s(o,[["render",i]]);export{q as __pageData,g as default};
