import{_ as t,o,c as r,a2 as a}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"OpenAI API 集成","description":"","frontmatter":{"title":"OpenAI API 集成","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/integrations/openai.md","filePath":"mcp/fastmcp/integrations/openai.md"}'),s={name:"mcp/fastmcp/integrations/openai.md"};function n(p,e,i,c,u,l){return o(),r("div",null,[...e[0]||(e[0]=[a(`<h1 id="openai-api-集成" tabindex="-1">OpenAI API 集成 <a class="header-anchor" href="#openai-api-集成" aria-label="Permalink to &quot;OpenAI API 集成&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/openai.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/integrations/openai" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>连接 FastMCP 服务器到 OpenAI API</p><details class="mcp-en"><summary>英文对照</summary><p>Connect FastMCP servers to the OpenAI API</p></details><h2 id="答复-api" tabindex="-1">答复 API <a class="header-anchor" href="#答复-api" aria-label="Permalink to &quot;答复 API&quot;">​</a></h2><p>OpenAI的Resolution API支持 MCP 服务器作为远程工具源，允许您以自定义功能扩展AI能力。</p><details class="mcp-en"><summary>英文对照</summary><p>OpenAI&#39;s Responses API supports MCP servers as remote tool sources, allowing you to extend AI capabilities with custom functions.</p></details><p><a href="https://platform.openai.com/docs/api-reference/responses" target="_blank" rel="noreferrer">Responses API</a> · <a href="https://platform.openai.com/docs/guides/tools-remote-mcp" target="_blank" rel="noreferrer">MCP servers</a></p><p><strong>说明</strong></p><p>API响应是OpenAI的Chat补全和Appers API的区别API，它们不支持 MCP 服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>The Responses API is a distinct API from OpenAI&#39;s Chat Completions and Assistants APIs, which do not support MCP servers.</p></details><p><strong>提示</strong></p><p>目前，Resolution API只访问来自 MCP 服务器的工具——它询问 <code>list_tools</code> 端点，并将这些功能暴露给AI代理。 其他 MCP 的特征如资源和提示目前不支持。</p><details class="mcp-en"><summary>英文对照</summary><p>Currently, the Responses API only accesses tools from MCP servers—it queries the <code>list_tools</code> endpoint and exposes those functions to the AI agent. Other MCP features like resources and prompts are not currently supported.</p></details><h3 id="创建服务器" tabindex="-1">创建服务器 <a class="header-anchor" href="#创建服务器" aria-label="Permalink to &quot;创建服务器&quot;">​</a></h3><p>首先，创建一个 FastMCP 服务器，配备您想要公开的工具。 举个例子，我们将创建一个服务器，有一个单一的工具来掷骰子。</p><details class="mcp-en"><summary>英文对照</summary><p>First, create a FastMCP server with the tools you want to expose. For this example, we&#39;ll create a server with a single tool that rolls dice.</p></details><p><code>python server.py</code></p><pre><code>import random
from fastmcp import FastMCP

mcp = FastMCP(name=&quot;Dice Roller&quot;)

