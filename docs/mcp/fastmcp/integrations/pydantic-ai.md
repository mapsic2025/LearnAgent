---
title: "Pydantic AI 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Pydantic AI 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/pydantic-ai.mdx) · [中文站对照](https://fastmcp.cn/integrations/pydantic-ai)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>连接 FastMCP 服务器到 Pydantic 带有 MCPToolset 的AI 代理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Connect FastMCP servers to Pydantic AI agents with MCPToolset</p></details>

<p v-pre>Pydantic AI的 <code>MCPToolset</code> 是建立在 FastMCP 客户端上，因此一个代理可以使用任何 MCP 服务器来覆盖任何 FastMCP 传输。 其中包括工具、资源、提示和诱导。 本页展示了如何在一个 FastMCP 服务器上指向它;对于完整的API，参见 Pydantic AI docs.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pydantic AI's <code>MCPToolset</code> is built on the FastMCP Client, so an agent can use any MCP server over any FastMCP transport. It covers tools, resources, prompts, and elicitation. This page shows how to point it at a FastMCP server; for the full API, see the Pydantic AI docs.</p></details>

[Pydantic AI](https://pydantic.dev/docs/ai/) · [MCPToolset](https://pydantic.dev/docs/ai/mcp/client/) · [FastMCP 客户端](/mcp/fastmcp/clients/client) · [客户端传输方式](/mcp/fastmcp/clients/transports) · [Pydantic AI docs](https://pydantic.dev/docs/ai/mcp/client/)

## 安装

`bash`

<pre v-pre><code>pip install "pydantic-ai-slim[mcp]&gt;=2.45"</code></pre>

<p v-pre><code>mcp</code> 额外安装客户端仅 <code>fastmcp-slim[client]</code> . 如果同一环境也运行着一个 FastMCP 服务器，则添加 <code>fastmcp</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>mcp</code> extra installs the client-only <code>fastmcp-slim[client]</code>. Add <code>fastmcp</code> if the same environment also runs a FastMCP server.</p></details>

**说明**

<p v-pre>与 FastMCP 4，使用 <code>pydantic-ai-slim</code> 2.45或更新。 发布2.32至2.44导入 <code>httpx</code> 而不依赖于它， FastMCP 4不再安装 <code>httpx</code> ，因此 <code>import pydantic_ai.mcp</code> 失效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With FastMCP 4, use <code>pydantic-ai-slim</code> 2.45 or newer. Releases 2.32 through 2.44 import <code>httpx</code> without depending on it, and FastMCP 4 no longer installs <code>httpx</code>, so <code>import pydantic_ai.mcp</code> fails.</p></details>

## 创建服务器

`python server.py`

<pre v-pre><code>import random&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="Dice Roller")&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

## 连接代理

<p v-pre>传球 <code>MCPToolset</code> 任何东西 FastMCP 客户接受。 它推断传输方式与客户一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass <code>MCPToolset</code> anything the FastMCP Client accepts. It infers the transport the same way the client does.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from pydantic_ai import Agent&#10;from pydantic_ai.mcp import MCPToolset&#10;&#10;from server import mcp&#10;&#10;in_memory = MCPToolset(mcp)  # a FastMCP instance in the same process&#10;http = MCPToolset("http://localhost:8000/mcp")  # Streamable HTTP; a /sse URL uses SSE&#10;stdio = MCPToolset(Path("server.py"))  # launches the script over STDIO&#10;&#10;agent = Agent("openai:gpt-5", toolsets=[http])&#10;result = agent.run_sync("Roll 3 dice!")</code></pre>

<p v-pre>通过一个 FastMCP 传输，如 <code>StdioTransport</code> 用于控制命令，参数，或环境，或配置的 <code>fastmcp.Client</code> 用于全控。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass a FastMCP transport such as <code>StdioTransport</code> for control over the command, arguments, or environment, or a configured <code>fastmcp.Client</code> for full control.</p></details>

[客户端传输方式](/mcp/fastmcp/clients/transports)

## 身份认证

<p v-pre>持证人，通过 <code>headers</code> . OAuth ，通过 <code>auth="oauth"</code> 或自行建造 <code>Client</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a bearer token, pass <code>headers</code>. For OAuth, pass <code>auth="oauth"</code> or build the <code>Client</code> yourself.</p></details>

[OAuth 认证](/mcp/fastmcp/clients/auth/oauth)

`python`

<pre v-pre><code>from pydantic_ai.mcp import MCPToolset&#10;&#10;toolset = MCPToolset(&#10;    "https://your-server-url.com/mcp",&#10;    headers={"Authorization": "Bearer your-access-token"},&#10;)</code></pre>

<p v-pre>关于服务器侧符号验证，请参见Token验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For server-side token verification, see Token Verification.</p></details>

[验证令牌](/mcp/fastmcp/servers/auth/token-verification)

## 多个服务器

<p v-pre><code>load_mcp_toolsets</code> 读取一个 MCP 配置文件，并返回每个服务器一个工具集。 工具名前缀为服务器的密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>load_mcp_toolsets</code> reads an MCP configuration file and returns one toolset per server. Tool names are prefixed with the server's key.</p></details>

[MCP JSON Configuration 集成](/mcp/fastmcp/integrations/mcp-json-configuration)

`json mcp_config.json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "dice": {"command": "python", "args": ["server.py"]},&#10;    "weather": {"url": "https://weather.example.com/mcp"}&#10;  }&#10;}</code></pre>

`python`

<pre v-pre><code>from pydantic_ai import Agent&#10;from pydantic_ai.mcp import load_mcp_toolsets&#10;&#10;agent = Agent("openai:gpt-5", toolsets=load_mcp_toolsets("mcp_config.json"))</code></pre>

## 征询用户输入

<p v-pre>通过一个 <code>elicitation_handler</code> 来回答服务器的诱导请求。 它的签名与 FastMCP 客户端的引源处理器相同。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass an <code>elicitation_handler</code> to answer a server's elicitation requests. It has the same signature as the FastMCP Client's elicitation handler.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation) · [征询用户输入](/mcp/fastmcp/clients/elicitation)

`python`

<pre v-pre><code>from pydantic_ai.mcp import MCPToolset&#10;&#10;&#10;async def approve(message, response_type, params, context):&#10;    return {"approved": True}&#10;&#10;toolset = MCPToolset("http://localhost:8000/mcp", elicitation_handler=approve)</code></pre>

<p v-pre>在 2026-07-28 连接上， Pydantic AI可能会警告说， <code>elicitation_handler</code> 永远不会被调用。 FastMCP 客户端仍称其为输入要求的结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On 2026-07-28 connections, Pydantic AI may warn that <code>elicitation_handler</code> will never be called. The FastMCP Client still calls it for input-required results.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
