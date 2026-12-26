import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"提示模板","description":"","frontmatter":{"title":"提示模板","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/prompts.md","filePath":"mcp/fastmcp/servers/prompts.md"}'),r={name:"mcp/fastmcp/servers/prompts.md"};function n(p,e,i,c,d,u){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="提示模板" tabindex="-1">提示模板 <a class="header-anchor" href="#提示模板" aria-label="Permalink to &quot;提示模板&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/prompts.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/prompts" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>为 MCP 客户端创建可重复使用，参数化的快速模板。</p><details class="mcp-en"><summary>英文对照</summary><p>Create reusable, parameterized prompt templates for MCP clients.</p></details><p>提示是可重复使用的信息模板，帮助LLMs生成结构化，目的明确的响应。 FastMCP 简化了这些模板的定义，主要使用 <code>@mcp.prompt</code> 装饰器。</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts are reusable message templates that help LLMs generate structured, purposeful responses. FastMCP simplifies defining these templates, primarily using the <code>@mcp.prompt</code> decorator.</p></details><h2 id="什么是-提示-英語-what-as-points-是-提示-英語-what-as-points-是-提示-英語-what-as-points-是-提示-英語-提示-是-提示-英語-提示-是-提示-英語-提示" tabindex="-1">什么是&quot;提示&quot;(英語：What As Points)，是&quot;提示&quot;(英語：What As Points)，是&quot;提示&quot;(英語：What As Points)，是&quot;提示&quot;(英語：&quot;提示&quot;)，是&quot;提示&quot;(英語：&quot;提示&quot;)，是&quot;提示&quot;(英語：&quot;提示&quot;). <a class="header-anchor" href="#什么是-提示-英語-what-as-points-是-提示-英語-what-as-points-是-提示-英語-what-as-points-是-提示-英語-提示-是-提示-英語-提示-是-提示-英語-提示" aria-label="Permalink to &quot;什么是&quot;提示&quot;(英語：What As Points)，是&quot;提示&quot;(英語：What As Points)，是&quot;提示&quot;(英語：What As Points)，是&quot;提示&quot;(英語：&quot;提示&quot;)，是&quot;提示&quot;(英語：&quot;提示&quot;)，是&quot;提示&quot;(英語：&quot;提示&quot;).&quot;">​</a></h2><p>提示为 LLM 提供参数化消息模板。 当客户端请求快速时：</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts provide parameterized message templates for LLMs. When a client requests a prompt:</p></details><p>1. FastMCP 找到相应的即时定义。</p><details class="mcp-en"><summary>英文对照</summary><p>1. FastMCP finds the corresponding prompt definition.</p></details><p>2. 如果有参数，它们会被验证为您函数签名。</p><details class="mcp-en"><summary>英文对照</summary><p>2. If it has parameters, they are validated against your function signature.</p></details><p>3. 函数使用验证通过的输入执行操作。</p><details class="mcp-en"><summary>英文对照</summary><p>3. Your function executes with the validated inputs.</p></details><p>4. 生成的消息返回到 LLM 来指导其响应。</p><details class="mcp-en"><summary>英文对照</summary><p>4. The generated message(s) are returned to the LLM to guide its response.</p></details><p>这使得您可以定义一致的，可重复使用的模板，LLM可以跨不同的客户端和上下文使用。</p><details class="mcp-en"><summary>英文对照</summary><p>This allows you to define consistent, reusable templates that LLMs can use across different clients and contexts.</p></details><h2 id="提示模板-1" tabindex="-1">提示模板 <a class="header-anchor" href="#提示模板-1" aria-label="Permalink to &quot;提示模板&quot;">​</a></h2><h3 id="prompt-装饰器" tabindex="-1"><code>@prompt</code> 装饰器 <a class="header-anchor" href="#prompt-装饰器" aria-label="Permalink to &quot;\`@prompt\` 装饰器&quot;">​</a></h3><p>定义一个提示的最常用的方法是装饰一个 Python 函数。 装饰器使用函数名称作为提示符的标识符。</p><details class="mcp-en"><summary>英文对照</summary><p>The most common way to define a prompt is by decorating a Python function. The decorator uses the function name as the prompt&#39;s identifier.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.prompts import Message

mcp = FastMCP(name=&quot;PromptServer&quot;)

# Basic prompt returning a string (converted to user message automatically)
@mcp.prompt
def ask_about_topic(topic: str) -&gt; str:
    &quot;&quot;&quot;Generates a user message asking for an explanation of a topic.&quot;&quot;&quot;
    return f&quot;Can you please explain the concept of &#39;{topic}&#39;?&quot;

