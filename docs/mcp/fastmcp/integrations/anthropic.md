---
title: "Anthropic API 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Anthropic API 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/anthropic.mdx) · [中文站对照](https://fastmcp.cn/integrations/anthropic)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>连接 FastMCP 服务器到 Anthropic API</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Connect FastMCP servers to the Anthropic API</p></details>

<p v-pre>Anthropic的Messages API支持 MCP 服务器作为远程工具源。 此教程将演示您如何创建 FastMCP 服务器并部署到一个公共 URL，然后如何从 Messages API 中调用它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Anthropic's Messages API supports MCP servers as remote tool sources. This tutorial will show you how to create a FastMCP server and deploy it to a public URL, then how to call it from the Messages API.</p></details>

[Messages API](https://docs.anthropic.com/en/api/messages)

**提示**

<p v-pre>目前， MCP 连接器只访问 MCP 服务器的工具——它询问 <code>list_tools</code> 端点，并将这些功能暴露给Claude. 其他 MCP 的特征如资源和提示目前不支持。 您可以在Anthropic文档中更多地阅读关于 MCP 连接符的内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Currently, the MCP connector only accesses tools from MCP servers—it queries the <code>list_tools</code> endpoint and exposes those functions to Claude. Other MCP features like resources and prompts are not currently supported. You can read more about the MCP connector in the Anthropic documentation.</p></details>

[Anthropic documentation](https://docs.anthropic.com/en/docs/agents-and-tools/mcp-connector)

## 创建服务器

<p v-pre>首先，创建一个 FastMCP 服务器，配备您想要公开的工具。 举个例子，我们将创建一个服务器，有一个单一的工具来掷骰子。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>First, create a FastMCP server with the tools you want to expose. For this example, we'll create a server with a single tool that rolls dice.</p></details>

`python server.py`

<pre v-pre><code>import random&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="Dice Roller")&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

## 部署服务器

<p v-pre>您的服务器必须被部署到一个公共的 URL 上，以便 Anthropic 访问它。 MCP 连接器支持SSE和 Streamable HTTP 传输两种功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server must be deployed to a public URL in order for Anthropic to access it. The MCP connector supports both SSE and Streamable HTTP transports.</p></details>

<p v-pre>开发时，可以使用诸如 <code>ngrok</code> 之类的工具，暂时将本地运行的服务器提供到互联网上。 我们将为此例子(你可能需要安装 <code>ngrok</code> 并创建一个免费的账户)而这样做，但你可以使用任何其他方法来部署你的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For development, you can use tools like <code>ngrok</code> to temporarily expose a locally-running server to the internet. We'll do that for this example (you may need to install <code>ngrok</code> and create a free account), but you can use any other method to deploy your server.</p></details>

<p v-pre>假设您将上面的代码保存为 <code>server.py</code> ，您可以在两个独立的终端中运行以下两个命令，以部署您的服务器并将其公开于互联网：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Assuming you saved the above code as <code>server.py</code>, you can run the following two commands in two separate terminals to deploy your server and expose it to the internet:</p></details>

`bash FastMCP server`

<pre v-pre><code>python server.py</code></pre>

`bash ngrok`

<pre v-pre><code>ngrok http 8000</code></pre>

**警告**

<p v-pre>这让你的未经认证的服务器暴露在互联网上。 只有在安全的环境中运行这个命令如果你了解风险。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This exposes your unauthenticated server to the internet. Only run this command in a safe environment if you understand the risks.</p></details>

## 调用服务器

<p v-pre>要使用带有 MCP 服务器的Messages API，您需要安装Anthropic Python SDK(不包括在 FastMCP 上):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To use the Messages API with MCP servers, you'll need to install the Anthropic Python SDK (not included with FastMCP):</p></details>

`bash`

<pre v-pre><code>pip install anthropic</code></pre>

<p v-pre>还需要用Anthropic认证。 您可以设置环境变量 <code>ANTHROPIC_API_KEY</code> 来完成此任务。 查阅 Anthropic SDK文件以获取更多信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You'll also need to authenticate with Anthropic. You can do this by setting the <code>ANTHROPIC_API_KEY</code> environment variable. Consult the Anthropic SDK documentation for more information.</p></details>

`bash`

<pre v-pre><code>export ANTHROPIC_API_KEY="your-api-key"</code></pre>

<p v-pre>以下是如何从 Python 调用您的服务器的例子。 注意您需要用您服务器的实际 URL 替换 <code>https://your-server-url.com</code> 。 此外，我们使用 <code>/mcp</code> 作为终点，因为我们部署了一条带有默认路径的可流-HTTP服务器;如果您定制了您的服务器的部署，您可能需要使用不同的终点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here is an example of how to call your server from Python. Note that you'll need to replace <code>https://your-server-url.com</code> with the actual URL of your server. In addition, we use <code>/mcp</code> as the endpoint because we deployed a streamable-HTTP server with the default path; you may need to use a different endpoint if you customized your server's deployment.</p></details>

<p v-pre>连接器在β，所以调用通过 <code>client.beta.messages</code> 与 <code>mcp-client-2025-11-20</code> 旗。 <code>mcp_servers</code> 每一个条目还需要一个匹配的 <code>mcp_toolset</code> 条目在 <code>tools</code> 中以名称引用它;在没有工具集的情况下声明服务器被拒绝为验证错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The connector is in beta, so the call goes through <code>client.beta.messages</code> with the <code>mcp-client-2025-11-20</code> flag. Each entry in <code>mcp_servers</code> also needs a matching <code>mcp_toolset</code> entry in <code>tools</code> that references it by name; declaring the server without the toolset is rejected as a validation error.</p></details>

`python`

<pre v-pre><code>import anthropic&#10;from rich import print&#10;&#10;# Your server URL (replace with your actual URL)&#10;url = 'https://your-server-url.com'&#10;&#10;client = anthropic.Anthropic()&#10;&#10;response = client.beta.messages.create(&#10;    model="claude-sonnet-5",&#10;    max_tokens=1000,&#10;    betas=["mcp-client-2025-11-20"],&#10;    messages=[{"role": "user", "content": "Roll a few dice!"}],&#10;    mcp_servers=[&#10;        {&#10;            "type": "url",&#10;            "url": f"{url}/mcp",&#10;            "name": "dice-server",&#10;        }&#10;    ],&#10;    tools=[{"type": "mcp_toolset", "mcp_server_name": "dice-server"}],&#10;)&#10;&#10;print(response.content)</code></pre>

<p v-pre>如果您运行此代码，您将会看到类似以下输出：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you run this code, you'll see something like the following output:</p></details>

`text`

<pre v-pre><code>I'll roll some dice for you! Let me use the dice rolling tool.&#10;&#10;I rolled 3 dice and got: 4, 2, 6&#10;&#10;The results were 4, 2, and 6. Would you like me to roll again or roll a different number of dice?</code></pre>

## 身份认证

**引入版本**　2.6.0

<p v-pre>MCP 连接器通过授权符支持 OAuth 认证，这意味着您可以在仍然允许Anthropic访问时，保护您的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP connector supports OAuth authentication through authorization tokens, which means you can secure your server while still allowing Anthropic to access it.</p></details>

### 服务器认证

<p v-pre>向服务器添加认证的最简单方式是使用无记名符号方案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The simplest way to add authentication to the server is to use a bearer token scheme.</p></details>

<p v-pre>例如，我们将用 FastMCP 的 <code>RSAKeyPair</code> 实用技术迅速生成自己的代币，但这可能不适合生产使用。 更多详情请参见完整的服务器侧Token验证文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For this example, we'll quickly generate our own tokens with FastMCP's <code>RSAKeyPair</code> utility, but this may not be appropriate for production use. For more details, see the complete server-side Token Verification documentation.</p></details>

[验证令牌](/mcp/fastmcp/servers/auth/token-verification)

<p v-pre>我们首先创建RSA密钥对，以签名和验证器号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>We'll start by creating an RSA key pair to sign and verify tokens.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth.providers.jwt import RSAKeyPair&#10;&#10;key_pair = RSAKeyPair.generate()&#10;access_token = key_pair.create_token(audience="dice-server")</code></pre>

**警告**

<p v-pre>FastMCP 's <code>RSAKeyPair</code> 的效用只用于开发和测试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP's <code>RSAKeyPair</code> utility is for development and testing only.</p></details>

<p v-pre>接下来，我们将创建一个 <code>JWTVerifier</code> 来认证服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Next, we'll create a <code>JWTVerifier</code> to authenticate the server.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import JWTVerifier&#10;&#10;auth = JWTVerifier(&#10;    public_key=key_pair.public_key,&#10;    audience="dice-server",&#10;)&#10;&#10;mcp = FastMCP(name="Dice Roller", auth=auth)</code></pre>

<p v-pre>以下是一个完整的示例，您可以复制/ 粘贴。 为了简单起见，也为了这个例子的目的，它会将符文打印到控制台上。 生产时不要这样做!</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here is a complete example that you can copy/paste. For simplicity and the purposes of this example only, it will print the token to the console. Do NOT do this in production!</p></details>

`python server.py expandable`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import JWTVerifier&#10;from fastmcp.server.auth.providers.jwt import RSAKeyPair&#10;import random&#10;&#10;key_pair = RSAKeyPair.generate()&#10;access_token = key_pair.create_token(audience="dice-server")&#10;&#10;auth = JWTVerifier(&#10;    public_key=key_pair.public_key,&#10;    audience="dice-server",&#10;)&#10;&#10;mcp = FastMCP(name="Dice Roller", auth=auth)&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    print(f"\n---\n\n🔑 Dice Roller access token:\n\n{access_token}\n\n---\n")&#10;    mcp.run(transport="http", port=8000)</code></pre>

### 客户端认证

<p v-pre>如果你试图用我们之前写的相同的Anthropic代码给认证的服务器打调用，你会发现一个错误，表明服务器拒绝了请求，因为它没有认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you try to call the authenticated server with the same Anthropic code we wrote earlier, you'll get an error indicating that the server rejected the request because it's not authenticated.</p></details>

`text`

<pre v-pre><code>Error code: 400 - {&#10;    "type": "error", &#10;    "error": {&#10;        "type": "invalid_request_error", &#10;        "message": "MCP server 'dice-server' requires authentication. Please provide an authorization_token.",&#10;    },&#10;}</code></pre>

<p v-pre>要认证客户端，您可以在您的 MCP 服务器配置中使用 <code>authorization_token</code> 参数通过此符：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To authenticate the client, you can pass the token using the <code>authorization_token</code> parameter in your MCP server configuration:</p></details>

`python`

<pre v-pre><code>import anthropic&#10;from rich import print&#10;&#10;# Your server URL (replace with your actual URL)&#10;url = 'https://your-server-url.com'&#10;&#10;# Your access token (replace with your actual token)&#10;access_token = 'your-access-token'&#10;&#10;client = anthropic.Anthropic()&#10;&#10;response = client.beta.messages.create(&#10;    model="claude-sonnet-5",&#10;    max_tokens=1000,&#10;    betas=["mcp-client-2025-11-20"],&#10;    messages=[{"role": "user", "content": "Roll a few dice!"}],&#10;    mcp_servers=[&#10;        {&#10;            "type": "url",&#10;            "url": f"{url}/mcp",&#10;            "name": "dice-server",&#10;            "authorization_token": access_token&#10;        }&#10;    ],&#10;    tools=[{"type": "mcp_toolset", "mcp_server_name": "dice-server"}],&#10;)&#10;&#10;print(response.content)</code></pre>

<p v-pre>你现在应该看看骰子滚的结果在输出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You should now see the dice roll results in the output.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