@mcp.tool
def roll_dice(n_dice: int) -&gt; list[int]:
    &quot;&quot;&quot;Roll \`n_dice\` 6-sided dice and return the results.&quot;&quot;&quot;
    return [random.randint(1, 6) for _ in range(n_dice)]

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;, port=8000)</code></pre><h3 id="部署服务器" tabindex="-1">部署服务器 <a class="header-anchor" href="#部署服务器" aria-label="Permalink to &quot;部署服务器&quot;">​</a></h3><p>您的服务器必须被部署到一个公共 URL 上，以便 OpenAI 访问它。</p><details class="mcp-en"><summary>英文对照</summary><p>Your server must be deployed to a public URL in order for OpenAI to access it.</p></details><p>开发时，可以使用诸如 <code>ngrok</code> 之类的工具，暂时将本地运行的服务器提供到互联网上。 我们将为此例子(你可能需要安装 <code>ngrok</code> 并创建一个免费的账户)而这样做，但你可以使用任何其他方法来部署你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>For development, you can use tools like <code>ngrok</code> to temporarily expose a locally-running server to the internet. We&#39;ll do that for this example (you may need to install <code>ngrok</code> and create a free account), but you can use any other method to deploy your server.</p></details><p>假设您将上面的代码保存为 <code>server.py</code> ，您可以在两个独立的终端中运行以下两个命令，以部署您的服务器并将其公开于互联网：</p><details class="mcp-en"><summary>英文对照</summary><p>Assuming you saved the above code as <code>server.py</code>, you can run the following two commands in two separate terminals to deploy your server and expose it to the internet:</p></details><p><code>bash FastMCP server</code></p><pre><code>python server.py</code></pre><p><code>bash ngrok</code></p><pre><code>ngrok http 8000</code></pre><p><strong>警告</strong></p><p>这让你的未经认证的服务器暴露在互联网上。 只有在安全的环境中运行这个命令如果你了解风险。</p><details class="mcp-en"><summary>英文对照</summary><p>This exposes your unauthenticated server to the internet. Only run this command in a safe environment if you understand the risks.</p></details><h3 id="调用服务器" tabindex="-1">调用服务器 <a class="header-anchor" href="#调用服务器" aria-label="Permalink to &quot;调用服务器&quot;">​</a></h3><p>要使用响应API，您需要安装 OpenAI Python SDK(不包括在 FastMCP ):</p><details class="mcp-en"><summary>英文对照</summary><p>To use the Responses API, you&#39;ll need to install the OpenAI Python SDK (not included with FastMCP):</p></details><p><code>bash</code></p><pre><code>pip install openai</code></pre><p>还需要认证OpenAI. 您可以设置环境变量 <code>OPENAI_API_KEY</code> 来完成此任务。 咨询 OpenAI SDK 文档以获取更多信息。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll also need to authenticate with OpenAI. You can do this by setting the <code>OPENAI_API_KEY</code> environment variable. Consult the OpenAI SDK documentation for more information.</p></details><p><code>bash</code></p><pre><code>export OPENAI_API_KEY=&quot;your-api-key&quot;</code></pre><p>以下是如何从 Python 调用您的服务器的例子。 注意您需要用您服务器的实际 URL 替换 <code>https://your-server-url.com</code> 。 此外，我们使用 <code>/mcp</code> 作为终点，因为我们部署了一条带有默认路径的可流-HTTP服务器;如果您定制了您的服务器的部署，您可能需要使用不同的终点。</p><details class="mcp-en"><summary>英文对照</summary><p>Here is an example of how to call your server from Python. Note that you&#39;ll need to replace <code>https://your-server-url.com</code> with the actual URL of your server. In addition, we use <code>/mcp</code> as the endpoint because we deployed a streamable-HTTP server with the default path; you may need to use a different endpoint if you customized your server&#39;s deployment.</p></details><p><code>python</code></p><pre><code>from openai import OpenAI

# Your server URL (replace with your actual URL)
url = &#39;https://your-server-url.com&#39;

client = OpenAI()

resp = client.responses.create(
    model=&quot;gpt-4.1&quot;,
    tools=[
        {
            &quot;type&quot;: &quot;mcp&quot;,
            &quot;server_label&quot;: &quot;dice_server&quot;,
            &quot;server_url&quot;: f&quot;{url}/mcp&quot;,
            &quot;require_approval&quot;: &quot;never&quot;,
        },
    ],
    input=&quot;Roll a few dice!&quot;,
)

print(resp.output_text)</code></pre><p>如果您运行此代码，您将会看到类似以下输出：</p><details class="mcp-en"><summary>英文对照</summary><p>If you run this code, you&#39;ll see something like the following output:</p></details><p><code>text</code></p><pre><code>You rolled 3 dice and got the following results: 6, 4, and 2!</code></pre><h3 id="身份认证" tabindex="-1">身份认证 <a class="header-anchor" href="#身份认证" aria-label="Permalink to &quot;身份认证&quot;">​</a></h3><p><strong>引入版本</strong>　2.6.0</p><p>API响应可以包含请求头来认证请求，这意味着您不必担心您的服务器是否公开访问。</p><details class="mcp-en"><summary>英文对照</summary><p>The Responses API can include headers to authenticate the request, which means you don&#39;t have to worry about your server being publicly accessible.</p></details><h4 id="服务器认证" tabindex="-1">服务器认证 <a class="header-anchor" href="#服务器认证" aria-label="Permalink to &quot;服务器认证&quot;">​</a></h4><p>向服务器添加认证的最简单方式是使用无记名符号方案。</p><details class="mcp-en"><summary>英文对照</summary><p>The simplest way to add authentication to the server is to use a bearer token scheme.</p></details><p>例如，我们将用 FastMCP 的 <code>RSAKeyPair</code> 实用技术迅速生成自己的代币，但这可能不适合生产使用。 更多详情请参见完整的服务器侧Token验证文档。</p><details class="mcp-en"><summary>英文对照</summary><p>For this example, we&#39;ll quickly generate our own tokens with FastMCP&#39;s <code>RSAKeyPair</code> utility, but this may not be appropriate for production use. For more details, see the complete server-side Token Verification documentation.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/token-verification.html">验证令牌</a></p><p>我们首先创建RSA密钥对，以签名和验证器号。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll start by creating an RSA key pair to sign and verify tokens.</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.jwt import RSAKeyPair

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
    mcp.run(transport=&quot;http&quot;, port=8000)</code></pre><h4 id="客户端认证" tabindex="-1">客户端认证 <a class="header-anchor" href="#客户端认证" aria-label="Permalink to &quot;客户端认证&quot;">​</a></h4><p>如果你试图用我们之前写的相同的OpenAI代码给认证服务器打调用，你会遇到这样的错误：</p><details class="mcp-en"><summary>英文对照</summary><p>If you try to call the authenticated server with the same OpenAI code we wrote earlier, you&#39;ll get an error like this:</p></details><p><code>text</code></p><pre><code>APIStatusError: Error code: 424 - {
    &quot;error&quot;: {
        &quot;message&quot;: &quot;Error retrieving tool list from MCP server: &#39;dice_server&#39;. Http status code: 401 (Unauthorized)&quot;,
        &quot;type&quot;: &quot;external_connector_error&quot;,
        &quot;param&quot;: &quot;tools&quot;,
        &quot;code&quot;: &quot;http_error&quot;
    }
}</code></pre><p>如预期，服务器正因未认证而拒绝请求。</p><details class="mcp-en"><summary>英文对照</summary><p>As expected, the server is rejecting the request because it&#39;s not authenticated.</p></details><p>要认证客户端，您可以在 <code>Authorization</code> 标题中通过 <code>Bearer</code> 方案：</p><details class="mcp-en"><summary>英文对照</summary><p>To authenticate the client, you can pass the token in the <code>Authorization</code> header with the <code>Bearer</code> scheme:</p></details><p><code>python</code></p><pre><code>from openai import OpenAI

# Your server URL (replace with your actual URL)
url = &#39;https://your-server-url.com&#39;

# Your access token (replace with your actual token)
access_token = &#39;your-access-token&#39;

client = OpenAI()

resp = client.responses.create(
    model=&quot;gpt-4.1&quot;,
    tools=[
        {
            &quot;type&quot;: &quot;mcp&quot;,
            &quot;server_label&quot;: &quot;dice_server&quot;,
            &quot;server_url&quot;: f&quot;{url}/mcp&quot;,
            &quot;require_approval&quot;: &quot;never&quot;,
            &quot;headers&quot;: {
                &quot;Authorization&quot;: f&quot;Bearer {access_token}&quot;
            }
        },
    ],
    input=&quot;Roll a few dice!&quot;,
)

print(resp.output_text)</code></pre><p>你现在应该看看骰子滚的结果在输出。</p><details class="mcp-en"><summary>英文对照</summary><p>You should now see the dice roll results in the output.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,91)])])}const h=t(s,[["render",n]]);export{m as __pageData,h as default};
