---
title: "用 Python 创建 MCP 服务器"
editLink: false
prev: false
next: false
outline: 2
---

# 用 Python 创建 MCP 服务器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/tutorials/create-mcp-server.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>逐步建立 Model Context Protocol ( MCP ) 使用 Python 财务报告和已审计财务报表 FastMCP ，从基本工具到动态资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A step-by-step guide to building a Model Context Protocol (MCP) server using Python and FastMCP, from basic tools to dynamic resources.</p></details>

<p v-pre>因此，你想在 Python 中构建一个 Model Context Protocol ( MCP ])服务器。 目标是创建一个服务，能够向Claude，双子座等AI模型或支持协议的其他模型提供工具和数据。 虽然 MCP 规范很强，但从头实施它涉及很多锅炉板：处理 JSON-RPC ，管理会话状态，以及正确格式化请求和响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>So you want to build a Model Context Protocol (MCP) server in Python. The goal is to create a service that can provide tools and data to AI models like Claude, Gemini, or others that support the protocol. While the MCP specification is powerful, implementing it from scratch involves a lot of boilerplate: handling JSON-RPC, managing session state, and correctly formatting requests and responses.</p></details>

[MCP specification](https://modelcontextprotocol.io/specification/)

<p v-pre>FastMCP 此处入场。 这是一个处理所有协议复杂问题的高级框架，让你专注于什么：写 Python 给服务器提供动力的功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is where FastMCP comes in. It's a high-level framework that handles all the protocol complexities for you, letting you focus on what matters: writing the Python functions that power your server.</p></details>

<p v-pre>此指南将让您从头开始使用 FastMCP 创建一个全功能 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide will walk you through creating a fully-featured MCP server from scratch using FastMCP.</p></details>

**提示**

<p v-pre>此教程中的每个代码块都是完整，可运行的例子。 你可以复制并粘贴到一个文件中运行，或者直接粘贴到一个 Python REPL中，像IPython那样进行尝试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every code block in this tutorial is a complete, runnable example. You can copy and paste it into a file and run it, or paste it directly into a Python REPL like IPython to try it out.</p></details>

### 前提条件

<p v-pre>确保安装了 FastMCP . 如果没有，请遵守安装指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Make sure you have FastMCP installed. If not, follow the installation guide.</p></details>

[安装与验证](/mcp/fastmcp/getting-started/installation)

`bash`

<pre v-pre><code>pip install fastmcp</code></pre>

## 步骤1: 创建 Basic 服务器

<p v-pre>每 FastMCP 个应用都从 <code>FastMCP</code> 个类的例开始。 此对象充当您所有工具与资源的容器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every FastMCP application starts with an instance of the <code>FastMCP</code> class. This object acts as the container for all your tools and resources.</p></details>

<p v-pre>创建名为 <code>my_mcp_server.py</code> 的新文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a new file called <code>my_mcp_server.py</code>:</p></details>

`python my_mcp_server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;# Create a server instance with a descriptive name&#10;mcp = FastMCP(name="My First MCP Server")</code></pre>

<p v-pre>就是这样! 您有一个有效的(虽然为空) MCP 服务器。 现在，让我们添加一些功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That's it! You have a valid (though empty) MCP server. Now, let's add some functionality.</p></details>

## 步骤2: 添加工具

<p v-pre>工具是LLM可以执行的功能。 让我们创造一个简单的工具，增加两个数字。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools are functions that an LLM can execute. Let's create a simple tool that adds two numbers.</p></details>

<p v-pre>要做到这一点，只需写一个标准 Python 函数，并用 <code>@mcp.tool</code> 装饰。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To do this, simply write a standard Python function and decorate it with <code>@mcp.tool</code>.</p></details>

`python my_mcp_server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="My First MCP Server")&#10;&#10;@mcp.tool&#10;def add(a: int, b: int) -&gt; int:&#10;    """Adds two integer numbers together."""&#10;    return a + b</code></pre>

<p v-pre>FastMCP 自动处理其余部分：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically handles the rest:</p></details>

