---
title: "Gemini SDK 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Gemini SDK 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/gemini.mdx) · [中文站对照](https://fastmcp.cn/integrations/gemini)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>连接 FastMCP 服务器到 Google 双子座 SDK</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Connect FastMCP servers to the Google Gemini SDK</p></details>

<p v-pre>Google的双子座API在其 Python 和JavaScript SDKs中包含了对 MCP 服务器的内置支持，允许您直接连接 MCP 服务器，并使用其工具与双子座模型无缝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Google's Gemini API includes built-in support for MCP servers in their Python and JavaScript SDKs, allowing you to connect directly to MCP servers and use their tools seamlessly with Gemini models.</p></details>

## 双子座 Python SDK

<p v-pre>Google的双子座 Python SDK可以直接使用 FastMCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Google's Gemini Python SDK can use FastMCP clients directly.</p></details>

[Gemini Python SDK](https://ai.google.dev/gemini-api/docs)

**说明**

<p v-pre>Google的 MCP 集成目前是实验性的，并且可以在 Python 和JavaScript SDKs中找到。 API在需要时自动调用 MCP 工具，可以连接到本地和远程 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Google's MCP integration is currently experimental and available in the Python and JavaScript SDKs. The API automatically calls MCP tools when needed and can connect to both local and remote MCP servers.</p></details>

**提示**

<p v-pre>目前，双子座 MCP 只支持从 MCP 服务器访问工具——它询问 <code>list_tools</code> 端点，并将这些功能暴露在AI上。 其他 MCP 的特征如资源和提示目前不支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Currently, Gemini's MCP support only accesses tools from MCP servers—it queries the <code>list_tools</code> endpoint and exposes those functions to the AI. Other MCP features like resources and prompts are not currently supported.</p></details>

### 创建服务器

<p v-pre>首先，创建一个 FastMCP 服务器，配备您想要公开的工具。 举个例子，我们将创建一个服务器，有一个单一的工具来掷骰子。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>First, create a FastMCP server with the tools you want to expose. For this example, we'll create a server with a single tool that rolls dice.</p></details>

`python server.py`

<pre v-pre><code>import random&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="Dice Roller")&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

### 调用服务器

<p v-pre>要使用双子座API 与 MCP ，你需要安装 Google Gen AI SDK:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To use the Gemini API with MCP, you'll need to install the Google Gen AI SDK:</p></details>

`bash`

<pre v-pre><code>pip install google-genai</code></pre>

<p v-pre>你还需要认证谷歌。 您可以设置环境变量 <code>GEMINI_API_KEY</code> 来完成此任务。 咨询双子座 SDK 文档以获取更多信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You'll also need to authenticate with Google. You can do this by setting the <code>GEMINI_API_KEY</code> environment variable. Consult the Gemini SDK documentation for more information.</p></details>

`bash`

<pre v-pre><code>export GEMINI_API_KEY="your-api-key"</code></pre>

<p v-pre>双子座的SDK直接与 MCP 客户端会话互动。 要调用服务器，需要即时化一个 FastMCP 客户端，输入其连接上下文，并将客户端会话传递给双子座SDK.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Gemini's SDK interacts directly with the MCP client session. To call the server, you'll need to instantiate a FastMCP client, enter its connection context, and pass the client session to the Gemini SDK.</p></details>

**警告**

<p v-pre><code>google-genai</code> 通过3.9.0释放不能转换 FastMCP 工具，因此这个例子在任何请求到达双子座之前就提出 <code>AttributeError: 'bool' object has no attribute 'items'</code> . 每 FastMCP 个工具的输入方案集 <code>"additionalProperties": false</code> ,SDK只接受该密钥的对象。 Google在googleapis/python-genai#2393中追踪了错误。 这个例子在 <code>google-genai</code> 发布之前无法运行，包括定律。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>google-genai</code> releases through 3.9.0 can't convert FastMCP tools, so this example raises <code>AttributeError: 'bool' object has no attribute 'items'</code> before any request reaches Gemini. Every FastMCP tool's input schema sets <code>"additionalProperties": false</code>, and the SDK only accepts an object for that key. Google tracks the bug in googleapis/python-genai#2393. This example can't run until a <code>google-genai</code> release includes the fix.</p></details>

[googleapis/python-genai#2393](https://github.com/googleapis/python-genai/issues/2393)

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import Client&#10;from google import genai&#10;import asyncio&#10;&#10;mcp_client = Client(Path("server.py"))&#10;gemini_client = genai.Client()&#10;&#10;async def main():&#10;    async with mcp_client:&#10;        response = await gemini_client.aio.models.generate_content(&#10;            model="gemini-3.8-flash",&#10;            contents="Roll 3 dice!",&#10;            config=genai.types.GenerateContentConfig(&#10;                tools=[mcp_client.session],  # Pass the FastMCP client session&#10;            ),&#10;        )&#10;        print(response.text)&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>如果您运行此代码，您将会看到输出如下：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you run this code, you'll see output like:</p></details>

`text`

<pre v-pre><code>Okay, I rolled 3 dice and got a 5, 4, and 1.</code></pre>

### 远程认证服务器( A)

<p v-pre>在上述例子中，我们使用 <code>stdio</code> 运通连接到本地服务器。 因为我们正在使用一个 FastMCP 客户端，你也可以连接到任何本地或远程的 MCP 服务器，使用任何由 FastMCP 支持的传输或认证方法，只需通过改变客户端配置即可。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In the above example, we connected to our local server using <code>stdio</code> transport. Because we're using a FastMCP client, you can also connect to any local or remote MCP server, using any transport or auth method supported by FastMCP, simply by changing the client configuration.</p></details>

[客户端传输方式](/mcp/fastmcp/clients/transports) · [OAuth 认证](/mcp/fastmcp/clients/auth/oauth)

<p v-pre>例如，要连接到一个远程，认证的服务器，可以使用以下客户端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, to connect to a remote, authenticated server, you can use the following client:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import BearerAuth&#10;&#10;mcp_client = Client(&#10;    "https://my-server.com/mcp",&#10;    auth=BearerAuth("&lt;your-token&gt;"),&#10;)</code></pre>

<p v-pre>其余的代码不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The rest of the code remains the same.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
