import{_ as t,o,c as a,a2 as r}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"用 Python 创建 MCP 服务器","description":"","frontmatter":{"title":"用 Python 创建 MCP 服务器","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/tutorials/create-mcp-server.md","filePath":"mcp/fastmcp/tutorials/create-mcp-server.md"}'),s={name:"mcp/fastmcp/tutorials/create-mcp-server.md"};function n(c,e,p,i,m,u){return o(),a("div",null,[...e[0]||(e[0]=[r(`<h1 id="用-python-创建-mcp-服务器" tabindex="-1">用 Python 创建 MCP 服务器 <a class="header-anchor" href="#用-python-创建-mcp-服务器" aria-label="Permalink to &quot;用 Python 创建 MCP 服务器&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/tutorials/create-mcp-server.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>逐步建立 Model Context Protocol ( MCP ) 使用 Python 财务报告和已审计财务报表 FastMCP ，从基本工具到动态资源。</p><details class="mcp-en"><summary>英文对照</summary><p>A step-by-step guide to building a Model Context Protocol (MCP) server using Python and FastMCP, from basic tools to dynamic resources.</p></details><p>因此，你想在 Python 中构建一个 Model Context Protocol ( MCP ])服务器。 目标是创建一个服务，能够向Claude，双子座等AI模型或支持协议的其他模型提供工具和数据。 虽然 MCP 规范很强，但从头实施它涉及很多锅炉板：处理 JSON-RPC ，管理会话状态，以及正确格式化请求和响应。</p><details class="mcp-en"><summary>英文对照</summary><p>So you want to build a Model Context Protocol (MCP) server in Python. The goal is to create a service that can provide tools and data to AI models like Claude, Gemini, or others that support the protocol. While the MCP specification is powerful, implementing it from scratch involves a lot of boilerplate: handling JSON-RPC, managing session state, and correctly formatting requests and responses.</p></details><p><a href="https://modelcontextprotocol.io/specification/" target="_blank" rel="noreferrer">MCP specification</a></p><p>FastMCP 此处入场。 这是一个处理所有协议复杂问题的高级框架，让你专注于什么：写 Python 给服务器提供动力的功能。</p><details class="mcp-en"><summary>英文对照</summary><p>This is where FastMCP comes in. It&#39;s a high-level framework that handles all the protocol complexities for you, letting you focus on what matters: writing the Python functions that power your server.</p></details><p>此指南将让您从头开始使用 FastMCP 创建一个全功能 MCP 服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>This guide will walk you through creating a fully-featured MCP server from scratch using FastMCP.</p></details><p><strong>提示</strong></p><p>此教程中的每个代码块都是完整，可运行的例子。 你可以复制并粘贴到一个文件中运行，或者直接粘贴到一个 Python REPL中，像IPython那样进行尝试。</p><details class="mcp-en"><summary>英文对照</summary><p>Every code block in this tutorial is a complete, runnable example. You can copy and paste it into a file and run it, or paste it directly into a Python REPL like IPython to try it out.</p></details><h3 id="前提条件" tabindex="-1">前提条件 <a class="header-anchor" href="#前提条件" aria-label="Permalink to &quot;前提条件&quot;">​</a></h3><p>确保安装了 FastMCP . 如果没有，请遵守安装指南。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you have FastMCP installed. If not, follow the installation guide.</p></details><p><a href="/LearnAgent/mcp/fastmcp/getting-started/installation.html">安装与验证</a></p><p><code>bash</code></p><pre><code>pip install fastmcp</code></pre><h2 id="步骤1-创建-basic-服务器" tabindex="-1">步骤1: 创建 Basic 服务器 <a class="header-anchor" href="#步骤1-创建-basic-服务器" aria-label="Permalink to &quot;步骤1: 创建 Basic 服务器&quot;">​</a></h2><p>每 FastMCP 个应用都从 <code>FastMCP</code> 个类的例开始。 此对象充当您所有工具与资源的容器。</p><details class="mcp-en"><summary>英文对照</summary><p>Every FastMCP application starts with an instance of the <code>FastMCP</code> class. This object acts as the container for all your tools and resources.</p></details><p>创建名为 <code>my_mcp_server.py</code> 的新文件：</p><details class="mcp-en"><summary>英文对照</summary><p>Create a new file called <code>my_mcp_server.py</code>:</p></details><p><code>python my_mcp_server.py</code></p><pre><code>from fastmcp import FastMCP

