import{_ as t,o,c as r,a2 as a}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"Anthropic API 集成","description":"","frontmatter":{"title":"Anthropic API 集成","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/integrations/anthropic.md","filePath":"mcp/fastmcp/integrations/anthropic.md"}'),n={name:"mcp/fastmcp/integrations/anthropic.md"};function s(c,e,i,p,u,l){return o(),r("div",null,[...e[0]||(e[0]=[a(`<h1 id="anthropic-api-集成" tabindex="-1">Anthropic API 集成 <a class="header-anchor" href="#anthropic-api-集成" aria-label="Permalink to &quot;Anthropic API 集成&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/anthropic.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/integrations/anthropic" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>连接 FastMCP 服务器到 Anthropic API</p><details class="mcp-en"><summary>英文对照</summary><p>Connect FastMCP servers to the Anthropic API</p></details><p>Anthropic的Messages API支持 MCP 服务器作为远程工具源。 此教程将演示您如何创建 FastMCP 服务器并部署到一个公共 URL，然后如何从 Messages API 中调用它。</p><details class="mcp-en"><summary>英文对照</summary><p>Anthropic&#39;s Messages API supports MCP servers as remote tool sources. This tutorial will show you how to create a FastMCP server and deploy it to a public URL, then how to call it from the Messages API.</p></details><p><a href="https://docs.anthropic.com/en/api/messages" target="_blank" rel="noreferrer">Messages API</a></p><p><strong>提示</strong></p><p>目前， MCP 连接器只访问 MCP 服务器的工具——它询问 <code>list_tools</code> 端点，并将这些功能暴露给Claude. 其他 MCP 的特征如资源和提示目前不支持。 您可以在Anthropic文档中更多地阅读关于 MCP 连接符的内容。</p><details class="mcp-en"><summary>英文对照</summary><p>Currently, the MCP connector only accesses tools from MCP servers—it queries the <code>list_tools</code> endpoint and exposes those functions to Claude. Other MCP features like resources and prompts are not currently supported. You can read more about the MCP connector in the Anthropic documentation.</p></details><p><a href="https://docs.anthropic.com/en/docs/agents-and-tools/mcp-connector" target="_blank" rel="noreferrer">Anthropic documentation</a></p><h2 id="创建服务器" tabindex="-1">创建服务器 <a class="header-anchor" href="#创建服务器" aria-label="Permalink to &quot;创建服务器&quot;">​</a></h2><p>首先，创建一个 FastMCP 服务器，配备您想要公开的工具。 举个例子，我们将创建一个服务器，有一个单一的工具来掷骰子。</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a FastMCP server with the tools you want to expose. For this example, we&#39;ll create a server with a single tool that rolls dice.</p></details><p><code>python server.py</code></p><pre><code>import random
from fastmcp import FastMCP

mcp = FastMCP(name=&quot;Dice Roller&quot;)

