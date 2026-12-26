import{_ as t,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const i=JSON.parse('{"title":"将提示模板转为工具","description":"","frontmatter":{"title":"将提示模板转为工具","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/transforms/prompts-as-tools.md","filePath":"mcp/fastmcp/servers/transforms/prompts-as-tools.md"}'),r={name:"mcp/fastmcp/servers/transforms/prompts-as-tools.md"};function p(n,e,c,m,d,l){return o(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="将提示模板转为工具" tabindex="-1">将提示模板转为工具 <a class="header-anchor" href="#将提示模板转为工具" aria-label="Permalink to &quot;将提示模板转为工具&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/transforms/prompts-as-tools.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/transforms/prompts-as-tools" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>向只使用工具的客户端发布提示</p><details class="mcp-en"><summary>英文对照</summary><p>Expose prompts to tool-only clients</p></details><p><strong>引入版本</strong>　3.0.0</p><p>有的 MCP 客户端只支持工具。 他们不能直接列出或得到提示，因为他们缺乏即时协议支持。 <code>PromptsAsTools</code> 通过生成工具来弥补这一缺口，这些工具提供了访问您服务器的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>Some MCP clients only support tools. They cannot list or get prompts directly because they lack prompt protocol support. The <code>PromptsAsTools</code> transform bridges this gap by generating tools that provide access to your server&#39;s prompts.</p></details><p>当您在服务器上添加 <code>PromptsAsTools</code> 时，它会创建客户端可以调用的两个工具，而不是使用即时协议：</p><details class="mcp-en"><summary>英文对照</summary><p>When you add <code>PromptsAsTools</code> to a server, it creates two tools that clients can call instead of using the prompt protocol:</p></details><p>- <code>list_prompts</code> 返回 JSON 描述所有可用的提示及其参数</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>list_prompts</code> returns JSON describing all available prompts and their arguments</p></details><p>- <code>get_prompt</code> 提供具体理由，以具体提示</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>get_prompt</code> renders a specific prompt with provided arguments</p></details><p>这意味着任何可以调用工具的客户端现在都可以访问提示，即使客户端没有本地的即时支持。</p><details class="mcp-en"><summary>英文对照</summary><p>This means any client that can call tools can now access prompts, even if the client has no native prompt support.</p></details><h2 id="基本用法" tabindex="-1">基本用法 <a class="header-anchor" href="#基本用法" aria-label="Permalink to &quot;基本用法&quot;">​</a></h2><p>将您的 FastMCP 服务器在添加变换时传递到 <code>PromptsAsTools</code> . 运行时通过服务器生成的工具路由，指所有服务器中间软件——认证，能见度，速率限制——自动适用于即时操作，与直接 <code>prompts/get</code> 调用完全一样。</p><details class="mcp-en"><summary>英文对照</summary><p>Pass your FastMCP server to <code>PromptsAsTools</code> when adding the transform. The generated tools route through the server at runtime, which means all server middleware — auth, visibility, rate limiting — applies to prompt operations automatically, exactly as it would for direct <code>prompts/get</code> calls.</p></details><p><strong>说明</strong></p><p><code>PromptsAsTools</code> (和 <code>ResourcesAsTools</code> ) 应用到一个 FastMCP 服务器实例，而不是原始的提供方。 生成的工具在运行时会召回服务器的中件链，因此它们需要一台服务器来通过。 如果您想要只公开一个子集的提示，请为这些提示创建一个专用的 FastMCP 服务器，并应用到那里转换。</p><details class="mcp-en"><summary>英文对照</summary><p><code>PromptsAsTools</code> (and <code>ResourcesAsTools</code>) should be applied to a FastMCP server instance, not a raw Provider. The generated tools call back into the server&#39;s middleware chain at runtime, so they need a server to route through. If you want to expose only a subset of prompts, create a dedicated FastMCP server for those prompts and apply the transform there.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.transforms import PromptsAsTools

mcp = FastMCP(&quot;My Server&quot;)

@mcp.prompt
def analyze_code(code: str, language: str = &quot;python&quot;) -&gt; str:
    &quot;&quot;&quot;Analyze code for potential issues.&quot;&quot;&quot;
    return f&quot;Analyze this {language} code:\\n{code}&quot;

@mcp.prompt
def explain_concept(concept: str) -&gt; str:
    &quot;&quot;&quot;Explain a programming concept.&quot;&quot;&quot;
    return f&quot;Explain: {concept}&quot;

# Add the transform - creates list_prompts and get_prompt tools
mcp.add_transform(PromptsAsTools(mcp))</code></pre><p>客户端现在可以直接看到您定义的工具，加上 <code>list_prompts</code> 和 <code>get_prompt</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Clients now see the tools you defined directly, plus <code>list_prompts</code> and <code>get_prompt</code>.</p></details><h2 id="列出提示模板" tabindex="-1">列出提示模板 <a class="header-anchor" href="#列出提示模板" aria-label="Permalink to &quot;列出提示模板&quot;">​</a></h2><p><code>list_prompts</code> 工具返回每个提示的JSON带有元数据，包括它的参数。 当一个提示有多个版本时，只列出最高版本。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>list_prompts</code> tool returns JSON with metadata for each prompt, including its arguments. When a prompt has several versions, only the highest version is listed.</p></details><p><code>python</code></p><pre><code>import json

from fastmcp import Client

async with Client(mcp) as client:
    result = await client.call_tool(&quot;list_prompts&quot;, {})
    prompts = json.loads(result.data)

# [
#   {
#     &quot;name&quot;: &quot;analyze_code&quot;,
#     &quot;description&quot;: &quot;Analyze code for potential issues.&quot;,
#     &quot;arguments&quot;: [
#       {&quot;name&quot;: &quot;code&quot;, &quot;description&quot;: null, &quot;required&quot;: true},
#       {&quot;name&quot;: &quot;language&quot;, &quot;description&quot;: null, &quot;required&quot;: false}
#     ]
#   },
#   {
#     &quot;name&quot;: &quot;explain_concept&quot;,
#     &quot;description&quot;: &quot;Explain a programming concept.&quot;,
#     &quot;arguments&quot;: [
#       {&quot;name&quot;: &quot;concept&quot;, &quot;description&quot;: null, &quot;required&quot;: true}
#     ]
#   }
# ]</code></pre><p>每项论点包括：</p><details class="mcp-en"><summary>英文对照</summary><p>Each argument includes:</p></details><p>- <code>name</code> :参数名</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>name</code>: The argument name</p></details><p>- <code>description</code> :从类型提示或docstrings中可选描述</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>description</code>: Optional description from type hints or docstrings</p></details><p>- <code>required</code> :是否必须提供论据</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>required</code>: Whether the argument must be provided</p></details><h2 id="获取提示" tabindex="-1">获取提示 <a class="header-anchor" href="#获取提示" aria-label="Permalink to &quot;获取提示&quot;">​</a></h2><p><code>get_prompt</code> 工具接受一个即时名称和可选参数dict. 它以消息阵列返回作为 JSON 的已发送的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>get_prompt</code> tool accepts a prompt name and optional arguments dict. It returns the rendered prompt as JSON with a messages array.</p></details><p><code>python</code></p><pre><code>import json

from fastmcp import Client

async with Client(mcp) as client:
    result = await client.call_tool(
        &quot;get_prompt&quot;,
        {
            &quot;name&quot;: &quot;analyze_code&quot;,
            &quot;arguments&quot;: {&quot;code&quot;: &quot;x = 1\\nprint(x)&quot;, &quot;language&quot;: &quot;python&quot;},
        },
    )
    response = json.loads(result.data)

# {
#   &quot;messages&quot;: [
#     {
#       &quot;role&quot;: &quot;user&quot;,
#       &quot;content&quot;: &quot;Analyze this python code:\\nx = 1\\nprint(x)&quot;
#     }
#   ]
# }</code></pre><p>如果一个提示没有参数，您可以省略 <code>arguments</code> 字段或通过空的字节：</p><details class="mcp-en"><summary>英文对照</summary><p>If a prompt has no arguments, you can omit the <code>arguments</code> field or pass an empty dict:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client

async with Client(mcp) as client:
    result = await client.call_tool(&quot;get_prompt&quot;, {&quot;name&quot;: &quot;simple_prompt&quot;})</code></pre><h2 id="消息格式" tabindex="-1">消息格式 <a class="header-anchor" href="#消息格式" aria-label="Permalink to &quot;消息格式&quot;">​</a></h2><p>已渲染的提示按快速顺序返回消息数组。 每项信息包括：</p><details class="mcp-en"><summary>英文对照</summary><p>Rendered prompts return a messages array in prompt order. Each message includes:</p></details><p>- <code>role</code> :信息角色( <code>&quot;user&quot;</code> 或 <code>&quot;assistant&quot;</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>role</code>: The message role (<code>&quot;user&quot;</code> or <code>&quot;assistant&quot;</code>)</p></details><p>- <code>content</code> :消息文本作为字符串，或者，对于图像或嵌入式资源等非文本内容， MCP 内容对象被串装为JSON</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>content</code>: The message text as a string, or, for non-text content such as images or embedded resources, the MCP content object serialized as JSON</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,57)])])}const q=t(r,[["render",p]]);export{i as __pageData,q as default};