# Create a server instance with a descriptive name
mcp = FastMCP(name=&quot;My First MCP Server&quot;)</code></pre><p>就是这样! 您有一个有效的(虽然为空) MCP 服务器。 现在，让我们添加一些功能。</p><details class="mcp-en"><summary>英文对照</summary><p>That&#39;s it! You have a valid (though empty) MCP server. Now, let&#39;s add some functionality.</p></details><h2 id="步骤2-添加工具" tabindex="-1">步骤2: 添加工具 <a class="header-anchor" href="#步骤2-添加工具" aria-label="Permalink to &quot;步骤2: 添加工具&quot;">​</a></h2><p>工具是LLM可以执行的功能。 让我们创造一个简单的工具，增加两个数字。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools are functions that an LLM can execute. Let&#39;s create a simple tool that adds two numbers.</p></details><p>要做到这一点，只需写一个标准 Python 函数，并用 <code>@mcp.tool</code> 装饰。</p><details class="mcp-en"><summary>英文对照</summary><p>To do this, simply write a standard Python function and decorate it with <code>@mcp.tool</code>.</p></details><p><code>python my_mcp_server.py</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(name=&quot;My First MCP Server&quot;)

@mcp.tool
def add(a: int, b: int) -&gt; int:
    &quot;&quot;&quot;Adds two integer numbers together.&quot;&quot;&quot;
    return a + b</code></pre><p>FastMCP 自动处理其余部分：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP automatically handles the rest:</p></details><p>-工具名称：它使用函数名称( <code>add</code> )作为工具名称。</p><details class="mcp-en"><summary>英文对照</summary><p>- Tool Name: It uses the function name (<code>add</code>) as the tool&#39;s name.</p></details><p>- 描述：它使用函数的docstring作为LLM的工具描述。</p><details class="mcp-en"><summary>英文对照</summary><p>- Description: It uses the function&#39;s docstring as the tool&#39;s description for the LLM.</p></details><p>-Schema:它检查类型提示( <code>a: int</code> , <code>b: int</code> )，为输入生成一个JSON schema.</p><details class="mcp-en"><summary>英文对照</summary><p>- Schema: It inspects the type hints (<code>a: int</code>, <code>b: int</code>) to generate a JSON schema for the inputs.</p></details><p>这是 FastMCP 的核心哲学：写 Python ，而不是协议锅炉板。</p><details class="mcp-en"><summary>英文对照</summary><p>This is the core philosophy of FastMCP: write Python, not protocol boilerplate.</p></details><h2 id="步骤3-以资源显示数据" tabindex="-1">步骤3:以资源显示数据 <a class="header-anchor" href="#步骤3-以资源显示数据" aria-label="Permalink to &quot;步骤3:以资源显示数据&quot;">​</a></h2><p>资源向LLM提供只读数据。 您可以通过装饰一个函数来定义资源 <code>@mcp.resource</code> ，提供独特的URI.</p><details class="mcp-en"><summary>英文对照</summary><p>Resources provide read-only data to the LLM. You can define a resource by decorating a function with <code>@mcp.resource</code>, providing a unique URI.</p></details><p>让我们把简单的配置词典公开为资源。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s expose a simple configuration dictionary as a resource.</p></details><p><code>python my_mcp_server.py</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(name=&quot;My First MCP Server&quot;)

@mcp.tool
def add(a: int, b: int) -&gt; int:
    &quot;&quot;&quot;Adds two integer numbers together.&quot;&quot;&quot;
    return a + b