@mcp.tool
def roll_dice(n_dice: int) -&gt; list[int]:
    &quot;&quot;&quot;Roll \`n_dice\` 6-sided dice and return the results.&quot;&quot;&quot;
    return [random.randint(1, 6) for _ in range(n_dice)]

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;, port=8000)</code></pre><h2 id="部署服务器" tabindex="-1">部署服务器 <a class="header-anchor" href="#部署服务器" aria-label="Permalink to &quot;部署服务器&quot;">​</a></h2><p>您的服务器必须被部署到一个公共的 URL 上，以便 Anthropic 访问它。 MCP 连接器支持SSE和 Streamable HTTP 传输两种功能。</p><details class="mcp-en"><summary>英文对照</summary><p>Your server must be deployed to a public URL in order for Anthropic to access it. The MCP connector supports both SSE and Streamable HTTP transports.</p></details><p>开发时，可以使用诸如 <code>ngrok</code> 之类的工具，暂时将本地运行的服务器提供到互联网上。 我们将为此例子(你可能需要安装 <code>ngrok</code> 并创建一个免费的账户)而这样做，但你可以使用任何其他方法来部署你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>For development, you can use tools like <code>ngrok</code> to temporarily expose a locally-running server to the internet. We&#39;ll do that for this example (you may need to install <code>ngrok</code> and create a free account), but you can use any other method to deploy your server.</p></details><p>假设您将上面的代码保存为 <code>server.py</code> ，您可以在两个独立的终端中运行以下两个命令，以部署您的服务器并将其公开于互联网：</p><details class="mcp-en"><summary>英文对照</summary><p>Assuming you saved the above code as <code>server.py</code>, you can run the following two commands in two separate terminals to deploy your server and expose it to the internet:</p></details><p><code>bash FastMCP server</code></p><pre><code>python server.py</code></pre><p><code>bash ngrok</code></p><pre><code>ngrok http 8000</code></pre><p><strong>警告</strong></p><p>这让你的未经认证的服务器暴露在互联网上。 只有在安全的环境中运行这个命令如果你了解风险。</p><details class="mcp-en"><summary>英文对照</summary><p>This exposes your unauthenticated server to the internet. Only run this command in a safe environment if you understand the risks.</p></details><h2 id="调用服务器" tabindex="-1">调用服务器 <a class="header-anchor" href="#调用服务器" aria-label="Permalink to &quot;调用服务器&quot;">​</a></h2><p>要使用带有 MCP 服务器的Messages API，您需要安装Anthropic Python SDK(不包括在 FastMCP 上):</p><details class="mcp-en"><summary>英文对照</summary><p>To use the Messages API with MCP servers, you&#39;ll need to install the Anthropic Python SDK (not included with FastMCP):</p></details><p><code>bash</code></p><pre><code>pip install anthropic</code></pre><p>还需要用Anthropic认证。 您可以设置环境变量 <code>ANTHROPIC_API_KEY</code> 来完成此任务。 查阅 Anthropic SDK文件以获取更多信息。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll also need to authenticate with Anthropic. You can do this by setting the <code>ANTHROPIC_API_KEY</code> environment variable. Consult the Anthropic SDK documentation for more information.</p></details><p><code>bash</code></p><pre><code>export ANTHROPIC_API_KEY=&quot;your-api-key&quot;</code></pre><p>以下是如何从 Python 调用您的服务器的例子。 注意您需要用您服务器的实际 URL 替换 <code>https://your-server-url.com</code> 。 此外，我们使用 <code>/mcp</code> 作为终点，因为我们部署了一条带有默认路径的可流-HTTP服务器;如果您定制了您的服务器的部署，您可能需要使用不同的终点。</p><details class="mcp-en"><summary>英文对照</summary><p>Here is an example of how to call your server from Python. Note that you&#39;ll need to replace <code>https://your-server-url.com</code> with the actual URL of your server. In addition, we use <code>/mcp</code> as the endpoint because we deployed a streamable-HTTP server with the default path; you may need to use a different endpoint if you customized your server&#39;s deployment.</p></details><p>连接器在β，所以调用通过 <code>client.beta.messages</code> 与 <code>mcp-client-2025-11-20</code> 旗。 <code>mcp_servers</code> 每一个条目还需要一个匹配的 <code>mcp_toolset</code> 条目在 <code>tools</code> 中以名称引用它;在没有工具集的情况下声明服务器被拒绝为验证错误。</p><details class="mcp-en"><summary>英文对照</summary><p>The connector is in beta, so the call goes through <code>client.beta.messages</code> with the <code>mcp-client-2025-11-20</code> flag. Each entry in <code>mcp_servers</code> also needs a matching <code>mcp_toolset</code> entry in <code>tools</code> that references it by name; declaring the server without the toolset is rejected as a validation error.</p></details><p><code>python</code></p><pre><code>import anthropic
from rich import print

# Your server URL (replace with your actual URL)
url = &#39;https://your-server-url.com&#39;

client = anthropic.Anthropic()

response = client.beta.messages.create(
    model=&quot;claude-sonnet-5&quot;,
    max_tokens=1000,
    betas=[&quot;mcp-client-2025-11-20&quot;],
    messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: &quot;Roll a few dice!&quot;}],
    mcp_servers=[
        {
            &quot;type&quot;: &quot;url&quot;,
            &quot;url&quot;: f&quot;{url}/mcp&quot;,
            &quot;name&quot;: &quot;dice-server&quot;,
        }
    ],
    tools=[{&quot;type&quot;: &quot;mcp_toolset&quot;, &quot;mcp_server_name&quot;: &quot;dice-server&quot;}],
)

print(response.content)</code></pre><p>如果您运行此代码，您将会看到类似以下输出：</p><details class="mcp-en"><summary>英文对照</summary><p>If you run this code, you&#39;ll see something like the following output:</p></details><p><code>text</code></p><pre><code>I&#39;ll roll some dice for you! Let me use the dice rolling tool.

I rolled 3 dice and got: 4, 2, 6

The results were 4, 2, and 6. Would you like me to roll again or roll a different number of dice?</code></pre><h2 id="身份认证" tabindex="-1">身份认证 <a class="header-anchor" href="#身份认证" aria-label="Permalink to &quot;身份认证&quot;">​</a></h2><p><strong>引入版本</strong>　2.6.0</p><p>MCP 连接器通过授权符支持 OAuth 认证，这意味着您可以在仍然允许Anthropic访问时，保护您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP connector supports OAuth authentication through authorization tokens, which means you can secure your server while still allowing Anthropic to access it.</p></details><h3 id="服务器认证" tabindex="-1">服务器认证 <a class="header-anchor" href="#服务器认证" aria-label="Permalink to &quot;服务器认证&quot;">​</a></h3><p>向服务器添加认证的最简单方式是使用无记名符号方案。</p><details class="mcp-en"><summary>英文对照</summary><p>The simplest way to add authentication to the server is to use a bearer token scheme.</p></details><p>例如，我们将用 FastMCP 的 <code>RSAKeyPair</code> 实用技术迅速生成自己的代币，但这可能不适合生产使用。 更多详情请参见完整的服务器侧Token验证文档。</p><details class="mcp-en"><summary>英文对照</summary><p>For this example, we&#39;ll quickly generate our own tokens with FastMCP&#39;s <code>RSAKeyPair</code> utility, but this may not be appropriate for production use. For more details, see the complete server-side Token Verification documentation.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/token-verification.html">验证令牌</a></p><p>我们首先创建RSA密钥对，以签名和验证器号。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll start by creating an RSA key pair to sign and verify tokens.</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.jwt import RSAKeyPair

key_pair = RSAKeyPair.generate()
access_token = key_pair.create_token(audience=&quot;dice-server&quot;)</code></pre><p><strong>警告</strong></p><p>FastMCP &#39;s <code>RSAKeyPair</code> 的效用只用于开发和测试。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP&#39;s <code>RSAKeyPair</code> utility is for development and testing only.</p></details><p>接下来，我们将创建一个 <code>JWTVerifier</code> 来认证服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Next, we&#39;ll create a <code>JWTVerifier</code> to authenticate the server.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import JWTVerifier

auth = JWTVerifier(
    public_key=key_pair.public_key,
    audience=&quot;dice-server&quot;,
)

mcp = FastMCP(name=&quot;Dice Roller&quot;, auth=auth)</code></pre><p>以下是一个完整的示例，您可以复制/ 粘贴。 为了简单起见，也为了这个例子的目的，它会将符文打印到控制台上。 生产时不要这样做!</p><details class="mcp-en"><summary>英文对照</summary><p>Here is a complete example that you can copy/paste. For simplicity and the purposes of this example only, it will print the token to the console. Do NOT do this in production!</p></details><p><code>python server.py expandable</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth import JWTVerifier
from fastmcp.server.auth.providers.jwt import RSAKeyPair
import random

key_pair = RSAKeyPair.generate()
access_token = key_pair.create_token(audience=&quot;dice-server&quot;)

auth = JWTVerifier(
    public_key=key_pair.public_key,
    audience=&quot;dice-server&quot;,
)

mcp = FastMCP(name=&quot;Dice Roller&quot;, auth=auth)

@mcp.tool
def roll_dice(n_dice: int) -&gt; list[int]:
    &quot;&quot;&quot;Roll \`n_dice\` 6-sided dice and return the results.&quot;&quot;&quot;
    return [random.randint(1, 6) for _ in range(n_dice)]

if __name__ == &quot;__main__&quot;:
    print(f&quot;\\n---\\n\\n🔑 Dice Roller access token:\\n\\n{access_token}\\n\\n---\\n&quot;)
    mcp.run(transport=&quot;http&quot;, port=8000)</code></pre><h3 id="客户端认证" tabindex="-1">客户端认证 <a class="header-anchor" href="#客户端认证" aria-label="Permalink to &quot;客户端认证&quot;">​</a></h3><p>如果你试图用我们之前写的相同的Anthropic代码给认证的服务器打调用，你会发现一个错误，表明服务器拒绝了请求，因为它没有认证。</p><details class="mcp-en"><summary>英文对照</summary><p>If you try to call the authenticated server with the same Anthropic code we wrote earlier, you&#39;ll get an error indicating that the server rejected the request because it&#39;s not authenticated.</p></details><p><code>text</code></p><pre><code>Error code: 400 - {
    &quot;type&quot;: &quot;error&quot;, 
    &quot;error&quot;: {
        &quot;type&quot;: &quot;invalid_request_error&quot;, 
        &quot;message&quot;: &quot;MCP server &#39;dice-server&#39; requires authentication. Please provide an authorization_token.&quot;,
    },
}</code></pre><p>要认证客户端，您可以在您的 MCP 服务器配置中使用 <code>authorization_token</code> 参数通过此符：</p><details class="mcp-en"><summary>英文对照</summary><p>To authenticate the client, you can pass the token using the <code>authorization_token</code> parameter in your MCP server configuration:</p></details><p><code>python</code></p><pre><code>import anthropic
from rich import print

# Your server URL (replace with your actual URL)
url = &#39;https://your-server-url.com&#39;

# Your access token (replace with your actual token)
access_token = &#39;your-access-token&#39;

client = anthropic.Anthropic()

response = client.beta.messages.create(
    model=&quot;claude-sonnet-5&quot;,
    max_tokens=1000,
    betas=[&quot;mcp-client-2025-11-20&quot;],
    messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: &quot;Roll a few dice!&quot;}],
    mcp_servers=[
        {
            &quot;type&quot;: &quot;url&quot;,
            &quot;url&quot;: f&quot;{url}/mcp&quot;,
            &quot;name&quot;: &quot;dice-server&quot;,
            &quot;authorization_token&quot;: access_token
        }
    ],
    tools=[{&quot;type&quot;: &quot;mcp_toolset&quot;, &quot;mcp_server_name&quot;: &quot;dice-server&quot;}],
)

print(response.content)</code></pre><p>你现在应该看看骰子滚的结果在输出。</p><details class="mcp-en"><summary>英文对照</summary><p>You should now see the dice roll results in the output.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,88)])])}const h=t(n,[["render",s]]);export{m as __pageData,h as default};