<p v-pre>-工具名称：它使用函数名称( <code>add</code> )作为工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tool Name: It uses the function name (<code>add</code>) as the tool's name.</p></details>

<p v-pre>- 描述：它使用函数的docstring作为LLM的工具描述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Description: It uses the function's docstring as the tool's description for the LLM.</p></details>

<p v-pre>-Schema:它检查类型提示( <code>a: int</code> , <code>b: int</code> )，为输入生成一个JSON schema.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Schema: It inspects the type hints (<code>a: int</code>, <code>b: int</code>) to generate a JSON schema for the inputs.</p></details>

<p v-pre>这是 FastMCP 的核心哲学：写 Python ，而不是协议锅炉板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the core philosophy of FastMCP: write Python, not protocol boilerplate.</p></details>

## 步骤3:以资源显示数据

<p v-pre>资源向LLM提供只读数据。 您可以通过装饰一个函数来定义资源 <code>@mcp.resource</code> ，提供独特的URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources provide read-only data to the LLM. You can define a resource by decorating a function with <code>@mcp.resource</code>, providing a unique URI.</p></details>

<p v-pre>让我们把简单的配置词典公开为资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Let's expose a simple configuration dictionary as a resource.</p></details>

`python my_mcp_server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="My First MCP Server")&#10;&#10;@mcp.tool&#10;def add(a: int, b: int) -&gt; int:&#10;    """Adds two integer numbers together."""&#10;    return a + b&#10;&#10;@mcp.resource("resource://config")&#10;def get_config() -&gt; dict:&#10;    """Provides the application's configuration."""&#10;    return {"version": "1.0", "author": "MyTeam"}</code></pre>

<p v-pre>当客户端请求URI <code>resource://config</code> , FastMCP 会执行 <code>get_config</code> 函数，并将其输出(序列化为JSON)还给客户端。 只有在请求资源时才调用该函数，从而可以懒惰地加载数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client requests the URI <code>resource://config</code>, FastMCP will execute the <code>get_config</code> function and return its output (serialized as JSON) to the client. The function is only called when the resource is requested, enabling lazy-loading of data.</p></details>

## 步骤4: 以资源模板生成动态内容

<p v-pre>有时，你需要根据参数生成资源。 这就是资源模板的目的。 您使用相同的 <code>@mcp.resource</code> 装饰器定义它们，但有占位符在 URI 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sometimes, you need to generate resources based on parameters. This is what Resource Templates are for. You define them using the same <code>@mcp.resource</code> decorator but with placeholders in the URI.</p></details>

<p v-pre>让我们创建一个提供个性化问候的模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Let's create a template that provides a personalized greeting.</p></details>

`python my_mcp_server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="My First MCP Server")&#10;&#10;@mcp.tool&#10;def add(a: int, b: int) -&gt; int:&#10;    """Adds two integer numbers together."""&#10;    return a + b&#10;&#10;@mcp.resource("resource://config")&#10;def get_config() -&gt; dict:&#10;    """Provides the application's configuration."""&#10;    return {"version": "1.0", "author": "MyTeam"}&#10;&#10;@mcp.resource("greetings://{name}")&#10;def personalized_greeting(name: str) -&gt; str:&#10;    """Generates a personalized greeting for the given name."""&#10;    return f"Hello, {name}! Welcome to the MCP server."</code></pre>

<p v-pre>现在，客户端可以请求动态的 URI:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Now, clients can request dynamic URIs:</p></details>

<p v-pre>- <code>greetings://Ford</code> 将调用 <code>personalized_greeting(name="Ford")</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>greetings://Ford</code> will call <code>personalized_greeting(name="Ford")</code>.</p></details>

<p v-pre>- <code>greetings://Marvin</code> 将调用 <code>personalized_greeting(name="Marvin")</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>greetings://Marvin</code> will call <code>personalized_greeting(name="Marvin")</code>.</p></details>