@mcp.resource(&quot;resource://config&quot;)
def get_config() -&gt; dict:
    &quot;&quot;&quot;Provides the application&#39;s configuration.&quot;&quot;&quot;
    return {&quot;version&quot;: &quot;1.0&quot;, &quot;author&quot;: &quot;MyTeam&quot;}</code></pre><p>当客户端请求URI <code>resource://config</code> , FastMCP 会执行 <code>get_config</code> 函数，并将其输出(序列化为JSON)还给客户端。 只有在请求资源时才调用该函数，从而可以懒惰地加载数据。</p><details class="mcp-en"><summary>英文对照</summary><p>When a client requests the URI <code>resource://config</code>, FastMCP will execute the <code>get_config</code> function and return its output (serialized as JSON) to the client. The function is only called when the resource is requested, enabling lazy-loading of data.</p></details><h2 id="步骤4-以资源模板生成动态内容" tabindex="-1">步骤4: 以资源模板生成动态内容 <a class="header-anchor" href="#步骤4-以资源模板生成动态内容" aria-label="Permalink to &quot;步骤4: 以资源模板生成动态内容&quot;">​</a></h2><p>有时，你需要根据参数生成资源。 这就是资源模板的目的。 您使用相同的 <code>@mcp.resource</code> 装饰器定义它们，但有占位符在 URI 中。</p><details class="mcp-en"><summary>英文对照</summary><p>Sometimes, you need to generate resources based on parameters. This is what Resource Templates are for. You define them using the same <code>@mcp.resource</code> decorator but with placeholders in the URI.</p></details><p>让我们创建一个提供个性化问候的模板。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s create a template that provides a personalized greeting.</p></details><p><code>python my_mcp_server.py</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(name=&quot;My First MCP Server&quot;)

@mcp.tool
def add(a: int, b: int) -&gt; int:
    &quot;&quot;&quot;Adds two integer numbers together.&quot;&quot;&quot;
    return a + b

@mcp.resource(&quot;resource://config&quot;)
def get_config() -&gt; dict:
    &quot;&quot;&quot;Provides the application&#39;s configuration.&quot;&quot;&quot;
    return {&quot;version&quot;: &quot;1.0&quot;, &quot;author&quot;: &quot;MyTeam&quot;}

@mcp.resource(&quot;greetings://{name}&quot;)
def personalized_greeting(name: str) -&gt; str:
    &quot;&quot;&quot;Generates a personalized greeting for the given name.&quot;&quot;&quot;
    return f&quot;Hello, {name}! Welcome to the MCP server.&quot;</code></pre><p>现在，客户端可以请求动态的 URI:</p><details class="mcp-en"><summary>英文对照</summary><p>Now, clients can request dynamic URIs:</p></details><p>- <code>greetings://Ford</code> 将调用 <code>personalized_greeting(name=&quot;Ford&quot;)</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>greetings://Ford</code> will call <code>personalized_greeting(name=&quot;Ford&quot;)</code>.</p></details><p>- <code>greetings://Marvin</code> 将调用 <code>personalized_greeting(name=&quot;Marvin&quot;)</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>greetings://Marvin</code> will call <code>personalized_greeting(name=&quot;Marvin&quot;)</code>.</p></details><p>FastMCP 自动将 URI 中的 <code>{name}</code> 占位符映射到函数中的 <code>name</code> 参数。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP automatically maps the <code>{name}</code> placeholder in the URI to the <code>name</code> parameter in your function.</p></details><h2 id="步骤5-运行服务器" tabindex="-1">步骤5:运行服务器 <a class="header-anchor" href="#步骤5-运行服务器" aria-label="Permalink to &quot;步骤5:运行服务器&quot;">​</a></h2><p>要让您的服务器可执行，在您的脚本中添加一个 <code>__main__</code> 块，以调用 <code>mcp.run()</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>To make your server executable, add a <code>__main__</code> block to your script that calls <code>mcp.run()</code>.</p></details><p><code>python my_mcp_server.py</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(name=&quot;My First MCP Server&quot;)

@mcp.tool
def add(a: int, b: int) -&gt; int:
    &quot;&quot;&quot;Adds two integer numbers together.&quot;&quot;&quot;
    return a + b

@mcp.resource(&quot;resource://config&quot;)
def get_config() -&gt; dict:
    &quot;&quot;&quot;Provides the application&#39;s configuration.&quot;&quot;&quot;
    return {&quot;version&quot;: &quot;1.0&quot;, &quot;author&quot;: &quot;MyTeam&quot;}

@mcp.resource(&quot;greetings://{name}&quot;)
def personalized_greeting(name: str) -&gt; str:
    &quot;&quot;&quot;Generates a personalized greeting for the given name.&quot;&quot;&quot;
    return f&quot;Hello, {name}! Welcome to the MCP server.&quot;

if __name__ == &quot;__main__&quot;:
    mcp.run()</code></pre><p>现在您可以从命令行运行您的服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Now you can run your server from the command line:</p></details><p><code>bash</code></p><pre><code>python my_mcp_server.py</code></pre><p>这开始服务器使用默认的 STIO 传输，这是客户端喜欢 Claude Desktop 与本地服务器的通信方式。 要了解其他的传输，如HTTP，请参见&quot;运行你的服务器指南&quot;.</p><details class="mcp-en"><summary>英文对照</summary><p>This starts the server using the default STDIO transport, which is how clients like Claude Desktop communicate with local servers. To learn about other transports, like HTTP, see the Running Your Server guide.</p></details><p><a href="/LearnAgent/mcp/fastmcp/deployment/running-server.html">运行你的服务器</a></p><h2 id="完整服务器" tabindex="-1">完整服务器 <a class="header-anchor" href="#完整服务器" aria-label="Permalink to &quot;完整服务器&quot;">​</a></h2><p>以下是 <code>my_mcp_server.py</code> 的完整代码(点击扩展):</p><details class="mcp-en"><summary>英文对照</summary><p>Here is the full code for <code>my_mcp_server.py</code> (click to expand):</p></details><p><code>python my_mcp_server.py expandable</code></p><pre><code>from fastmcp import FastMCP

# 1. Create the server
mcp = FastMCP(name=&quot;My First MCP Server&quot;)

# 2. Add a tool
@mcp.tool
def add(a: int, b: int) -&gt; int:
    &quot;&quot;&quot;Adds two integer numbers together.&quot;&quot;&quot;
    return a + b

# 3. Add a static resource
@mcp.resource(&quot;resource://config&quot;)
def get_config() -&gt; dict:
    &quot;&quot;&quot;Provides the application&#39;s configuration.&quot;&quot;&quot;
    return {&quot;version&quot;: &quot;1.0&quot;, &quot;author&quot;: &quot;MyTeam&quot;}

# 4. Add a resource template for dynamic content
@mcp.resource(&quot;greetings://{name}&quot;)
def personalized_greeting(name: str) -&gt; str:
    &quot;&quot;&quot;Generates a personalized greeting for the given name.&quot;&quot;&quot;
    return f&quot;Hello, {name}! Welcome to the MCP server.&quot;

# 5. Make the server runnable
if __name__ == &quot;__main__&quot;:
    mcp.run()</code></pre><h2 id="下一步" tabindex="-1">下一步 <a class="header-anchor" href="#下一步" aria-label="Permalink to &quot;下一步&quot;">​</a></h2><p>你成功建造了 MCP 服务器! 从这里，你可以探索更先进的话题：</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ve successfully built an MCP server! From here, you can explore more advanced topics:</p></details><p>- 深度工具：学习同步工具、错误处理和自定义返回类型。</p><details class="mcp-en"><summary>英文对照</summary><p>- Tools in Depth: Learn about asynchronous tools, error handling, and custom return types.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/tools.html">定义工具</a></p><p>- 资源与模板：发现不同的资源类型，包括文件和HTTP端点。</p><details class="mcp-en"><summary>英文对照</summary><p>- Resources &amp; Templates: Discover different resource types, including files and HTTP endpoints.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/resources.html">资源与资源模板</a></p><p>- 提示：为您的 LLM 创建可重复使用的提示模板。</p><details class="mcp-en"><summary>英文对照</summary><p>- Prompts: Create reusable prompt templates for your LLM.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/prompts.html">提示模板</a></p><p>- 运行您的服务器：部署您的服务器，并使用不同的传输方式，如 HTTP。</p><details class="mcp-en"><summary>英文对照</summary><p>- Running Your Server: Deploy your server with different transports like HTTP.</p></details><p><a href="/LearnAgent/mcp/fastmcp/deployment/running-server.html">运行你的服务器</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,105)])])}const h=t(s,[["render",n]]);export{l as __pageData,h as default};
