import{_ as t,o as a,c as o,a2 as s}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"征询用户输入","description":"","frontmatter":{"title":"征询用户输入","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/clients/elicitation.md","filePath":"mcp/fastmcp/clients/elicitation.md"}'),n={name:"mcp/fastmcp/clients/elicitation.md"};function r(c,e,i,p,d,l){return a(),o("div",null,[...e[0]||(e[0]=[s(`<h1 id="征询用户输入" tabindex="-1">征询用户输入 <a class="header-anchor" href="#征询用户输入" aria-label="Permalink to &quot;征询用户输入&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/elicitation.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/clients/elicitation" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>处理服务器对结构化用户输入的请求。</p><details class="mcp-en"><summary>英文对照</summary><p>Handle server requests for structured user input.</p></details><p><strong>引入版本</strong>　2.10.0</p><p>当您需要响应服务器在工具执行中对用户输入的请求时，使用此选项。</p><details class="mcp-en"><summary>英文对照</summary><p>Use this when you need to respond to server requests for user input during tool execution.</p></details><p>Eligaration允许 MCP 服务器在操作期间请求用户提供结构化输入。 服务器可以交互要求缺失参数，要求澄清，或者收集额外的上下文，而不是要求所有输入都提前提供。</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation allows MCP servers to request structured input from users during operations. Instead of requiring all inputs upfront, servers can interactively ask for missing parameters, request clarification, or gather additional context.</p></details><p><strong>说明</strong></p><p>这些段落显示服务器启动的流程，握手时代的协议使用该流程。 <code>2026-07-28</code> 服务器通过返回请求来询问——参见输入必需的回合。 1 <code>elicitation_handler</code> 两者都服务，因此pin以下的例子 <code>mode=&quot;legacy&quot;</code> 只用于锻炼推力形式。</p><details class="mcp-en"><summary>英文对照</summary><p>These sections show the server-initiated flow, which the handshake-era protocol uses. On <code>2026-07-28</code> the server asks by returning a request instead — see input-required rounds. One <code>elicitation_handler</code> serves both, so the examples below pin <code>mode=&quot;legacy&quot;</code> only to exercise the pushed form.</p></details><h2 id="处理器模板" tabindex="-1">处理器模板 <a class="header-anchor" href="#处理器模板" aria-label="Permalink to &quot;处理器模板&quot;">​</a></h2><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp import Client
from fastmcp.client.elicitation import ElicitResult, ElicitRequestParams, RequestContext

async def elicitation_handler(
    message: str,
    response_type: type | None,
    params: ElicitRequestParams,
    context: RequestContext
) -&gt; ElicitResult | object:
    &quot;&quot;&quot;
    Handle server requests for user input.

    Args:
        message: The prompt to display to the user
        response_type: Python dataclass type for form responses (None for URL requests or empty schemas)
        params: Original MCP elicitation parameters
        context: Request context with metadata

    Returns:
        - Data directly (implicitly accepts the elicitation)
        - ElicitResult for explicit control over the action
    &quot;&quot;&quot;
    # Present the message and collect input
    user_input = input(f&quot;{message}: &quot;)

    if not user_input:
        return ElicitResult(action=&quot;decline&quot;)

    # URL requests and empty-object schemas have no response type to construct,
    # so accepting is the whole response.
    if response_type is None:
        return ElicitResult(action=&quot;accept&quot;)

    # A scalar request, such as ctx.elicit(..., response_type=str), has one \`value\` field
    return response_type(value=user_input)

client = Client(
    Path(&quot;my_mcp_server.py&quot;),
    mode=&quot;legacy&quot;,
    elicitation_handler=elicitation_handler,
)</code></pre><h2 id="工作原理" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>当服务器需要用户输入时，它会发出一个提示请求，并同时发出消息提示。 Form 引申请求包括一个描述预期反应结构的JSON schema，以及 FastMCP 自动将这个schema转换成一个 Python 数据类类型。 服务器要求单色标，如字符串或数字，得到一个数据类，并有一个 <code>value</code> 字段，这就是这个页面构造中的例子。 URL 征询输入请求和空对象计划使用 <code>response_type=None</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>When a server needs user input, it sends an elicitation request with a message prompt. Form elicitation requests include a JSON schema describing the expected response structure, and FastMCP automatically converts that schema into a Python dataclass type. A server that asks for a single scalar, such as a string or number, gets a dataclass with one <code>value</code> field, which is what the examples on this page construct. URL elicitation requests and empty-object schemas use <code>response_type=None</code>.</p></details><p>处理器接收四个参数：</p><details class="mcp-en"><summary>英文对照</summary><p>The handler receives four parameters:</p></details><h4 id="处理器参数" tabindex="-1">处理器参数 <a class="header-anchor" href="#处理器参数" aria-label="Permalink to &quot;处理器参数&quot;">​</a></h4><p><code>ResponseField name=&quot;message&quot; type=&quot;str&quot;</code></p><p>向用户显示的提示信息</p><details class="mcp-en"><summary>英文对照</summary><p>The prompt message to display to the user</p></details><p><code>ResponseField name=&quot;response_type&quot; type=&quot;type | None&quot;</code></p><p>A Python 数据类类型， FastMCP 由窗体请求的JSON schema创建。 使用此选项构建您的响应，并进行适当的打字。 对于 URL 请求或空对象计划，此会是 <code>None</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>A Python dataclass type that FastMCP created from a form request&#39;s JSON schema. Use this to construct your response with proper typing. For URL requests or empty-object schemas, this will be <code>None</code>.</p></details><p><code>ResponseField name=&quot;params&quot; type=&quot;ElicitRequestParams&quot;</code></p><p>原始 MCP 引证参数。 表格请求在 <code>params.requested_schema</code> 上携带原始的 JSON schema; URL 请求则携带 <code>params.url</code> ，没有 schemea。</p><details class="mcp-en"><summary>英文对照</summary><p>The original MCP elicitation parameters. Form requests carry the raw JSON schema on <code>params.requested_schema</code>; URL requests carry <code>params.url</code> instead and have no schema.</p></details><p><code>ResponseField name=&quot;context&quot; type=&quot;RequestContext&quot;</code></p><p>请求包含关于请求的元数据的背景</p><details class="mcp-en"><summary>英文对照</summary><p>Request context containing metadata about the elicitation request</p></details><h2 id="反应行动" tabindex="-1">反应行动 <a class="header-anchor" href="#反应行动" aria-label="Permalink to &quot;反应行动&quot;">​</a></h2><p>您可以直接返回数据，或为 <code>response_type</code> 实例，或为 <code>dict</code> 平面，暗含接受引出：</p><details class="mcp-en"><summary>英文对照</summary><p>You can return data directly, either an instance of <code>response_type</code> or a plain <code>dict</code>, which implicitly accepts the elicitation:</p></details><p><code>python</code></p><pre><code>async def elicitation_handler(message, response_type, params, context):
    user_input = input(f&quot;{message}: &quot;)
    return response_type(value=user_input)  # Implicit accept</code></pre><p>或返回一个 <code>ElicitResult</code> 以明确控制动作：</p><details class="mcp-en"><summary>英文对照</summary><p>Or return an <code>ElicitResult</code> for explicit control over the action:</p></details><p><code>python</code></p><pre><code>from fastmcp.client.elicitation import ElicitResult