# Prompt returning multiple messages
@mcp.prompt
def generate_code_request(language: str, task_description: str) -&gt; list[Message]:
    &quot;&quot;&quot;Generates a conversation for code generation.&quot;&quot;&quot;
    return [
        Message(f&quot;Write a {language} function that performs the following task: {task_description}&quot;),
        Message(&quot;I&#39;ll help you write that function.&quot;, role=&quot;assistant&quot;),
    ]</code></pre><p>关键概念：</p><details class="mcp-en"><summary>英文对照</summary><p>Key Concepts:</p></details><p>* 名称：默认情况下，从函数名称中取出提示名称。</p><details class="mcp-en"><summary>英文对照</summary><p>* Name: By default, the prompt name is taken from the function name.</p></details><p>*参数：函数参数定义生成提示所需的输入。</p><details class="mcp-en"><summary>英文对照</summary><p>* Parameters: The function parameters define the inputs needed to generate the prompt.</p></details><p>* 推导元数据：默认：</p><details class="mcp-en"><summary>英文对照</summary><p>* Inferred Metadata: By default:</p></details><p>* 提示名称：取自函数名称( <code>ask_about_topic</code> )。</p><details class="mcp-en"><summary>英文对照</summary><p>* Prompt Name: Taken from the function name (<code>ask_about_topic</code>).</p></details><p>* 快速说明：摘自函数的剂量摘要。 如果docstring包含参数描述(Google,NumPy，或Sphinx风格)，它们会将每个即时参数的描述填充在 MCP 协议中(参见参数描述).</p><details class="mcp-en"><summary>英文对照</summary><p>* Prompt Description: Taken from the summary of the function&#39;s docstring. If the docstring includes parameter descriptions (Google, NumPy, or Sphinx style), they populate each prompt argument&#39;s description in the MCP protocol (see Argument Descriptions).</p></details><p><strong>提示</strong></p><p>带有 <code>*args</code> 或 <code>kwargs</code> 的函数不作为提示支持。 这个限制之所以存在，是因为 FastMCP 需要生成一个完整的 MCP 协议的参数计划，而用变量列表是不可能实现的。</p><details class="mcp-en"><summary>英文对照</summary><p>Functions with <code>*args</code> or <code>kwargs</code> are not supported as prompts. This restriction exists because FastMCP needs to generate a complete parameter schema for the MCP protocol, which isn&#39;t possible with variable argument lists.</p></details><h4 id="装饰参数" tabindex="-1">装饰参数 <a class="header-anchor" href="#装饰参数" aria-label="Permalink to &quot;装饰参数&quot;">​</a></h4><p>FastMCP 从功能推断出名称和描述时，您可以使用参数在 <code>@mcp.prompt</code> 装饰器中添加这些元数据：</p><details class="mcp-en"><summary>英文对照</summary><p>While FastMCP infers the name and description from your function, you can override these and add additional metadata using arguments to the <code>@mcp.prompt</code> decorator:</p></details><p><code>python</code></p><pre><code>from pydantic import Field

@mcp.prompt(
    name=&quot;analyze_data_request&quot;,          # Custom prompt name
    description=&quot;Creates a request to analyze data with specific parameters&quot;,  # Custom description
    tags={&quot;analysis&quot;, &quot;data&quot;},            # Optional categorization tags
    meta={&quot;version&quot;: &quot;1.1&quot;, &quot;author&quot;: &quot;data-team&quot;}  # Custom metadata
)
def data_analysis_prompt(
    data_uri: str = Field(description=&quot;The URI of the resource containing the data.&quot;),
    analysis_type: str = Field(default=&quot;summary&quot;, description=&quot;Type of analysis.&quot;)
) -&gt; str:
    &quot;&quot;&quot;This docstring is ignored when description is provided.&quot;&quot;&quot;
    return f&quot;Please perform a &#39;{analysis_type}&#39; analysis on the data found at {data_uri}.&quot;</code></pre><h4 id="prompt-decorator-arguments" tabindex="-1">@prompt Decorator Arguments <a class="header-anchor" href="#prompt-decorator-arguments" aria-label="Permalink to &quot;@prompt Decorator Arguments&quot;">​</a></h4><p><code>ParamField body=&quot;name&quot; type=&quot;str | None&quot;</code></p><p>通过 MCP 设置已公开的明显提示名称。 如果没有提供，请使用函数名</p><details class="mcp-en"><summary>英文对照</summary><p>Sets the explicit prompt name exposed via MCP. If not provided, uses the function name</p></details><p><code>ParamField body=&quot;title&quot; type=&quot;str | None&quot;</code></p><p>提示的可读标题</p><details class="mcp-en"><summary>英文对照</summary><p>A human-readable title for the prompt</p></details><p><code>ParamField body=&quot;description&quot; type=&quot;str | None&quot;</code></p><p>通过 MCP 提供公开的描述。 如果设置，函数的docstring 会被忽略以用于即时描述，尽管docstring- 衍生的参数描述仍然适用(参见参数描述).</p><details class="mcp-en"><summary>英文对照</summary><p>Provides the description exposed via MCP. If set, the function&#39;s docstring is ignored for the prompt description, though docstring-derived argument descriptions still apply (see Argument Descriptions).</p></details><p><code>ParamField body=&quot;tags&quot; type=&quot;set[str] | None&quot;</code></p><p>用于对提示进行分类的一组字符串。 这些可以被服务器使用，在某些情况下，也可以被客户端用来过滤或组可用的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>A set of strings used to categorize the prompt. These can be used by the server and, in some cases, by clients to filter or group available prompts.</p></details><p><code>ParamField body=&quot;icons&quot; type=&quot;list[Icon] | None&quot;</code></p><p><strong>引入版本</strong>　2.13.0</p><p>此提示的图标表达式的可选列表。 详细示例见图标</p><details class="mcp-en"><summary>英文对照</summary><p>Optional list of icon representations for this prompt. See Icons for detailed examples</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/icons.html">图标</a></p><p><code>ParamField body=&quot;meta&quot; type=&quot;dict[str, Any] | None&quot;</code></p><p><strong>引入版本</strong>　2.11.0</p><p>有关提示的可选元信息。 此数据作为客户端的 <code>meta</code> 字段即时对象传递给 MCP 客户端，可用于自定义元数据，版本，或其他特定应用目的。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional meta information about the prompt. This data is passed through to the MCP client as the <code>meta</code> field of the client-side prompt object and can be used for custom metadata, versioning, or other application-specific purposes.</p></details><p><code>ParamField body=&quot;version&quot; type=&quot;str | int | None&quot;</code></p><p><strong>引入版本</strong>　3.0.0</p><p>此提示的可选版本标识符。 详情见版本。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional version identifier for this prompt. See Versioning for details.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/versioning.html">组件版本管理</a></p><p><code>ParamField body=&quot;auth&quot; type=&quot;AuthCheck | list[AuthCheck] | None&quot;</code></p><p>授权检查调用者必须经过才能看到并迅速发出信号。 详情见授权。</p><details class="mcp-en"><summary>英文对照</summary><p>Authorization checks the caller must pass to see and render the prompt. See Authorization for details.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/authorization.html">授权</a></p><h4 id="使用方法" tabindex="-1">使用方法 <a class="header-anchor" href="#使用方法" aria-label="Permalink to &quot;使用方法&quot;">​</a></h4><p>对于装饰实例或类方法，使用独立的 <code>@prompt</code> 装饰器，并注册约束方法。 见工具：对图案采用方法。</p><details class="mcp-en"><summary>英文对照</summary><p>For decorating instance or class methods, use the standalone <code>@prompt</code> decorator and register the bound method. See Tools: Using with Methods for the pattern.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/tools.html">定义工具</a></p><h3 id="参数类型" tabindex="-1">参数类型 <a class="header-anchor" href="#参数类型" aria-label="Permalink to &quot;参数类型&quot;">​</a></h3><p><strong>引入版本</strong>　2.9.0</p><p>MCP 规范要求所有迅速参数作为字符串传递，但 FastMCP 允许您使用打字的注释来更好的开发者体验。 当您使用复杂类型时，如 <code>list[int]</code> 或 <code>dict[str, str]</code> , FastMCP :</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP specification requires that all prompt arguments be passed as strings, but FastMCP allows you to use typed annotations for better developer experience. When you use complex types like <code>list[int]</code> or <code>dict[str, str]</code>, FastMCP:</p></details><p>1. 自动将 MCP 客户端的字符串参数转换为预期类型</p><details class="mcp-en"><summary>英文对照</summary><p>1. Automatically converts string arguments from MCP clients to the expected types</p></details><p>2. 生成有用的描述，显示所需的 JSON 字符串格式</p><details class="mcp-en"><summary>英文对照</summary><p>2. Generates helpful descriptions showing the exact JSON string format needed</p></details><p>3. 保留直接使用 -您仍可使用正确输入的参数调用提示</p><details class="mcp-en"><summary>英文对照</summary><p>3. Preserves direct usage - you can still call prompts with properly typed arguments</p></details><p>由于 MCP 规范只允许字符串参数，客户端需要知道用于复杂类型时使用的字符串格式。 FastMCP 解决这个问题的方法是用JSON schema信息自动增强参数描述，让人类和LLMs都清楚如何格式化他们的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Since the MCP specification only allows string arguments, clients need to know what string format to use for complex types. FastMCP solves this by automatically enhancing the argument descriptions with JSON schema information, making it clear to both humans and LLMs how to format their arguments.</p></details><p><code>python Python Code</code></p><pre><code>@mcp.prompt
def analyze_data(
    numbers: list[int],
    metadata: dict[str, str], 
    threshold: float
) -&gt; str:
    &quot;&quot;&quot;Analyze numerical data.&quot;&quot;&quot;
    avg = sum(numbers) / len(numbers)
    return f&quot;Average: {avg}, above threshold: {avg &gt; threshold}&quot;</code></pre><p><code>json Resulting MCP Prompt</code></p><pre><code>{
  &quot;name&quot;: &quot;analyze_data&quot;,
  &quot;description&quot;: &quot;Analyze numerical data.&quot;,
  &quot;arguments&quot;: [
    {
      &quot;name&quot;: &quot;numbers&quot;,
      &quot;description&quot;: &quot;Provide a value matching the following JSON schema: {\\&quot;items\\&quot;:{\\&quot;type\\&quot;:\\&quot;integer\\&quot;},\\&quot;type\\&quot;:\\&quot;array\\&quot;}. Encode non-string values as JSON.&quot;,
      &quot;required&quot;: true
    },
    {
      &quot;name&quot;: &quot;metadata&quot;, 
      &quot;description&quot;: &quot;Provide a value matching the following JSON schema: {\\&quot;additionalProperties\\&quot;:{\\&quot;type\\&quot;:\\&quot;string\\&quot;},\\&quot;type\\&quot;:\\&quot;object\\&quot;}. Encode non-string values as JSON.&quot;,
      &quot;required&quot;: true
    },
    {
      &quot;name&quot;: &quot;threshold&quot;,
      &quot;description&quot;: &quot;Provide a value matching the following JSON schema: {\\&quot;type\\&quot;:\\&quot;number\\&quot;}. Encode non-string values as JSON.&quot;,
      &quot;required&quot;: true
    }
  ]
}</code></pre><p>MCP 客户端会用字符串参数调用此提示：</p><details class="mcp-en"><summary>英文对照</summary><p>MCP clients will call this prompt with string arguments:</p></details><p><code>json</code></p><pre><code>{
  &quot;numbers&quot;: &quot;[1, 2, 3, 4, 5]&quot;,
  &quot;metadata&quot;: &quot;{\\&quot;source\\&quot;: \\&quot;api\\&quot;, \\&quot;version\\&quot;: \\&quot;1.0\\&quot;}&quot;,
  &quot;threshold&quot;: &quot;2.5&quot;
}</code></pre><p>但你还是可以直接用合适的类型称呼它：</p><details class="mcp-en"><summary>英文对照</summary><p>But you can still call it directly with proper types:</p></details><p><code>python</code></p><pre><code># This also works for direct calls
prompt = await mcp.get_prompt(&quot;analyze_data&quot;)
result = await prompt.render({
    &quot;numbers&quot;: [1, 2, 3, 4, 5],
    &quot;metadata&quot;: {&quot;source&quot;: &quot;api&quot;, &quot;version&quot;: &quot;1.0&quot;}, 
    &quot;threshold&quot;: 2.5
})</code></pre><p><strong>警告</strong></p><p>使用此特性时，类型说明要简单。 复杂的巢类或自定义类可能无法可靠地从JSON字符串转换。 自动生成的图案描述是唯一一个获得关于预期格式的指南用户。</p><details class="mcp-en"><summary>英文对照</summary><p>Keep your type annotations simple when using this feature. Complex nested types or custom classes may not convert reliably from JSON strings. The automatically generated schema descriptions are the only guidance users receive about the expected format.</p></details><p>良好的选择： <code>list[int]</code> , <code>dict[str, str]</code> , <code>float</code> , <code>bool</code> 避免：复杂 Pydantic 模型，深筑巢结构，定制类</p><details class="mcp-en"><summary>英文对照</summary><p>Good choices: <code>list[int]</code>, <code>dict[str, str]</code>, <code>float</code>, <code>bool</code> Avoid: Complex Pydantic models, deeply nested structures, custom classes</p></details><h3 id="参数描述" tabindex="-1">参数描述 <a class="header-anchor" href="#参数描述" aria-label="Permalink to &quot;参数描述&quot;">​</a></h3><p><strong>引入版本</strong>　3.2.4</p><p>FastMCP 解析函数的docstring以提取即时描述和每句参数描述。 谷歌，NumPy，和Sphinx风格都得到了支持：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP parses your function&#39;s docstring to extract the prompt description and per-argument descriptions. Google, NumPy, and Sphinx styles are all supported:</p></details><p><code>python</code></p><pre><code>@mcp.prompt
def analyze_data(dataset: str, method: str = &quot;summary&quot;) -&gt; str:
    &quot;&quot;&quot;Generate an analysis prompt for a dataset.

    Args:
        dataset: URI or identifier of the dataset to analyze.
        method: Type of analysis to perform (summary, detailed, etc).
    &quot;&quot;&quot;
    return f&quot;Please perform a &#39;{method}&#39; analysis on {dataset}.&quot;</code></pre><p><code>Args</code> 节上方的自由形式文本——无论是单行还是多段——都成为了即时描述，每个参数的docstring条目成为了 MCP 协议中对应的 <code>PromptArgument</code> 上的描述。 诸如 <code>Returns</code> , <code>Raises</code> , <code>Example</code> 等节被排除于描述之外，但另有忽略。</p><details class="mcp-en"><summary>英文对照</summary><p>The free-form text above the <code>Args</code> section — whether a single line or multiple paragraphs — becomes the prompt description, and each argument&#39;s docstring entry becomes the description on the corresponding <code>PromptArgument</code> in the MCP protocol. Sections like <code>Returns</code>, <code>Raises</code>, and <code>Example</code> are excluded from the description but otherwise ignored.</p></details><p>如果一个论点已有明确的描述——通过 <code>Annotated[x, &quot;...&quot;]</code> 或 <code>Field(description=...)</code> ——则该描述优先于指针。 这使得逐渐采用基于docstring的描述是安全的：现有的说明继续有效，而docstrings填补了空白。</p><details class="mcp-en"><summary>英文对照</summary><p>If an argument already has an explicit description — via <code>Annotated[x, &quot;...&quot;]</code> or <code>Field(description=...)</code> — that description takes precedence over the docstring. This makes it safe to adopt docstring-based descriptions incrementally: existing annotations keep working, and docstrings fill in the gaps.</p></details><h3 id="参数标题" tabindex="-1">参数标题 <a class="header-anchor" href="#参数标题" aria-label="Permalink to &quot;参数标题&quot;">​</a></h3><p><strong>引入版本</strong>　4.2.0</p><p>一个参数的名称是客户端发送的，所以通常简称。 要显示客户端的可读标签，请给参数标题。 <code>Field(title=...)</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>An argument&#39;s name is what clients send, so it is usually short. To show clients a human-readable label instead, give the parameter a title with <code>Field(title=...)</code>:</p></details><p><code>python</code></p><pre><code>from typing import Annotated

from pydantic import Field


@mcp.prompt
def write_story(
    topic: Annotated[str, Field(title=&quot;Story topic&quot;)],
    tone: str = Field(default=&quot;playful&quot;, title=&quot;Tone of voice&quot;),
) -&gt; str:
    return f&quot;Write a {tone} short story about {topic}.&quot;</code></pre><p>标题成为 MCP 协议中对应的 <code>PromptArgument</code> 的 <code>title</code> . 无明确标题的论据不列一个。 代理保存其后端列表的参数标题。</p><details class="mcp-en"><summary>英文对照</summary><p>The title becomes the <code>title</code> of the corresponding <code>PromptArgument</code> in the MCP protocol. Arguments without an explicit title are listed without one. A proxy keeps the argument titles its backend lists.</p></details><h3 id="返回值" tabindex="-1">返回值 <a class="header-anchor" href="#返回值" aria-label="Permalink to &quot;返回值&quot;">​</a></h3><p>即时函数必须返回其中一种类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Prompt functions must return one of these types:</p></details><p>- <code>str</code> :作为单一用户信息发送。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>str</code>: Sent as a single user message.</p></details><p>- <code>list[Message | str]</code> :信息序列(一次对话). 字符串自动转换为用户消息。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>list[Message | str]</code>: A sequence of messages (a conversation). Strings are auto-converted to user Messages.</p></details><p>- <code>PromptResult</code> :对消息，描述，和元数据的全面控制。 见下文《迅速反应》。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>PromptResult</code>: Full control over messages, description, and metadata. See PromptResult below.</p></details><p><code>python</code></p><pre><code>from fastmcp.prompts import Message

@mcp.prompt
def roleplay_scenario(character: str, situation: str) -&gt; list[Message]:
    &quot;&quot;&quot;Sets up a roleplaying scenario with initial messages.&quot;&quot;&quot;
    return [
        Message(f&quot;Let&#39;s roleplay. You are {character}. The situation is: {situation}&quot;),
        Message(&quot;Okay, I understand. I am ready. What happens next?&quot;, role=&quot;assistant&quot;)
    ]</code></pre><h4 id="消息" tabindex="-1">消息 <a class="header-anchor" href="#消息" aria-label="Permalink to &quot;消息&quot;">​</a></h4><p><strong>引入版本</strong>　3.0.0</p><p><code>Message</code> 提供方便用户的包装器，用于自动串行的即时消息。</p><details class="mcp-en"><summary>英文对照</summary><p><code>Message</code> provides a user-friendly wrapper for prompt messages with automatic serialization.</p></details><p><code>python</code></p><pre><code>from fastmcp.prompts import Message

# String content (user role by default)
Message(&quot;Hello, world!&quot;)

# Explicit role
Message(&quot;I can help with that.&quot;, role=&quot;assistant&quot;)

# Auto-serialized to JSON text
Message({&quot;key&quot;: &quot;value&quot;})
Message([&quot;item1&quot;, &quot;item2&quot;])</code></pre><p><code>Message</code> 接受两个字段：</p><details class="mcp-en"><summary>英文对照</summary><p><code>Message</code> accepts two fields:</p></details><p><code>content</code> - 消息内容。 弦直接通过。 MCP 内容块( <code>TextContent</code> , <code>ImageContent</code> , <code>AudioContent</code> , <code>ResourceLink</code> , <code>EmbeddedResource</code> )经过时没有变化。 其他类型(dict, list, BaseModel)自动JSON-serialized totext. 互联网档案馆的存檔，存档日期2013-09-02.</p><details class="mcp-en"><summary>英文对照</summary><p><code>content</code> - The message content. Strings pass through directly. MCP content blocks (<code>TextContent</code>, <code>ImageContent</code>, <code>AudioContent</code>, <code>ResourceLink</code>, and <code>EmbeddedResource</code>) pass through unchanged. Other types (dict, list, BaseModel) are automatically JSON-serialized to text.</p></details><p><code>role</code> - 消息角色，要么 <code>&quot;user&quot;</code> (默认)，要么 <code>&quot;assistant&quot;</code> .</p><details class="mcp-en"><summary>英文对照</summary><p><code>role</code> - The message role, either <code>&quot;user&quot;</code> (default) or <code>&quot;assistant&quot;</code>.</p></details><h4 id="消息-1" tabindex="-1">消息 <a class="header-anchor" href="#消息-1" aria-label="Permalink to &quot;消息&quot;">​</a></h4><p><code>ParamField body=&quot;content&quot; type=&quot;Any&quot; required</code></p><p>内容数据。 字符串和 MCP 内容块( <code>TextContent</code> , <code>ImageContent</code> , <code>AudioContent</code> , <code>ResourceLink</code> , <code>EmbeddedResource</code> )经过时没有变化。 其他类型(dit, list, BaseModel)自动JSON-序列化。 信息角色。</p><details class="mcp-en"><summary>英文对照</summary><p>The content data. Strings and MCP content blocks (<code>TextContent</code>, <code>ImageContent</code>, <code>AudioContent</code>, <code>ResourceLink</code>, <code>EmbeddedResource</code>) pass through unchanged. Other types (dict, list, BaseModel) are automatically JSON-serialized. The message role.</p></details><h4 id="promptresult" tabindex="-1">PromptResult <a class="header-anchor" href="#promptresult" aria-label="Permalink to &quot;PromptResult&quot;">​</a></h4><p><strong>引入版本</strong>　3.0.0</p><p><code>PromptResult</code> 给予你对即时响应的明确控制：在消息和结果两个层面的多个消息，角色，和元数据。</p><details class="mcp-en"><summary>英文对照</summary><p><code>PromptResult</code> gives you explicit control over prompt responses: multiple messages, roles, and metadata at both the message and result level.</p></details><p><code>python testskip</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.prompts import PromptResult, Message

mcp = FastMCP(name=&quot;PromptServer&quot;)

@mcp.prompt
def code_review(code: str) -&gt; PromptResult:
    &quot;&quot;&quot;Returns a code review prompt with metadata.&quot;&quot;&quot;
    return PromptResult(
        messages=[
            Message(f&quot;Please review this code:\\n\\n\`\`\`\\n{code}\\n\`\`\`&quot;),
            Message(&quot;I&#39;ll analyze this code for issues.&quot;, role=&quot;assistant&quot;),
        ],
        description=&quot;Code review prompt&quot;,
        meta={&quot;review_type&quot;: &quot;security&quot;, &quot;priority&quot;: &quot;high&quot;}
    )</code></pre><p>对于简单的案例，可以直接传递一个字符串给 <code>PromptResult</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>For simple cases, you can pass a string directly to <code>PromptResult</code>:</p></details><p><code>python</code></p><pre><code>return PromptResult(&quot;Please help me with this task&quot;)  # auto-converts to single Message</code></pre><h4 id="promptresult-1" tabindex="-1">PromptResult <a class="header-anchor" href="#promptresult-1" aria-label="Permalink to &quot;PromptResult&quot;">​</a></h4><p><code>ParamField body=&quot;messages&quot; type=&quot;str | list[Message]&quot; required</code></p><p>消息归来。 字符串作为单一用户消息包住。 由此得出的可选结果。 Plain <code>str</code> 和 <code>list[Message | str]</code> 返回自动继承了即时定义描述，但一个明文 <code>PromptResult</code> 使用你通过这里的描述，否则它会不设。 结果级元数据，包含在 MCP 响应的 <code>_meta</code> 字段。 用于分类，优先级等运行时元数据，或者用于其他客户端特定数据。</p><details class="mcp-en"><summary>英文对照</summary><p>Messages to return. Strings are wrapped as a single user Message. Optional description of this rendered prompt result. Plain <code>str</code> and <code>list[Message | str]</code> returns inherit the prompt definition description automatically, but an explicit <code>PromptResult</code> uses the description you pass here and otherwise leaves it unset. Result-level metadata, included in the MCP response&#39;s <code>_meta</code> field. Use this for runtime metadata like categorization, priority, or other client-specific data.</p></details><p><strong>说明</strong></p><p><code>PromptResult</code> 中的 <code>meta</code> 字段是针对此渲染响应的运行时间元数据。 这与 <code>@mcp.prompt(meta={...})</code> 中的 <code>meta</code> 参数是分开的，该参数提供了关于即时定义本身的静态元数据(在列出提示时返回).</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>meta</code> field in <code>PromptResult</code> is for runtime metadata specific to this render response. This is separate from the <code>meta</code> parameter in <code>@mcp.prompt(meta={...})</code>, which provides static metadata about the prompt definition itself (returned when listing prompts).</p></details><p>您仍然可以从您的快速函数返回 plain <code>str</code> 或 <code>list[Message | str]</code> —— <code>PromptResult</code> 是用于您需要包含元数据时的选择。</p><details class="mcp-en"><summary>英文对照</summary><p>You can still return plain <code>str</code> or <code>list[Message | str]</code> from your prompt functions—<code>PromptResult</code> is opt-in for when you need to include metadata.</p></details><h3 id="要求-vs-可选参数" tabindex="-1">要求 vs. 可选参数 <a class="header-anchor" href="#要求-vs-可选参数" aria-label="Permalink to &quot;要求 vs. 可选参数&quot;">​</a></h3><p>您函数签名中的参数被视为需要，除非它们具有默认值。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters in your function signature are considered required unless they have a default value.</p></details><p><code>python</code></p><pre><code>@mcp.prompt
def data_analysis_prompt(
    data_uri: str,                        # Required - no default value
    analysis_type: str = &quot;summary&quot;,       # Optional - has default value
    include_charts: bool = False          # Optional - has default value
) -&gt; str:
    &quot;&quot;&quot;Creates a request to analyze data with specific parameters.&quot;&quot;&quot;
    prompt = f&quot;Please perform a &#39;{analysis_type}&#39; analysis on the data found at {data_uri}.&quot;
    if include_charts:
        prompt += &quot; Include relevant charts and visualizations.&quot;
    return prompt</code></pre><p>在这个例子中，客户端*must* 提供 <code>data_uri</code> . 如果省略 <code>analysis_type</code> 或 <code>include_charts</code> ，则会使用他们的默认值。</p><details class="mcp-en"><summary>英文对照</summary><p>In this example, the client *must* provide <code>data_uri</code>. If <code>analysis_type</code> or <code>include_charts</code> are omitted, their default values will be used.</p></details><h3 id="组件可见度" tabindex="-1">组件可见度 <a class="header-anchor" href="#组件可见度" aria-label="Permalink to &quot;组件可见度&quot;">​</a></h3><p><strong>引入版本</strong>　3.0.0</p><p>您可以控制使用服务器级启用控制为客户端启用的提示。 已禁用提示在 <code>list_prompts</code> 中不出现，不能被调用。</p><details class="mcp-en"><summary>英文对照</summary><p>You can control which prompts are enabled for clients using server-level enabled control. Disabled prompts don&#39;t appear in <code>list_prompts</code> and can&#39;t be called.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;MyServer&quot;)

@mcp.prompt(tags={&quot;public&quot;})
def public_prompt(topic: str) -&gt; str:
    return f&quot;Discuss: {topic}&quot;

@mcp.prompt(tags={&quot;internal&quot;})
def internal_prompt() -&gt; str:
    return &quot;Internal system prompt&quot;

# Disable specific prompts by key
mcp.disable(names={&quot;internal_prompt&quot;})

# Disable prompts by tag
mcp.disable(tags={&quot;internal&quot;})

# Or use allowlist mode - only enable prompts with specific tags
mcp.enable(tags={&quot;public&quot;}, only=True)</code></pre><p>参见全可见度控制API的可见度，包括密钥格式，基于标记的过滤，以及提供者级别的控制。</p><details class="mcp-en"><summary>英文对照</summary><p>See Visibility for the complete visibility control API including key formats, tag-based filtering, and provider-level control.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/visibility.html">组件可见性</a></p><h3 id="同步提示" tabindex="-1">同步提示 <a class="header-anchor" href="#同步提示" aria-label="Permalink to &quot;同步提示&quot;">​</a></h3><p>FastMCP 既支持标准( <code>def</code> )，又支持同步( <code>async def</code> )作为提示功能。 同步函数在线程池中自动运行，以避免阻断事件环路。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP supports both standard (<code>def</code>) and asynchronous (<code>async def</code>) functions as prompts. Synchronous functions automatically run in a threadpool to avoid blocking the event loop.</p></details><p><code>python</code></p><pre><code>import aiohttp

# Synchronous prompt (runs in threadpool)
@mcp.prompt
def simple_question(question: str) -&gt; str:
    &quot;&quot;&quot;Generates a simple question to ask the LLM.&quot;&quot;&quot;
    return f&quot;Question: {question}&quot;

# Asynchronous prompt
@mcp.prompt
async def data_based_prompt(data_id: str) -&gt; str:
    &quot;&quot;&quot;Generates a prompt based on data that needs to be fetched.&quot;&quot;&quot;
    # In a real scenario, you might fetch data from a database or API
    async with aiohttp.ClientSession() as session:
        async with session.get(f&quot;https://api.example.com/data/{data_id}&quot;) as response:
            data = await response.json()
            return f&quot;Analyze this data: {data[&#39;content&#39;]}&quot;</code></pre><p>使用 <code>async def</code> 当您的快速函数像网络请求或数据库查询一样执行 I/O 操作时，因为 Async比线条池调度更有效。</p><details class="mcp-en"><summary>英文对照</summary><p>Use <code>async def</code> when your prompt function performs I/O operations like network requests or database queries, since async is more efficient than threadpool dispatch.</p></details><h3 id="访问-mcp-背景" tabindex="-1">访问 MCP 背景 <a class="header-anchor" href="#访问-mcp-背景" aria-label="Permalink to &quot;访问 MCP 背景&quot;">​</a></h3><p><strong>引入版本</strong>　2.2.5</p><p>提示可以通过 <code>Context</code> 对象获取额外的 MCP 信息和特性。 要访问它，请在您的快速函数中添加一个参数，其类型注释为 <code>Context</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts can access additional MCP information and features through the <code>Context</code> object. To access it, add a parameter to your prompt function with a type annotation of <code>Context</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP, Context

mcp = FastMCP(name=&quot;PromptServer&quot;)

@mcp.prompt
async def generate_report_request(report_type: str, ctx: Context) -&gt; str:
    &quot;&quot;&quot;Generates a request for a report.&quot;&quot;&quot;
    return f&quot;Please create a {report_type} report. Request ID: {ctx.request_id}&quot;</code></pre><p>关于背景对象及其全部能力的完整文档，请参见背景文档。</p><details class="mcp-en"><summary>英文对照</summary><p>For full documentation on the Context object and all its capabilities, see the Context documentation.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/context.html">MCP 上下文</a></p><h3 id="通知" tabindex="-1">通知 <a class="header-anchor" href="#通知" aria-label="Permalink to &quot;通知&quot;">​</a></h3><p><strong>引入版本</strong>　2.9.1</p><p>在服务器或提供者级别添加，删除，启用，或失效的提示不会通知连接的客户端。 客户在下次列出提示时看到更改。</p><details class="mcp-en"><summary>英文对照</summary><p>Adding, removing, enabling, or disabling prompts at the server or provider level does not notify connected clients. Clients see the change the next time they list prompts.</p></details><p>要告诉每个客户端聆听快速更改，包括从后台任务中得知，拨打 <code>await mcp.notify_prompts_changed()</code> . 它的工作原理类似 <code>notify_tools_changed()</code> ，并且通过 <code>2026-07-28</code> 协议到达客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>To tell every client listening for prompt changes, including from a background task, call <code>await mcp.notify_prompts_changed()</code>. It works like <code>notify_tools_changed()</code> and reaches clients on the <code>2026-07-28</code> protocol.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/tools.html">定义工具</a></p><p>对于握手时代的客户端，处理请求的工具可以通过发送 <code>notifications/prompts/list_changed</code> 本身来告诉调用会话。 通知只送达该届会议。</p><details class="mcp-en"><summary>英文对照</summary><p>For handshake-era clients, the tool handling a request can tell the calling session by sending <code>notifications/prompts/list_changed</code> itself. The notification reaches only that session.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.context import Context
from mcp_types import PromptListChangedNotification

mcp = FastMCP(&quot;Server&quot;)

@mcp.tool
async def unlock_extras(ctx: Context) -&gt; str:
    def summarize(text: str) -&gt; str:
        return f&quot;Summarize: {text}&quot;

    mcp.prompt(summarize)
    await ctx.send_notification(PromptListChangedNotification())
    return &quot;Extras unlocked&quot;</code></pre><p>使用 <code>ctx.enable_components()</code> 和 <code>ctx.disable_components()</code> 自动发送这些通知而更改会话的可见度。 见客户通知。</p><details class="mcp-en"><summary>英文对照</summary><p>Session visibility changes made with <code>ctx.enable_components()</code> and <code>ctx.disable_components()</code> send these notifications automatically. See Client Notifications.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/visibility.html">组件可见性</a></p><p>客户端可以使用消息处理器处理这些通知，以自动刷新其快速列表或更新其界面。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients can handle these notifications using a message handler to automatically refresh their prompt lists or update their interfaces.</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/notifications.html">通知</a></p><h2 id="请求输入" tabindex="-1">请求输入 <a class="header-anchor" href="#请求输入" aria-label="Permalink to &quot;请求输入&quot;">​</a></h2><p>提示可以在客户端提供信息前询问其信息。 在 MCP 2026-07-28 连接上，返回一个 <code>InputRequiredResult</code> 描述你需要的东西;客户端回答并重新发布 <code>prompts/get</code> ，你的功能在 <code>ctx.input_responses</code> 上再次运行。 完整的图案请参见征询输入。</p><details class="mcp-en"><summary>英文对照</summary><p>A prompt can ask the client for information before it renders. On an MCP 2026-07-28 connection, return an <code>InputRequiredResult</code> describing what you need; the client answers and re-issues the <code>prompts/get</code>, and your function runs again with the answer on <code>ctx.input_responses</code>. See Elicitation for the full pattern.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/elicitation.html">向用户征询输入</a></p><h2 id="服务器行为" tabindex="-1">服务器行为 <a class="header-anchor" href="#服务器行为" aria-label="Permalink to &quot;服务器行为&quot;">​</a></h2><h3 id="重复提示-e" tabindex="-1">重复提示( E) <a class="header-anchor" href="#重复提示-e" aria-label="Permalink to &quot;重复提示( E)&quot;">​</a></h3><p><strong>引入版本</strong>　2.1.0</p><p>您可以配置 FastMCP 服务器如何处理两次相同的快报的注册尝试。 身份是组件的类型，名称，和版本一起，所以一个提示可能与工具共享一个名称，一个提示的两个版本共存。 <code>on_duplicate</code> 设置涵盖了每个组件类型，因此适用于与工具和资源并列的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>You can configure how the FastMCP server handles attempts to register the same prompt twice. Identity is the component&#39;s type, name, and version together, so a prompt may share a name with a tool, and two versions of one prompt coexist. The <code>on_duplicate</code> setting covers every component type, so it applies to prompts alongside tools and resources.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(
    name=&quot;PromptServer&quot;,
    on_duplicate=&quot;error&quot;  # Raise an error on an exact duplicate
)

@mcp.prompt
def greeting(): return &quot;Hello, how can I help you today?&quot;

# This registration attempt will raise a ValueError because
# &quot;greeting&quot; is already registered and the behavior is &quot;error&quot;.
# @mcp.prompt
# def greeting(): return &quot;Hi there! What can I do for you?&quot;</code></pre><p>重复行为选项有：</p><details class="mcp-en"><summary>英文对照</summary><p>The duplicate behavior options are:</p></details><p>- <code>&quot;warn&quot;</code> (默认):记录一个警告，新的提示取代旧的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>&quot;warn&quot;</code> (default): Logs a warning, and the new prompt replaces the old one.</p></details><p>- <code>&quot;error&quot;</code> :提出 <code>ValueError</code> ，防止重复登记。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>&quot;error&quot;</code>: Raises a <code>ValueError</code>, preventing the duplicate registration.</p></details><p>- <code>&quot;replace&quot;</code> :静悄悄地用新单词取代现有的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>&quot;replace&quot;</code>: Silently replaces the existing prompt with the new one.</p></details><p>- <code>&quot;ignore&quot;</code> :保持原创的即时状态，忽略新的注册尝试。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>&quot;ignore&quot;</code>: Keeps the original prompt and ignores the new registration attempt.</p></details><h2 id="版本管理" tabindex="-1">版本管理 <a class="header-anchor" href="#版本管理" aria-label="Permalink to &quot;版本管理&quot;">​</a></h2><p><strong>引入版本</strong>　3.0.0</p><p>提示支持版本化，允许您在同一名称下维护多个执行，而客户端则自动接收最高版本。 版本比较、检索和迁移模式的完整文件见版本。</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts support versioning, allowing you to maintain multiple implementations under the same name while clients automatically receive the highest version. See Versioning for complete documentation on version comparison, retrieval, and migration patterns.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/versioning.html">组件版本管理</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,251)])])}const h=t(r,[["render",n]]);export{l as __pageData,h as default};