<p v-pre>FastMCP 自动将 URI 中的 <code>&#123;name&#125;</code> 占位符映射到函数中的 <code>name</code> 参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically maps the <code>&#123;name&#125;</code> placeholder in the URI to the <code>name</code> parameter in your function.</p></details>

## 步骤5:运行服务器

<p v-pre>要让您的服务器可执行，在您的脚本中添加一个 <code>__main__</code> 块，以调用 <code>mcp.run()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To make your server executable, add a <code>__main__</code> block to your script that calls <code>mcp.run()</code>.</p></details>

`python my_mcp_server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="My First MCP Server")&#10;&#10;@mcp.tool&#10;def add(a: int, b: int) -&gt; int:&#10;    """Adds two integer numbers together."""&#10;    return a + b&#10;&#10;@mcp.resource("resource://config")&#10;def get_config() -&gt; dict:&#10;    """Provides the application's configuration."""&#10;    return {"version": "1.0", "author": "MyTeam"}&#10;&#10;@mcp.resource("greetings://{name}")&#10;def personalized_greeting(name: str) -&gt; str:&#10;    """Generates a personalized greeting for the given name."""&#10;    return f"Hello, {name}! Welcome to the MCP server."&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

<p v-pre>现在您可以从命令行运行您的服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Now you can run your server from the command line:</p></details>

`bash`

<pre v-pre><code>python my_mcp_server.py</code></pre>

<p v-pre>这开始服务器使用默认的 STIO 传输，这是客户端喜欢 Claude Desktop 与本地服务器的通信方式。 要了解其他的传输，如HTTP，请参见"运行你的服务器指南".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This starts the server using the default STDIO transport, which is how clients like Claude Desktop communicate with local servers. To learn about other transports, like HTTP, see the Running Your Server guide.</p></details>

[运行你的服务器](/mcp/fastmcp/deployment/running-server)

## 完整服务器

<p v-pre>以下是 <code>my_mcp_server.py</code> 的完整代码(点击扩展):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here is the full code for <code>my_mcp_server.py</code> (click to expand):</p></details>

`python my_mcp_server.py expandable`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;# 1. Create the server&#10;mcp = FastMCP(name="My First MCP Server")&#10;&#10;# 2. Add a tool&#10;@mcp.tool&#10;def add(a: int, b: int) -&gt; int:&#10;    """Adds two integer numbers together."""&#10;    return a + b&#10;&#10;# 3. Add a static resource&#10;@mcp.resource("resource://config")&#10;def get_config() -&gt; dict:&#10;    """Provides the application's configuration."""&#10;    return {"version": "1.0", "author": "MyTeam"}&#10;&#10;# 4. Add a resource template for dynamic content&#10;@mcp.resource("greetings://{name}")&#10;def personalized_greeting(name: str) -&gt; str:&#10;    """Generates a personalized greeting for the given name."""&#10;    return f"Hello, {name}! Welcome to the MCP server."&#10;&#10;# 5. Make the server runnable&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

## 下一步

<p v-pre>你成功建造了 MCP 服务器! 从这里，你可以探索更先进的话题：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You've successfully built an MCP server! From here, you can explore more advanced topics:</p></details>

<p v-pre>- 深度工具：学习同步工具、错误处理和自定义返回类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tools in Depth: Learn about asynchronous tools, error handling, and custom return types.</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

<p v-pre>- 资源与模板：发现不同的资源类型，包括文件和HTTP端点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resources &amp; Templates: Discover different resource types, including files and HTTP endpoints.</p></details>

[资源与资源模板](/mcp/fastmcp/servers/resources)

<p v-pre>- 提示：为您的 LLM 创建可重复使用的提示模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompts: Create reusable prompt templates for your LLM.</p></details>

[提示模板](/mcp/fastmcp/servers/prompts)

<p v-pre>- 运行您的服务器：部署您的服务器，并使用不同的传输方式，如 HTTP。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Running Your Server: Deploy your server with different transports like HTTP.</p></details>

[运行你的服务器](/mcp/fastmcp/deployment/running-server)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