async def elicitation_handler(message, response_type, params, context):
    user_input = input(f&quot;{message}: &quot;)

    if not user_input:
        return ElicitResult(action=&quot;decline&quot;)  # User declined

    if user_input == &quot;cancel&quot;:
        return ElicitResult(action=&quot;cancel&quot;)   # Cancel entire operation

    return ElicitResult(
        action=&quot;accept&quot;,
        content=response_type(value=user_input)
    )</code></pre><p>行动类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Action types:</p></details><p>- <code>accept</code> :用户提供了有效的输入。 将数据包含在 <code>content</code> 字段中。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>accept</code>: User provided valid input. Include the data in the <code>content</code> field.</p></details><p>- <code>decline</code> :用户选择不提供所要求的信息。 欧米 <code>content</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>decline</code>: User chose not to provide the requested information. Omit <code>content</code>.</p></details><p>- <code>cancel</code> :用户取消了整个操作。 欧米 <code>content</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>cancel</code>: User cancelled the entire operation. Omit <code>content</code>.</p></details><h2 id="示例" tabindex="-1">示例 <a class="header-anchor" href="#示例" aria-label="Permalink to &quot;示例&quot;">​</a></h2><p>文件管理工具可能会询问创建哪个目录：</p><details class="mcp-en"><summary>英文对照</summary><p>A file management tool might ask which directory to create:</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp import Client
from fastmcp.client.elicitation import ElicitResult

async def elicitation_handler(message, response_type, params, context):
    print(f&quot;Server asks: {message}&quot;)

    user_response = input(&quot;Your response: &quot;)

    if not user_response:
        return ElicitResult(action=&quot;decline&quot;)

    # Use the response_type dataclass to create a properly structured response
    return response_type(value=user_response)

client = Client(
    Path(&quot;my_mcp_server.py&quot;),
    mode=&quot;legacy&quot;,
    elicitation_handler=elicitation_handler
)</code></pre><h2 id="输入所需回合" tabindex="-1">输入所需回合 <a class="header-anchor" href="#输入所需回合" aria-label="Permalink to &quot;输入所需回合&quot;">​</a></h2><p><strong>引入版本</strong>　4.0.0</p><p>在协议版本 <code>2026-07-28</code> 上，以及后来，服务器可以在返回最终结果之前请求输入。 无所不包：工具*返回* 描述它需要什么，它作为普通的回复完成该回合，客户端通过发布新的 <code>call_tool</code> , <code>get_prompt</code> ，或 <code>read_resource</code> 请求来回答，包含答案。 <code>fastmcp.Client</code> 驱动该循环为您所驱动——它使用您已经配置的调用回调(你的 <code>elicitation_handler</code> , <code>sampling_handler</code> ，和根)满足每回合的请求，并重复到调用到达终端结果为止。 除上述处理人员外，不需要额外的线路。</p><details class="mcp-en"><summary>英文对照</summary><p>On protocol version <code>2026-07-28</code> and later, a server can ask for input before it returns a final result. Nothing is held open: the tool *returns* a description of what it needs, which completes that round as an ordinary response, and the client answers by issuing a new <code>call_tool</code>, <code>get_prompt</code>, or <code>read_resource</code> request carrying the answer. <code>fastmcp.Client</code> drives that loop for you — it fulfils each round&#39;s requests using the callbacks you already configured (your <code>elicitation_handler</code>, <code>sampling_handler</code>, and roots) and repeats until the call reaches a terminal result. No extra wiring is needed beyond the handlers described above.</p></details><p><code>input_required_max_rounds</code> 参数封顶客户端在放弃前会回答多少轮，在防范一个从未终止的服务器时进行警戒。 默认为 <code>10</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>input_required_max_rounds</code> parameter caps how many rounds the client will answer before giving up, guarding against a server that never terminates. It defaults to <code>10</code>.</p></details><p><code>python</code></p><pre><code>from fastmcp import Client

client = Client(
    &quot;https://example.com/mcp&quot;,
    mode=&quot;auto&quot;,
    elicitation_handler=elicitation_handler,
    input_required_max_rounds=5,
)</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,66)])])}const h=t(n,[["render",r]]);export{m as __pageData,h as default};
