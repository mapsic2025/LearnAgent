---
title: "提示模板"
editLink: false
prev: false
next: false
outline: 2
---

# 提示模板

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/prompts.mdx) · [中文站对照](https://fastmcp.cn/servers/prompts)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>为 MCP 客户端创建可重复使用，参数化的快速模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create reusable, parameterized prompt templates for MCP clients.</p></details>

<p v-pre>提示是可重复使用的信息模板，帮助LLMs生成结构化，目的明确的响应。 FastMCP 简化了这些模板的定义，主要使用 <code>@mcp.prompt</code> 装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts are reusable message templates that help LLMs generate structured, purposeful responses. FastMCP simplifies defining these templates, primarily using the <code>@mcp.prompt</code> decorator.</p></details>

## 什么是"提示"(英語：What As Points)，是"提示"(英語：What As Points)，是"提示"(英語：What As Points)，是"提示"(英語："提示")，是"提示"(英語："提示")，是"提示"(英語："提示").

<p v-pre>提示为 LLM 提供参数化消息模板。 当客户端请求快速时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts provide parameterized message templates for LLMs. When a client requests a prompt:</p></details>

<p v-pre>1. FastMCP 找到相应的即时定义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. FastMCP finds the corresponding prompt definition.</p></details>

<p v-pre>2. 如果有参数，它们会被验证为您函数签名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. If it has parameters, they are validated against your function signature.</p></details>

<p v-pre>3. 函数使用验证通过的输入执行操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Your function executes with the validated inputs.</p></details>

<p v-pre>4. 生成的消息返回到 LLM 来指导其响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. The generated message(s) are returned to the LLM to guide its response.</p></details>

<p v-pre>这使得您可以定义一致的，可重复使用的模板，LLM可以跨不同的客户端和上下文使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This allows you to define consistent, reusable templates that LLMs can use across different clients and contexts.</p></details>

## 提示模板

### `@prompt` 装饰器

<p v-pre>定义一个提示的最常用的方法是装饰一个 Python 函数。 装饰器使用函数名称作为提示符的标识符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The most common way to define a prompt is by decorating a Python function. The decorator uses the function name as the prompt's identifier.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.prompts import Message&#10;&#10;mcp = FastMCP(name="PromptServer")&#10;&#10;# Basic prompt returning a string (converted to user message automatically)&#10;@mcp.prompt&#10;def ask_about_topic(topic: str) -&gt; str:&#10;    """Generates a user message asking for an explanation of a topic."""&#10;    return f"Can you please explain the concept of '{topic}'?"&#10;&#10;# Prompt returning multiple messages&#10;@mcp.prompt&#10;def generate_code_request(language: str, task_description: str) -&gt; list[Message]:&#10;    """Generates a conversation for code generation."""&#10;    return [&#10;        Message(f"Write a {language} function that performs the following task: {task_description}"),&#10;        Message("I'll help you write that function.", role="assistant"),&#10;    ]</code></pre>

<p v-pre>关键概念：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Key Concepts:</p></details>

<p v-pre>* 名称：默认情况下，从函数名称中取出提示名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Name: By default, the prompt name is taken from the function name.</p></details>

<p v-pre>*参数：函数参数定义生成提示所需的输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Parameters: The function parameters define the inputs needed to generate the prompt.</p></details>

<p v-pre>* 推导元数据：默认：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Inferred Metadata: By default:</p></details>

<p v-pre>* 提示名称：取自函数名称( <code>ask_about_topic</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Prompt Name: Taken from the function name (<code>ask_about_topic</code>).</p></details>

<p v-pre>* 快速说明：摘自函数的剂量摘要。 如果docstring包含参数描述(Google,NumPy，或Sphinx风格)，它们会将每个即时参数的描述填充在 MCP 协议中(参见参数描述).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Prompt Description: Taken from the summary of the function's docstring. If the docstring includes parameter descriptions (Google, NumPy, or Sphinx style), they populate each prompt argument's description in the MCP protocol (see Argument Descriptions).</p></details>

**提示**

<p v-pre>带有 <code>*args</code> 或 <code>kwargs</code> 的函数不作为提示支持。 这个限制之所以存在，是因为 FastMCP 需要生成一个完整的 MCP 协议的参数计划，而用变量列表是不可能实现的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Functions with <code>*args</code> or <code>kwargs</code> are not supported as prompts. This restriction exists because FastMCP needs to generate a complete parameter schema for the MCP protocol, which isn't possible with variable argument lists.</p></details>

#### 装饰参数

<p v-pre>FastMCP 从功能推断出名称和描述时，您可以使用参数在 <code>@mcp.prompt</code> 装饰器中添加这些元数据：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>While FastMCP infers the name and description from your function, you can override these and add additional metadata using arguments to the <code>@mcp.prompt</code> decorator:</p></details>

`python`

<pre v-pre><code>from pydantic import Field&#10;&#10;@mcp.prompt(&#10;    name="analyze_data_request",          # Custom prompt name&#10;    description="Creates a request to analyze data with specific parameters",  # Custom description&#10;    tags={"analysis", "data"},            # Optional categorization tags&#10;    meta={"version": "1.1", "author": "data-team"}  # Custom metadata&#10;)&#10;def data_analysis_prompt(&#10;    data_uri: str = Field(description="The URI of the resource containing the data."),&#10;    analysis_type: str = Field(default="summary", description="Type of analysis.")&#10;) -&gt; str:&#10;    """This docstring is ignored when description is provided."""&#10;    return f"Please perform a '{analysis_type}' analysis on the data found at {data_uri}."</code></pre>

#### @prompt Decorator Arguments

<p v-pre><code>ParamField body="name" type="str | None"</code></p>

<p v-pre>通过 MCP 设置已公开的明显提示名称。 如果没有提供，请使用函数名</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sets the explicit prompt name exposed via MCP. If not provided, uses the function name</p></details>

<p v-pre><code>ParamField body="title" type="str | None"</code></p>

<p v-pre>提示的可读标题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A human-readable title for the prompt</p></details>

<p v-pre><code>ParamField body="description" type="str | None"</code></p>

<p v-pre>通过 MCP 提供公开的描述。 如果设置，函数的docstring 会被忽略以用于即时描述，尽管docstring- 衍生的参数描述仍然适用(参见参数描述).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provides the description exposed via MCP. If set, the function's docstring is ignored for the prompt description, though docstring-derived argument descriptions still apply (see Argument Descriptions).</p></details>

<p v-pre><code>ParamField body="tags" type="set[str] | None"</code></p>

<p v-pre>用于对提示进行分类的一组字符串。 这些可以被服务器使用，在某些情况下，也可以被客户端用来过滤或组可用的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A set of strings used to categorize the prompt. These can be used by the server and, in some cases, by clients to filter or group available prompts.</p></details>

<p v-pre><code>ParamField body="icons" type="list[Icon] | None"</code></p>

**引入版本**　2.13.0

<p v-pre>此提示的图标表达式的可选列表。 详细示例见图标</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional list of icon representations for this prompt. See Icons for detailed examples</p></details>

[图标](/mcp/fastmcp/servers/icons)

<p v-pre><code>ParamField body="meta" type="dict[str, Any] | None"</code></p>

**引入版本**　2.11.0

<p v-pre>有关提示的可选元信息。 此数据作为客户端的 <code>meta</code> 字段即时对象传递给 MCP 客户端，可用于自定义元数据，版本，或其他特定应用目的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional meta information about the prompt. This data is passed through to the MCP client as the <code>meta</code> field of the client-side prompt object and can be used for custom metadata, versioning, or other application-specific purposes.</p></details>

<p v-pre><code>ParamField body="version" type="str | int | None"</code></p>

**引入版本**　3.0.0

<p v-pre>此提示的可选版本标识符。 详情见版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional version identifier for this prompt. See Versioning for details.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

<p v-pre><code>ParamField body="auth" type="AuthCheck | list[AuthCheck] | None"</code></p>

<p v-pre>授权检查调用者必须经过才能看到并迅速发出信号。 详情见授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization checks the caller must pass to see and render the prompt. See Authorization for details.</p></details>

[授权](/mcp/fastmcp/servers/authorization)

#### 使用方法

<p v-pre>对于装饰实例或类方法，使用独立的 <code>@prompt</code> 装饰器，并注册约束方法。 见工具：对图案采用方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For decorating instance or class methods, use the standalone <code>@prompt</code> decorator and register the bound method. See Tools: Using with Methods for the pattern.</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

### 参数类型

**引入版本**　2.9.0

<p v-pre>MCP 规范要求所有迅速参数作为字符串传递，但 FastMCP 允许您使用打字的注释来更好的开发者体验。 当您使用复杂类型时，如 <code>list[int]</code> 或 <code>dict[str, str]</code> , FastMCP :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP specification requires that all prompt arguments be passed as strings, but FastMCP allows you to use typed annotations for better developer experience. When you use complex types like <code>list[int]</code> or <code>dict[str, str]</code>, FastMCP:</p></details>

<p v-pre>1. 自动将 MCP 客户端的字符串参数转换为预期类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Automatically converts string arguments from MCP clients to the expected types</p></details>

<p v-pre>2. 生成有用的描述，显示所需的 JSON 字符串格式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Generates helpful descriptions showing the exact JSON string format needed</p></details>

<p v-pre>3. 保留直接使用 -您仍可使用正确输入的参数调用提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Preserves direct usage - you can still call prompts with properly typed arguments</p></details>

<p v-pre>由于 MCP 规范只允许字符串参数，客户端需要知道用于复杂类型时使用的字符串格式。 FastMCP 解决这个问题的方法是用JSON schema信息自动增强参数描述，让人类和LLMs都清楚如何格式化他们的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Since the MCP specification only allows string arguments, clients need to know what string format to use for complex types. FastMCP solves this by automatically enhancing the argument descriptions with JSON schema information, making it clear to both humans and LLMs how to format their arguments.</p></details>

`python Python Code`

<pre v-pre><code>@mcp.prompt&#10;def analyze_data(&#10;    numbers: list[int],&#10;    metadata: dict[str, str], &#10;    threshold: float&#10;) -&gt; str:&#10;    """Analyze numerical data."""&#10;    avg = sum(numbers) / len(numbers)&#10;    return f"Average: {avg}, above threshold: {avg &gt; threshold}"</code></pre>

`json Resulting MCP Prompt`

<pre v-pre><code>{&#10;  "name": "analyze_data",&#10;  "description": "Analyze numerical data.",&#10;  "arguments": [&#10;    {&#10;      "name": "numbers",&#10;      "description": "Provide a value matching the following JSON schema: {\"items\":{\"type\":\"integer\"},\"type\":\"array\"}. Encode non-string values as JSON.",&#10;      "required": true&#10;    },&#10;    {&#10;      "name": "metadata", &#10;      "description": "Provide a value matching the following JSON schema: {\"additionalProperties\":{\"type\":\"string\"},\"type\":\"object\"}. Encode non-string values as JSON.",&#10;      "required": true&#10;    },&#10;    {&#10;      "name": "threshold",&#10;      "description": "Provide a value matching the following JSON schema: {\"type\":\"number\"}. Encode non-string values as JSON.",&#10;      "required": true&#10;    }&#10;  ]&#10;}</code></pre>

<p v-pre>MCP 客户端会用字符串参数调用此提示：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP clients will call this prompt with string arguments:</p></details>

`json`

<pre v-pre><code>{&#10;  "numbers": "[1, 2, 3, 4, 5]",&#10;  "metadata": "{\"source\": \"api\", \"version\": \"1.0\"}",&#10;  "threshold": "2.5"&#10;}</code></pre>

<p v-pre>但你还是可以直接用合适的类型称呼它：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>But you can still call it directly with proper types:</p></details>

`python`

<pre v-pre><code># This also works for direct calls&#10;prompt = await mcp.get_prompt("analyze_data")&#10;result = await prompt.render({&#10;    "numbers": [1, 2, 3, 4, 5],&#10;    "metadata": {"source": "api", "version": "1.0"}, &#10;    "threshold": 2.5&#10;})</code></pre>

**警告**

<p v-pre>使用此特性时，类型说明要简单。 复杂的巢类或自定义类可能无法可靠地从JSON字符串转换。 自动生成的图案描述是唯一一个获得关于预期格式的指南用户。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keep your type annotations simple when using this feature. Complex nested types or custom classes may not convert reliably from JSON strings. The automatically generated schema descriptions are the only guidance users receive about the expected format.</p></details>

<p v-pre>良好的选择： <code>list[int]</code> , <code>dict[str, str]</code> , <code>float</code> , <code>bool</code> 避免：复杂 Pydantic 模型，深筑巢结构，定制类</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Good choices: <code>list[int]</code>, <code>dict[str, str]</code>, <code>float</code>, <code>bool</code> Avoid: Complex Pydantic models, deeply nested structures, custom classes</p></details>

### 参数描述

**引入版本**　3.2.4

<p v-pre>FastMCP 解析函数的docstring以提取即时描述和每句参数描述。 谷歌，NumPy，和Sphinx风格都得到了支持：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP parses your function's docstring to extract the prompt description and per-argument descriptions. Google, NumPy, and Sphinx styles are all supported:</p></details>

`python`

<pre v-pre><code>@mcp.prompt&#10;def analyze_data(dataset: str, method: str = "summary") -&gt; str:&#10;    """Generate an analysis prompt for a dataset.&#10;&#10;    Args:&#10;        dataset: URI or identifier of the dataset to analyze.&#10;        method: Type of analysis to perform (summary, detailed, etc).&#10;    """&#10;    return f"Please perform a '{method}' analysis on {dataset}."</code></pre>

<p v-pre><code>Args</code> 节上方的自由形式文本——无论是单行还是多段——都成为了即时描述，每个参数的docstring条目成为了 MCP 协议中对应的 <code>PromptArgument</code> 上的描述。 诸如 <code>Returns</code> , <code>Raises</code> , <code>Example</code> 等节被排除于描述之外，但另有忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The free-form text above the <code>Args</code> section — whether a single line or multiple paragraphs — becomes the prompt description, and each argument's docstring entry becomes the description on the corresponding <code>PromptArgument</code> in the MCP protocol. Sections like <code>Returns</code>, <code>Raises</code>, and <code>Example</code> are excluded from the description but otherwise ignored.</p></details>

<p v-pre>如果一个论点已有明确的描述——通过 <code>Annotated[x, "..."]</code> 或 <code>Field(description=...)</code> ——则该描述优先于指针。 这使得逐渐采用基于docstring的描述是安全的：现有的说明继续有效，而docstrings填补了空白。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If an argument already has an explicit description — via <code>Annotated[x, "..."]</code> or <code>Field(description=...)</code> — that description takes precedence over the docstring. This makes it safe to adopt docstring-based descriptions incrementally: existing annotations keep working, and docstrings fill in the gaps.</p></details>

### 参数标题

**引入版本**　4.2.0

<p v-pre>一个参数的名称是客户端发送的，所以通常简称。 要显示客户端的可读标签，请给参数标题。 <code>Field(title=...)</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An argument's name is what clients send, so it is usually short. To show clients a human-readable label instead, give the parameter a title with <code>Field(title=...)</code>:</p></details>

`python`

<pre v-pre><code>from typing import Annotated&#10;&#10;from pydantic import Field&#10;&#10;&#10;@mcp.prompt&#10;def write_story(&#10;    topic: Annotated[str, Field(title="Story topic")],&#10;    tone: str = Field(default="playful", title="Tone of voice"),&#10;) -&gt; str:&#10;    return f"Write a {tone} short story about {topic}."</code></pre>

<p v-pre>标题成为 MCP 协议中对应的 <code>PromptArgument</code> 的 <code>title</code> . 无明确标题的论据不列一个。 代理保存其后端列表的参数标题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The title becomes the <code>title</code> of the corresponding <code>PromptArgument</code> in the MCP protocol. Arguments without an explicit title are listed without one. A proxy keeps the argument titles its backend lists.</p></details>

### 返回值

<p v-pre>即时函数必须返回其中一种类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompt functions must return one of these types:</p></details>

<p v-pre>- <code>str</code> :作为单一用户信息发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>str</code>: Sent as a single user message.</p></details>

<p v-pre>- <code>list[Message | str]</code> :信息序列(一次对话). 字符串自动转换为用户消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>list[Message | str]</code>: A sequence of messages (a conversation). Strings are auto-converted to user Messages.</p></details>

<p v-pre>- <code>PromptResult</code> :对消息，描述，和元数据的全面控制。 见下文《迅速反应》。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>PromptResult</code>: Full control over messages, description, and metadata. See PromptResult below.</p></details>

`python`

<pre v-pre><code>from fastmcp.prompts import Message&#10;&#10;@mcp.prompt&#10;def roleplay_scenario(character: str, situation: str) -&gt; list[Message]:&#10;    """Sets up a roleplaying scenario with initial messages."""&#10;    return [&#10;        Message(f"Let's roleplay. You are {character}. The situation is: {situation}"),&#10;        Message("Okay, I understand. I am ready. What happens next?", role="assistant")&#10;    ]</code></pre>

#### 消息

**引入版本**　3.0.0

<p v-pre><code>Message</code> 提供方便用户的包装器，用于自动串行的即时消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Message</code> provides a user-friendly wrapper for prompt messages with automatic serialization.</p></details>

`python`

<pre v-pre><code>from fastmcp.prompts import Message&#10;&#10;# String content (user role by default)&#10;Message("Hello, world!")&#10;&#10;# Explicit role&#10;Message("I can help with that.", role="assistant")&#10;&#10;# Auto-serialized to JSON text&#10;Message({"key": "value"})&#10;Message(["item1", "item2"])</code></pre>

<p v-pre><code>Message</code> 接受两个字段：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Message</code> accepts two fields:</p></details>

<p v-pre><code>content</code> - 消息内容。 弦直接通过。 MCP 内容块( <code>TextContent</code> , <code>ImageContent</code> , <code>AudioContent</code> , <code>ResourceLink</code> , <code>EmbeddedResource</code> )经过时没有变化。 其他类型(dict, list, BaseModel)自动JSON-serialized totext. 互联网档案馆的存檔，存档日期2013-09-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>content</code> - The message content. Strings pass through directly. MCP content blocks (<code>TextContent</code>, <code>ImageContent</code>, <code>AudioContent</code>, <code>ResourceLink</code>, and <code>EmbeddedResource</code>) pass through unchanged. Other types (dict, list, BaseModel) are automatically JSON-serialized to text.</p></details>

<p v-pre><code>role</code> - 消息角色，要么 <code>"user"</code> (默认)，要么 <code>"assistant"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>role</code> - The message role, either <code>"user"</code> (default) or <code>"assistant"</code>.</p></details>

#### 消息

<p v-pre><code>ParamField body="content" type="Any" required</code></p>

<p v-pre>内容数据。 字符串和 MCP 内容块( <code>TextContent</code> , <code>ImageContent</code> , <code>AudioContent</code> , <code>ResourceLink</code> , <code>EmbeddedResource</code> )经过时没有变化。 其他类型(dit, list, BaseModel)自动JSON-序列化。 信息角色。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The content data. Strings and MCP content blocks (<code>TextContent</code>, <code>ImageContent</code>, <code>AudioContent</code>, <code>ResourceLink</code>, <code>EmbeddedResource</code>) pass through unchanged. Other types (dict, list, BaseModel) are automatically JSON-serialized. The message role.</p></details>

#### PromptResult

**引入版本**　3.0.0

<p v-pre><code>PromptResult</code> 给予你对即时响应的明确控制：在消息和结果两个层面的多个消息，角色，和元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>PromptResult</code> gives you explicit control over prompt responses: multiple messages, roles, and metadata at both the message and result level.</p></details>

`python testskip`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.prompts import PromptResult, Message&#10;&#10;mcp = FastMCP(name="PromptServer")&#10;&#10;@mcp.prompt&#10;def code_review(code: str) -&gt; PromptResult:&#10;    """Returns a code review prompt with metadata."""&#10;    return PromptResult(&#10;        messages=[&#10;            Message(f"Please review this code:\n\n```\n{code}\n```"),&#10;            Message("I'll analyze this code for issues.", role="assistant"),&#10;        ],&#10;        description="Code review prompt",&#10;        meta={"review_type": "security", "priority": "high"}&#10;    )</code></pre>

<p v-pre>对于简单的案例，可以直接传递一个字符串给 <code>PromptResult</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For simple cases, you can pass a string directly to <code>PromptResult</code>:</p></details>

`python`

<pre v-pre><code>return PromptResult("Please help me with this task")  # auto-converts to single Message</code></pre>

#### PromptResult

<p v-pre><code>ParamField body="messages" type="str | list[Message]" required</code></p>

<p v-pre>消息归来。 字符串作为单一用户消息包住。 由此得出的可选结果。 Plain <code>str</code> 和 <code>list[Message | str]</code> 返回自动继承了即时定义描述，但一个明文 <code>PromptResult</code> 使用你通过这里的描述，否则它会不设。 结果级元数据，包含在 MCP 响应的 <code>_meta</code> 字段。 用于分类，优先级等运行时元数据，或者用于其他客户端特定数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Messages to return. Strings are wrapped as a single user Message. Optional description of this rendered prompt result. Plain <code>str</code> and <code>list[Message | str]</code> returns inherit the prompt definition description automatically, but an explicit <code>PromptResult</code> uses the description you pass here and otherwise leaves it unset. Result-level metadata, included in the MCP response's <code>_meta</code> field. Use this for runtime metadata like categorization, priority, or other client-specific data.</p></details>

**说明**

<p v-pre><code>PromptResult</code> 中的 <code>meta</code> 字段是针对此渲染响应的运行时间元数据。 这与 <code>@mcp.prompt(meta=&#123;...&#125;)</code> 中的 <code>meta</code> 参数是分开的，该参数提供了关于即时定义本身的静态元数据(在列出提示时返回).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>meta</code> field in <code>PromptResult</code> is for runtime metadata specific to this render response. This is separate from the <code>meta</code> parameter in <code>@mcp.prompt(meta=&#123;...&#125;)</code>, which provides static metadata about the prompt definition itself (returned when listing prompts).</p></details>

<p v-pre>您仍然可以从您的快速函数返回 plain <code>str</code> 或 <code>list[Message | str]</code> —— <code>PromptResult</code> 是用于您需要包含元数据时的选择。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can still return plain <code>str</code> or <code>list[Message | str]</code> from your prompt functions—<code>PromptResult</code> is opt-in for when you need to include metadata.</p></details>

### 要求 vs. 可选参数

<p v-pre>您函数签名中的参数被视为需要，除非它们具有默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters in your function signature are considered required unless they have a default value.</p></details>

`python`

<pre v-pre><code>@mcp.prompt&#10;def data_analysis_prompt(&#10;    data_uri: str,                        # Required - no default value&#10;    analysis_type: str = "summary",       # Optional - has default value&#10;    include_charts: bool = False          # Optional - has default value&#10;) -&gt; str:&#10;    """Creates a request to analyze data with specific parameters."""&#10;    prompt = f"Please perform a '{analysis_type}' analysis on the data found at {data_uri}."&#10;    if include_charts:&#10;        prompt += " Include relevant charts and visualizations."&#10;    return prompt</code></pre>

<p v-pre>在这个例子中，客户端*must* 提供 <code>data_uri</code> . 如果省略 <code>analysis_type</code> 或 <code>include_charts</code> ，则会使用他们的默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In this example, the client *must* provide <code>data_uri</code>. If <code>analysis_type</code> or <code>include_charts</code> are omitted, their default values will be used.</p></details>

### 组件可见度

**引入版本**　3.0.0

<p v-pre>您可以控制使用服务器级启用控制为客户端启用的提示。 已禁用提示在 <code>list_prompts</code> 中不出现，不能被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can control which prompts are enabled for clients using server-level enabled control. Disabled prompts don't appear in <code>list_prompts</code> and can't be called.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.prompt(tags={"public"})&#10;def public_prompt(topic: str) -&gt; str:&#10;    return f"Discuss: {topic}"&#10;&#10;@mcp.prompt(tags={"internal"})&#10;def internal_prompt() -&gt; str:&#10;    return "Internal system prompt"&#10;&#10;# Disable specific prompts by key&#10;mcp.disable(names={"internal_prompt"})&#10;&#10;# Disable prompts by tag&#10;mcp.disable(tags={"internal"})&#10;&#10;# Or use allowlist mode - only enable prompts with specific tags&#10;mcp.enable(tags={"public"}, only=True)</code></pre>

<p v-pre>参见全可见度控制API的可见度，包括密钥格式，基于标记的过滤，以及提供者级别的控制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Visibility for the complete visibility control API including key formats, tag-based filtering, and provider-level control.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

### 同步提示

<p v-pre>FastMCP 既支持标准( <code>def</code> )，又支持同步( <code>async def</code> )作为提示功能。 同步函数在线程池中自动运行，以避免阻断事件环路。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports both standard (<code>def</code>) and asynchronous (<code>async def</code>) functions as prompts. Synchronous functions automatically run in a threadpool to avoid blocking the event loop.</p></details>

`python`

<pre v-pre><code>import aiohttp&#10;&#10;# Synchronous prompt (runs in threadpool)&#10;@mcp.prompt&#10;def simple_question(question: str) -&gt; str:&#10;    """Generates a simple question to ask the LLM."""&#10;    return f"Question: {question}"&#10;&#10;# Asynchronous prompt&#10;@mcp.prompt&#10;async def data_based_prompt(data_id: str) -&gt; str:&#10;    """Generates a prompt based on data that needs to be fetched."""&#10;    # In a real scenario, you might fetch data from a database or API&#10;    async with aiohttp.ClientSession() as session:&#10;        async with session.get(f"https://api.example.com/data/{data_id}") as response:&#10;            data = await response.json()&#10;            return f"Analyze this data: {data['content']}"</code></pre>

<p v-pre>使用 <code>async def</code> 当您的快速函数像网络请求或数据库查询一样执行 I/O 操作时，因为 Async比线条池调度更有效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>async def</code> when your prompt function performs I/O operations like network requests or database queries, since async is more efficient than threadpool dispatch.</p></details>

### 访问 MCP 背景

**引入版本**　2.2.5

<p v-pre>提示可以通过 <code>Context</code> 对象获取额外的 MCP 信息和特性。 要访问它，请在您的快速函数中添加一个参数，其类型注释为 <code>Context</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts can access additional MCP information and features through the <code>Context</code> object. To access it, add a parameter to your prompt function with a type annotation of <code>Context</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP(name="PromptServer")&#10;&#10;@mcp.prompt&#10;async def generate_report_request(report_type: str, ctx: Context) -&gt; str:&#10;    """Generates a request for a report."""&#10;    return f"Please create a {report_type} report. Request ID: {ctx.request_id}"</code></pre>

<p v-pre>关于背景对象及其全部能力的完整文档，请参见背景文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For full documentation on the Context object and all its capabilities, see the Context documentation.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

### 通知

**引入版本**　2.9.1

<p v-pre>在服务器或提供者级别添加，删除，启用，或失效的提示不会通知连接的客户端。 客户在下次列出提示时看到更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Adding, removing, enabling, or disabling prompts at the server or provider level does not notify connected clients. Clients see the change the next time they list prompts.</p></details>

<p v-pre>要告诉每个客户端聆听快速更改，包括从后台任务中得知，拨打 <code>await mcp.notify_prompts_changed()</code> . 它的工作原理类似 <code>notify_tools_changed()</code> ，并且通过 <code>2026-07-28</code> 协议到达客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To tell every client listening for prompt changes, including from a background task, call <code>await mcp.notify_prompts_changed()</code>. It works like <code>notify_tools_changed()</code> and reaches clients on the <code>2026-07-28</code> protocol.</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

<p v-pre>对于握手时代的客户端，处理请求的工具可以通过发送 <code>notifications/prompts/list_changed</code> 本身来告诉调用会话。 通知只送达该届会议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For handshake-era clients, the tool handling a request can tell the calling session by sending <code>notifications/prompts/list_changed</code> itself. The notification reaches only that session.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.context import Context&#10;from mcp_types import PromptListChangedNotification&#10;&#10;mcp = FastMCP("Server")&#10;&#10;@mcp.tool&#10;async def unlock_extras(ctx: Context) -&gt; str:&#10;    def summarize(text: str) -&gt; str:&#10;        return f"Summarize: {text}"&#10;&#10;    mcp.prompt(summarize)&#10;    await ctx.send_notification(PromptListChangedNotification())&#10;    return "Extras unlocked"</code></pre>

<p v-pre>使用 <code>ctx.enable_components()</code> 和 <code>ctx.disable_components()</code> 自动发送这些通知而更改会话的可见度。 见客户通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session visibility changes made with <code>ctx.enable_components()</code> and <code>ctx.disable_components()</code> send these notifications automatically. See Client Notifications.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

<p v-pre>客户端可以使用消息处理器处理这些通知，以自动刷新其快速列表或更新其界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients can handle these notifications using a message handler to automatically refresh their prompt lists or update their interfaces.</p></details>

[通知](/mcp/fastmcp/clients/notifications)

## 请求输入

<p v-pre>提示可以在客户端提供信息前询问其信息。 在 MCP 2026-07-28 连接上，返回一个 <code>InputRequiredResult</code> 描述你需要的东西;客户端回答并重新发布 <code>prompts/get</code> ，你的功能在 <code>ctx.input_responses</code> 上再次运行。 完整的图案请参见征询输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A prompt can ask the client for information before it renders. On an MCP 2026-07-28 connection, return an <code>InputRequiredResult</code> describing what you need; the client answers and re-issues the <code>prompts/get</code>, and your function runs again with the answer on <code>ctx.input_responses</code>. See Elicitation for the full pattern.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

## 服务器行为

### 重复提示( E)

**引入版本**　2.1.0

<p v-pre>您可以配置 FastMCP 服务器如何处理两次相同的快报的注册尝试。 身份是组件的类型，名称，和版本一起，所以一个提示可能与工具共享一个名称，一个提示的两个版本共存。 <code>on_duplicate</code> 设置涵盖了每个组件类型，因此适用于与工具和资源并列的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can configure how the FastMCP server handles attempts to register the same prompt twice. Identity is the component's type, name, and version together, so a prompt may share a name with a tool, and two versions of one prompt coexist. The <code>on_duplicate</code> setting covers every component type, so it applies to prompts alongside tools and resources.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(&#10;    name="PromptServer",&#10;    on_duplicate="error"  # Raise an error on an exact duplicate&#10;)&#10;&#10;@mcp.prompt&#10;def greeting(): return "Hello, how can I help you today?"&#10;&#10;# This registration attempt will raise a ValueError because&#10;# "greeting" is already registered and the behavior is "error".&#10;# @mcp.prompt&#10;# def greeting(): return "Hi there! What can I do for you?"</code></pre>

<p v-pre>重复行为选项有：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The duplicate behavior options are:</p></details>

<p v-pre>- <code>"warn"</code> (默认):记录一个警告，新的提示取代旧的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"warn"</code> (default): Logs a warning, and the new prompt replaces the old one.</p></details>

<p v-pre>- <code>"error"</code> :提出 <code>ValueError</code> ，防止重复登记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"error"</code>: Raises a <code>ValueError</code>, preventing the duplicate registration.</p></details>

<p v-pre>- <code>"replace"</code> :静悄悄地用新单词取代现有的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"replace"</code>: Silently replaces the existing prompt with the new one.</p></details>

<p v-pre>- <code>"ignore"</code> :保持原创的即时状态，忽略新的注册尝试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"ignore"</code>: Keeps the original prompt and ignores the new registration attempt.</p></details>

## 版本管理

**引入版本**　3.0.0

<p v-pre>提示支持版本化，允许您在同一名称下维护多个执行，而客户端则自动接收最高版本。 版本比较、检索和迁移模式的完整文件见版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts support versioning, allowing you to maintain multiple implementations under the same name while clients automatically receive the highest version. See Versioning for complete documentation on version comparison, retrieval, and migration patterns.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
