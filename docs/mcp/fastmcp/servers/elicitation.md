---
title: "向用户征询输入"
editLink: false
prev: false
next: false
outline: 2
---

# 向用户征询输入

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/elicitation.mdx) · [中文站对照](https://fastmcp.cn/servers/elicitation)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>在工具运行时，询问用户在握手和现代协议上输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ask users for input while a tool is running, on both the handshake and modern protocols.</p></details>

**引入版本**　2.10.0

<p v-pre>用户引领允许 MCP 服务器在工具执行期间请求用户输入。 工具可以交互方式要求缺失参数、澄清或视需要要求附加上下文，而不是要求所有投入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>User elicitation allows MCP servers to request input from users during tool execution. Instead of requiring all inputs upfront, tools can interactively ask for missing parameters, clarification, or additional context as needed.</p></details>

<p v-pre>以电子化方式使工具能够要求用户在任务中段提供具体信息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Elicitation enables tools to request specific information from users mid-task:</p></details>

<p v-pre>- 缺少参数：要求提供最初没有提供的必要信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Missing parameters: Ask for required information not provided initially</p></details>

<p v-pre>- 澄清请求：获得用户确认或选择模棱两可的情况</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Clarification requests: Get user confirmation or choices for ambiguous scenarios</p></details>

<p v-pre>- 逐步披露：逐步收集复杂信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Progressive disclosure: Collect complex information step-by-step</p></details>

<p v-pre>- 动态工作流程：根据用户的回应调整工具行为</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Dynamic workflows: Adapt tool behavior based on user responses</p></details>

<p v-pre>例如，一个文件管理工具可能会问"我应该创建哪个目录?"或者一个数据分析工具可能会问"我应该分析什么日期范围?".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, a file management tool might ask "Which directory should I create?" or a data analysis tool might request "What date range should I analyze?"</p></details>

## 使用哪种方法

<p v-pre>用户通过两种不同的方式，取决于协议时代的连接：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Elicitation reaches the user two different ways, depending on the protocol era the connection negotiated:</p></details>

<p v-pre>-在握手时代的连接( 2025-11-25 )，一个运行的工具调用 <code>ctx.elicit()</code> . 工具暂停中执行，服务器通过会话后通道发送请求，工具随答案恢复。 这是最初的引申API，本页其他部分的上半部分则全覆盖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- On handshake-era connections (≤ 2025-11-25), a running tool calls <code>ctx.elicit()</code>. The tool pauses mid-execution, the server sends a request over the session back-channel, and the tool resumes with the answer. This is the original elicitation API and the rest of this page's first half covers it in full.</p></details>

<p v-pre>-在现代协议( 2026-07-28 )上，后通道已经消失——服务器启动的请求从电线上移除( SEP - 2322，无状态从 SEP - 2575)，因此一个工具不能发出请求中执行和封杀答案。 而不是一个工具通过* 返回* 来要求输入，描述它需要什么;每回合通常都会完成，客户会发出新的调用，并附上答案。 这是安全模式，在下半场覆盖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- On the modern protocol (2026-07-28), that back-channel is gone — server-initiated requests were removed from the wire (SEP-2322, with statelessness from SEP-2575), so a tool cannot issue a request mid-execution and block on the answer. Instead a tool asks for input by *returning* a description of what it needs; each round completes normally and the client issues a new call with the answer attached. This is the guard pattern, covered in the second half.</p></details>

<p v-pre>时代门严格： <code>ctx.elicit()</code> 只用握手连接，守门模式只用现代的。 一个后台任务也用守备模式收集输入; <code>ctx.elicit()</code> 提高在1内。 一种工具如果将一个守护结果返回到握手连接上——或者称 <code>ctx.elicit()</code> 现代连接上，则会产生一个明显的时代错误，而不是模糊的失败。 一个服务于两个时代的服务器可能需要双路径;分支在 <code>ctx.request_context.protocol_version</code> 上选择正确的路径。 <code>fastmcp.Client</code> 驱动器以自动谈判的连接为准。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The era gate is strict: <code>ctx.elicit()</code> only works on handshake connections, and the guard pattern only works on modern ones. A background task also gathers input with the guard pattern; <code>ctx.elicit()</code> raises inside one. A tool that returns a guard result on a handshake connection — or calls <code>ctx.elicit()</code> on a modern one — raises a clear era error rather than failing obscurely. A server that serves both eras may need both paths; branch on <code>ctx.request_context.protocol_version</code> to pick the right one. <code>fastmcp.Client</code> drives whichever the connection negotiated automatically.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

## 请求对握手连接进行输入

<p v-pre>在任何工具函数中使用 <code>ctx.elicit()</code> 方法，请求用户在握手时代连接上输入。 指定要显示的消息和您期望的响应类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the <code>ctx.elicit()</code> method within any tool function to request user input on a handshake-era connection. Specify the message to display and the type of response you expect.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;from dataclasses import dataclass&#10;&#10;mcp = FastMCP("Elicitation Server")&#10;&#10;@dataclass&#10;class UserInfo:&#10;    name: str&#10;    age: int&#10;&#10;@mcp.tool&#10;async def collect_user_info(ctx: Context) -&gt; str:&#10;    """Collect user information through interactive prompts."""&#10;    result = await ctx.elicit(&#10;        message="Please provide your information",&#10;        response_type=UserInfo&#10;    )&#10;&#10;    if result.action == "accept":&#10;        user = result.data&#10;        return f"Hello {user.name}, you are {user.age} years old"&#10;    elif result.action == "decline":&#10;        return "Information not provided"&#10;    else:  # cancel&#10;        return "Operation cancelled"</code></pre>

<p v-pre>引出结果包含一个 <code>action</code> 字段，说明用户是如何回应的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The elicitation result contains an <code>action</code> field indicating how the user responded:</p></details>

<table v-pre><tbody><tr><th>行动</th><th>描述</th></tr><tr><td><code>accept</code></td><td>用户提供有效输入数据 <code>data</code></td></tr><tr><td><code>decline</code></td><td>用户选择不提供请求的信息</td></tr><tr><td><code>cancel</code></td><td>用户取消了整个操作</td></tr></tbody></table>

<p v-pre>FastMCP 还为模式匹配提供了类型化的结果类：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP also provides typed result classes for pattern matching:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.elicitation import (&#10;    AcceptedElicitation,&#10;    DeclinedElicitation,&#10;    CancelledElicitation,&#10;)&#10;&#10;@mcp.tool&#10;async def pattern_example(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit("Enter your name:", response_type=str)&#10;&#10;    match result:&#10;        case AcceptedElicitation(data=name):&#10;            return f"Hello {name}!"&#10;        case DeclinedElicitation():&#10;            return "No name provided"&#10;        case CancelledElicitation():&#10;            return "Operation cancelled"</code></pre>

### 多回合以利

<p v-pre>各种工具可以发出多次征集呼吁，以逐步收集信息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools can make multiple elicitation calls to gather information progressively:</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;async def plan_meeting(ctx: Context) -&gt; str:&#10;    """Plan a meeting by gathering details step by step."""&#10;&#10;    title_result = await ctx.elicit("What's the meeting title?", response_type=str)&#10;    if title_result.action != "accept":&#10;        return "Meeting planning cancelled"&#10;&#10;    duration_result = await ctx.elicit("Duration in minutes?", response_type=int)&#10;    if duration_result.action != "accept":&#10;        return "Meeting planning cancelled"&#10;&#10;    priority_result = await ctx.elicit(&#10;        "Is this urgent?",&#10;        response_type=["yes", "no"]&#10;    )&#10;    if priority_result.action != "accept":&#10;        return "Meeting planning cancelled"&#10;&#10;    urgent = priority_result.data == "yes"&#10;    return f"Meeting '{title_result.data}' for {duration_result.data} minutes (Urgent: {urgent})"</code></pre>

### 客户需求

<p v-pre>以利诱导需要客户端执行一个引引线处理器。 如果客户端不支持引证，给 <code>ctx.elicit()</code> 的调用会引发一个错误，表明引证不支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Elicitation requires the client to implement an elicitation handler. If a client doesn't support elicitation, calls to <code>ctx.elicit()</code> will raise an error indicating that elicitation is not supported.</p></details>

<p v-pre>有关客户如何处理这些请求的详情，请参见客户 Eliliction.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Client Elicitation for details on how clients handle these requests.</p></details>

[征询用户输入](/mcp/fastmcp/clients/elicitation)

## 图表和反应类型

<p v-pre>服务器必须向客户端发送一个计划，说明它响应引出请求而期望的数据类型。 MCP 光谱只支持一个有限的子集 JSON Schema 类型来进行引申反应——具体来说是具有原始属性的JSON对象，包括 <code>string</code> , <code>number</code> (或 <code>integer</code> ], <code>boolean</code> ，以及 <code>enum</code> 字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server must send a schema to the client indicating the type of data it expects in response to the elicitation request. The MCP spec only supports a limited subset of JSON Schema types for elicitation responses—specifically JSON objects with primitive properties including <code>string</code>, <code>number</code> (or <code>integer</code>), <code>boolean</code>, and <code>enum</code> fields.</p></details>

<p v-pre>FastMCP 使得要求更宽泛的种类，包括scalars(例如。 <code>str</code> )或完全没有反应，通过自动将其包在 MCP -兼容对象计划中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP makes it easy to request a broader range of types, including scalars (e.g. <code>str</code>) or no response at all, by automatically wrapping them in MCP-compatible object schemas.</p></details>

### scalar 类型

<p v-pre>您可以请求简单的scalar数据类型进行基础输入，例如字符串，整数，或布尔。 当您请求一个scalar类型时， FastMCP 会自动将其包在一个对象的图案中，用于 MCP spec 兼容性。 客户端会看到一个请求请求类型中单一的"值"字段的图案。 一旦客户端响应，所提供的对象会被"解封"，而直接返回的scalar值在 <code>data</code> 字段中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can request simple scalar data types for basic input, such as a string, integer, or boolean. When you request a scalar type, FastMCP automatically wraps it in an object schema for MCP spec compatibility. Clients will see a schema requesting a single "value" field of the requested type. Once clients respond, the provided object is "unwrapped" and the scalar value is returned directly in the <code>data</code> field.</p></details>

`python titleString`

<pre v-pre><code>@mcp.tool&#10;async def get_user_name(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit("What's your name?", response_type=str)&#10;&#10;    if result.action == "accept":&#10;        return f"Hello, {result.data}!"&#10;    return "No name provided"</code></pre>

`python titleInteger`

<pre v-pre><code>@mcp.tool&#10;async def pick_a_number(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit("Pick a number!", response_type=int)&#10;&#10;    if result.action == "accept":&#10;        return f"You picked {result.data}"&#10;    return "No number provided"</code></pre>

`python titleBoolean`

<pre v-pre><code>@mcp.tool&#10;async def pick_a_boolean(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit("True or false?", response_type=bool)&#10;&#10;    if result.action == "accept":&#10;        return f"You picked {result.data}"&#10;    return "No boolean provided"</code></pre>

#### 自定义字段标签

**引入版本**　3.3.0

<p v-pre>当 FastMCP 包一个scalar, <code>Literal</code> , <code>Enum</code> ，或其中一种受限制的选项的短手时，包头的 <code>value</code> 属性默认被贴上 <code>"Value"</code> ——一些客户端(包括VS代码)直接在UI中使该标签成为了。 传 <code>response_title</code> 和 <code>response_description</code> 以覆其上：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When FastMCP wraps a scalar, <code>Literal</code>, <code>Enum</code>, or one of the constrained-option shorthands, the wrapper's <code>value</code> property is labelled <code>"Value"</code> by default — and some clients (including VS Code) render that label directly in the UI. Pass <code>response_title</code> and <code>response_description</code> to override it:</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;async def confirm_purchase(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit(&#10;        "Buy 1x Baguette?",&#10;        response_type=bool,&#10;        response_title="Confirm purchase",&#10;        response_description="Approve this transaction?",&#10;    )&#10;    if result.action == "accept":&#10;        return "Purchased" if result.data else "Declined"&#10;    return "No response"</code></pre>

<p v-pre>这些论据仅在 FastMCP 添加包件时才适用。 对于结构化的响应( <code>BaseModel</code> ，数据类， <code>TypedDict</code> )，通过 <code>Field(title=..., description=...)</code> -通过 <code>response_title</code> 或 <code>response_description</code> ，将单个字段的元数据设定在模型类型起 <code>TypeError</code> 的同时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These arguments only apply when FastMCP is adding the wrapper. For structured responses (<code>BaseModel</code>, dataclass, <code>TypedDict</code>), set the metadata on the individual fields via <code>Field(title=..., description=...)</code> — passing <code>response_title</code> or <code>response_description</code> alongside a model type raises <code>TypeError</code>.</p></details>

### 确认

<p v-pre><code>response_type</code> 需要这样。 当您想要的只是一个是/否的答案时，请求一个 <code>bool</code> 而不是一个空的计数——空的计数让客户端没有任何可渲染的，一些客户端显示一个空的，不起作用的形式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>response_type</code> is required. When all you want is a yes/no answer, ask for a <code>bool</code> rather than an empty schema — an empty schema gives the client nothing to render, and some clients show an empty, non-functional form.</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;async def approve_action(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit("Approve this action?", response_type=bool)&#10;&#10;    if result.action == "accept" and result.data:&#10;        return "Action approved"&#10;    raise ValueError("Action rejected")</code></pre>

### 限制选项

<p v-pre>使用 <code>Literal</code> 类型， Python enum，或以字符串列表作为方便快捷键来约束用户对特定一组值的反应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Constrain the user's response to a specific set of values using a <code>Literal</code> type, Python enum, or a list of strings as a convenient shortcut.</p></details>

`python titleList of strings`

<pre v-pre><code>@mcp.tool&#10;async def set_priority(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit(&#10;        "What priority level?",&#10;        response_type=["low", "medium", "high"],&#10;    )&#10;&#10;    if result.action == "accept":&#10;        return f"Priority set to: {result.data}"&#10;    return "No priority set"</code></pre>

`python titleLiteral type`

<pre v-pre><code>from typing import Literal&#10;&#10;@mcp.tool&#10;async def set_priority(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit(&#10;        "What priority level?",&#10;        response_type=Literal["low", "medium", "high"]&#10;    )&#10;&#10;    if result.action == "accept":&#10;        return f"Priority set to: {result.data}"&#10;    return "No priority set"</code></pre>

`python titlePython enum`

<pre v-pre><code>from enum import Enum&#10;&#10;class Priority(Enum):&#10;    LOW = "low"&#10;    MEDIUM = "medium"&#10;    HIGH = "high"&#10;&#10;@mcp.tool&#10;async def set_priority(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit("What priority level?", response_type=Priority)&#10;&#10;    if result.action == "accept":&#10;        return f"Priority set to: {result.data.value}"&#10;    return "No priority set"</code></pre>

### 多选择

**引入版本**　2.14.0

<p v-pre>通过将您的选择包成额外的列表级别来启用多选择。 这使得用户可以从可用的选项中选择多个值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable multi-select by wrapping your choices in an additional list level. This allows users to select multiple values from the available options.</p></details>

`python titleList of strings`

<pre v-pre><code>@mcp.tool&#10;async def select_tags(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit(&#10;        "Choose tags",&#10;        response_type=[["bug", "feature", "documentation"]]  # Note: list of a list&#10;    )&#10;&#10;    if result.action == "accept":&#10;        tags = result.data&#10;        return f"Selected tags: {', '.join(tags)}"&#10;    return "No tags selected"</code></pre>

`python titlelistEnum type`

<pre v-pre><code>from enum import Enum&#10;&#10;class Tag(Enum):&#10;    BUG = "bug"&#10;    FEATURE = "feature"&#10;    DOCS = "documentation"&#10;&#10;@mcp.tool&#10;async def select_tags(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit(&#10;        "Choose tags",&#10;        response_type=list[Tag]&#10;    )&#10;    if result.action == "accept":&#10;        tags = [tag.value for tag in result.data]&#10;        return f"Selected: {', '.join(tags)}"&#10;    return "No tags selected"</code></pre>

### 标题选项

**引入版本**　2.14.0

<p v-pre>为了更好的UI显示，提供enum选项的人类可读标题。 FastMCP 生成 SEP -1330 符合的计数，使用 <code>oneOf</code> 模式，并带有 <code>const</code> 和 <code>title</code> 字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For better UI display, provide human-readable titles for enum options. FastMCP generates SEP-1330 compliant schemas using the <code>oneOf</code> pattern with <code>const</code> and <code>title</code> fields.</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;async def set_priority(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit(&#10;        "What priority level?",&#10;        response_type={&#10;            "low": {"title": "Low Priority"},&#10;            "medium": {"title": "Medium Priority"},&#10;            "high": {"title": "High Priority"}&#10;        }&#10;    )&#10;&#10;    if result.action == "accept":&#10;        return f"Priority set to: {result.data}"&#10;    return "No priority set"</code></pre>

<p v-pre>对于带有标题的多选题，请将命令包入列表中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For multi-select with titles, wrap the dict in a list:</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;async def select_priorities(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit(&#10;        "Choose priorities",&#10;        response_type=[{&#10;            "low": {"title": "Low Priority"},&#10;            "medium": {"title": "Medium Priority"},&#10;            "high": {"title": "High Priority"}&#10;        }]&#10;    )&#10;&#10;    if result.action == "accept":&#10;        return f"Selected: {', '.join(result.data)}"&#10;    return "No priorities selected"</code></pre>

### 结构性答复

<p v-pre>使用数据类，打字型，或 Pydantic 模型作为响应类型，请求获得结构化数据，并具有多个字段。 注意 MCP 光谱仅支持带有scalar(弦，数，布尔)或enum属性的浅层对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Request structured data with multiple fields by using a dataclass, typed dict, or Pydantic model as the response type. Note that the MCP spec only supports shallow objects with scalar (string, number, boolean) or enum properties.</p></details>

`python`

<pre v-pre><code>from dataclasses import dataclass&#10;from typing import Literal&#10;&#10;@dataclass&#10;class TaskDetails:&#10;    title: str&#10;    description: str&#10;    priority: Literal["low", "medium", "high"]&#10;    due_date: str&#10;&#10;@mcp.tool&#10;async def create_task(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit(&#10;        "Please provide task details",&#10;        response_type=TaskDetails&#10;    )&#10;&#10;    if result.action == "accept":&#10;        task = result.data&#10;        return f"Created task: {task.title} (Priority: {task.priority})"&#10;    return "Task creation cancelled"</code></pre>

### 默认值

**引入版本**　2.14.0

<p v-pre>提供使用 Pydantic <code>Field(default=...)</code> 的导出字段的默认值。 客户端会使用这些默认值预先聚集形成字段。 带有默认值的字段自动标记为可选。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provide default values for elicitation fields using Pydantic's <code>Field(default=...)</code>. Clients will pre-populate form fields with these defaults. Fields with default values are automatically marked as optional.</p></details>

`python`

<pre v-pre><code>from pydantic import BaseModel, Field&#10;from enum import Enum&#10;&#10;class Priority(Enum):&#10;    LOW = "low"&#10;    MEDIUM = "medium"&#10;    HIGH = "high"&#10;&#10;class TaskDetails(BaseModel):&#10;    title: str = Field(description="Task title")&#10;    description: str = Field(default="", description="Task description")&#10;    priority: Priority = Field(default=Priority.MEDIUM, description="Task priority")&#10;&#10;@mcp.tool&#10;async def create_task(ctx: Context) -&gt; str:&#10;    result = await ctx.elicit("Please provide task details", response_type=TaskDetails)&#10;    if result.action == "accept":&#10;        return f"Created: {result.data.title}"&#10;    return "Task creation cancelled"</code></pre>

<p v-pre>默认值被支持用于字符串，整数，数字，布尔数和enums.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default values are supported for strings, integers, numbers, booleans, and enums.</p></details>

## 现代协议的启示

**引入版本**　4.0.0

<p v-pre>现代协议( NAME OF ) 2026-07-28 )删除服务器启动的后通道 <code>ctx.elicit()</code> 取决于( SEP -2322年，无状态者来自 SEP -2575)，所以运行的工具无法到达用户的中执行。 以利引语传递给用户的方式不同：一个工具通过*返回* 来要求输入，说明它需要什么。 这个返回值通常会完成调用——结果恰好是 <code>InputRequiredResult</code> 描述一个请求而不是一个最终的答案。 客户端满足请求，并发布新工具调用，并附上答案，工具再次从顶端运行，看到答案，或者要求下一件事，或者返回最终结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The modern protocol (2026-07-28) removes the server-initiated back-channel that <code>ctx.elicit()</code> depends on (SEP-2322, with statelessness from SEP-2575), so a running tool has no way to reach the user mid-execution. Elicitation reaches the user a different way: a tool asks for input by *returning* a description of what it needs. That return value completes the call normally — the result just happens to be an <code>InputRequiredResult</code> describing a request rather than a final answer. The client fulfils the request and issues a new tool call with the answer attached, and the tool runs again from the top, sees the answer, and either asks for the next thing or returns its final result.</p></details>

<p v-pre>每回合都是完整独立的请求 – 响应周期：工具在回合之间没有状态，服务器上没有任何东西在它们之间活着等待。 这使得无状态、无服务器和负载均衡部署的诱导工作无法保证在同一工作进程身上着陆两发子弹。 预订工具可以要求目的地，然后是日期，然后确认，按工作需要的轮数，而不在两者之间保持连接或服务器侧会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every round is a complete, independent request→response cycle: the tool holds no state between rounds, and nothing on the server stays alive waiting between them. That makes elicitation work on stateless, serverless, and load-balanced deployments where no two rounds are guaranteed to land on the same worker. A booking tool can ask for a destination, then a date, then confirm, across as many rounds as the work requires, without keeping a connection or a server-side session alive in between.</p></details>

**说明**

<p v-pre>这个模式需要 MCP 2026-07-28 连接。 <code>InputRequiredResult</code> 结果类型在早期的协议版本中不存在;在握手时代连接上返回一个的工具会产生明显的错误(见协议要求). 使用这些连接，代替 <code>ctx.elicit()</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This pattern requires an MCP 2026-07-28 connection. The <code>InputRequiredResult</code> result type does not exist on earlier protocol versions; a tool that returns one on a handshake-era connection raises a clear error (see Protocol requirements). On those connections, use <code>ctx.elicit()</code> instead.</p></details>

### 工作原理

<p v-pre>以此方式要求输入的工具是守护：每轮从顶部重播，检查所需的答案是否存在，或者要求更多或者收益。 这些回合中的每一轮都是普通的工具调用，运行完整的请求路径——包含中件链——并像其他任何结果一样返回;框架不将调用在回合之间打开。 它检查两个请求范围属性在 <code>Context</code> 决定该怎么办：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool that asks for input this way is a guard: each round it re-runs from the top, checks whether the answers it needs are present, and either asks for more or proceeds. Each of those rounds is an ordinary tool call that runs the full request path — middleware chain included — and returns a result like any other; the framework does not hold the call open between rounds. It inspects two request-scoped properties on the <code>Context</code> to decide what to do:</p></details>

<p v-pre>- <code>ctx.input_responses</code> ——客户对您在上一回合中要求的答案。 首轮(还没有问到)是 <code>None</code> ,</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.input_responses</code> — the client's answers to what you asked on a previous round. It is <code>None</code> on the very first round (nothing has been asked yet) and a mapping of answers on later rounds.</p></details>

<p v-pre>- <code>ctx.request_state</code> ——一个小不透明弦，可以从一发到下一发。 就是这样 <code>None</code> 第一轮，你把最后放进去的东西回放 <code>InputRequiredResult.request_state</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.request_state</code> — a small opaque string you can carry from one round to the next. It is <code>None</code> on the first round and echoes back whatever you last put in <code>InputRequiredResult.request_state</code>.</p></details>

<p v-pre>要请求输入，返回一个 <code>InputRequiredResult</code> ，其 <code>input_requests</code> 地图描述了运行请求——最常见的是引申。 每个请求都有密钥;客户端的答案在 <code>ctx.input_responses</code> 中回到同一个密钥下。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To ask for input, return an <code>InputRequiredResult</code> whose <code>input_requests</code> map describes the requests to run — most commonly an elicitation. Each request has a key; the client's answer comes back under the same key in <code>ctx.input_responses</code>.</p></details>

<p v-pre>以下工具记录了一次跨越三轮的飞行：它要求目的地，然后要求日期(将目的地向前)，然后确认预订。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The following tool books a flight across three rounds: it asks for a destination, then asks for a date (carrying the destination forward), then confirms the booking.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;from mcp.types import InputRequiredResult, ElicitRequest, ElicitRequestFormParams&#10;&#10;mcp = FastMCP("Booking Server")&#10;&#10;&#10;def ask(key: str, message: str, field: str, request_state: str | None = None) -&gt; InputRequiredResult:&#10;    """Build an InputRequiredResult that elicits a single text field."""&#10;    params = ElicitRequestFormParams(&#10;        message=message,&#10;        requested_schema={&#10;            "type": "object",&#10;            "properties": {field: {"type": "string"}},&#10;            "required": [field],&#10;        },&#10;    )&#10;    elicitation = ElicitRequest(method="elicitation/create", params=params)&#10;    return InputRequiredResult(&#10;        result_type="input_required",&#10;        input_requests={key: elicitation},&#10;        request_state=request_state,&#10;    )&#10;&#10;&#10;@mcp.tool&#10;async def book_flight(ctx: Context) -&gt; str | InputRequiredResult:&#10;    responses = ctx.input_responses&#10;&#10;    if responses is None:&#10;        return ask("destination", "Where would you like to fly?", "destination")&#10;&#10;    if "destination" in responses:&#10;        destination = responses["destination"].content["destination"]&#10;        return ask(&#10;            "date",&#10;            f"When would you like to fly to {destination}?",&#10;            "date",&#10;            request_state=f"dest={destination}",&#10;        )&#10;&#10;    destination = ctx.request_state.split("=", 1)[1]&#10;    date = responses["date"].content["date"]&#10;    return f"Booked a flight to {destination} on {date}"</code></pre>

<p v-pre>工具运行三次，以进行一个逻辑调用。 首跑 <code>ctx.input_responses</code> 是 <code>None</code> ，所以要求目的地。 第二次运行时，目的地已经存在，因此它要求一个日期，并将目的地藏在 <code>request_state</code> 中。 第三跑时日期已到，因此它读出目的地回 <code>ctx.request_state</code> 并返回预订。 每回合都是一次新鲜的处决——工具在回合之间没有自己的状态;它需要的每件事物都是按请求旅行的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool runs three times for one logical call. On the first run <code>ctx.input_responses</code> is <code>None</code>, so it asks for a destination. On the second run the destination is present, so it asks for a date and stashes the destination in <code>request_state</code>. On the third run the date is present, so it reads the destination back out of <code>ctx.request_state</code> and returns the booking. Each round is a fresh execution — the tool holds no state of its own between rounds; everything it needs travels on the request.</p></details>

### 读取答案

<p v-pre><code>ctx.input_responses</code> 中的每个值都是客户端对一个请求的结果，由你给出的密钥键键来键入。 引引词，即 <code>ElicitResult</code> 带 <code>action</code> 和(在被接受时) <code>content</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each value in <code>ctx.input_responses</code> is the client's result for one request, keyed by the key you gave it. For an elicitation, that is an <code>ElicitResult</code> with an <code>action</code> and (when accepted) <code>content</code>:</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;async def confirm(ctx: Context) -&gt; str:&#10;    responses = ctx.input_responses&#10;    if responses is None:&#10;        return ask("ok", "Proceed?", "ok")&#10;&#10;    answer = responses["ok"]&#10;    if answer.action != "accept":&#10;        return "Cancelled."&#10;    return f"Proceeding with {answer.content['ok']}"</code></pre>

<p v-pre>总是在读 <code>answer.content</code> 之前检查 <code>answer.action</code> :客户端可能拒绝或取消，在这种情况下 <code>content</code> 缺席。 衰落是正常的答案，而不是错误——它像其他回合一样被送到你的工具，这样你就可以有意地处理它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Always check <code>answer.action</code> before reading <code>answer.content</code>: a client may decline or cancel, in which case <code>content</code> is absent. A decline is a normal answer, not an error — it is delivered to your tool like any other round so you can handle it deliberately.</p></details>

### 从客户端驱动循环

<p v-pre><code>fastmcp.Client</code> 自动驱动整个循环。 在2026年时代的连接上连接(默认 <code>mode="auto"</code> 在服务器支持时谈判一个)，并给它一个引出处理器;它满足了每回合的请求，并重试，直到工具返回最终结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp.Client</code> drives the whole loop automatically. Connect on a 2026-era connection (the default <code>mode="auto"</code> negotiates one when the server supports it) and give it an elicitation handler; it fulfils each round's requests and retries until the tool returns its final result.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.elicitation import ElicitResult&#10;&#10;&#10;async def handler(message, response_type, params, ctx):&#10;    if "Where" in message:&#10;        return ElicitResult(action="accept", content=response_type(destination="Paris"))&#10;    return ElicitResult(action="accept", content=response_type(date="2026-08-01"))&#10;&#10;&#10;async with Client(mcp, mode="auto", elicitation_handler=handler) as client:&#10;    result = await client.call_tool("book_flight", {})&#10;    print(result.data)  # "Booked a flight to Paris on 2026-08-01"</code></pre>

<p v-pre>客户端会封顶它会驾驶的弹数( <code>input_required_max_rounds</code> ，默认为10)，因此一个行为不检的守护者不能永远循环;超过它会引起一个错误而不是挂。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client caps the number of rounds it will drive (<code>input_required_max_rounds</code>, default 10) so a misbehaving guard cannot loop forever; exceeding it raises an error rather than hanging.</p></details>

### 横跨各轮的载运状态

<p v-pre><code>request_state</code> 您返回的在到达电线之前被框架封存，并在工具再次运行之前解封并核实。 您的工具只读过薄荷- 客户端收到一个它不能读到的不透明的代币，而一个被篡改，过期，或者被另一个服务器刻制的代币在您的工具看到之前被否决了。 你从不自找麻烦的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>request_state</code> you return is sealed by the framework before it reaches the wire and unsealed and verified before your tool runs again. Your tool only ever mints and reads plaintext — the client receives an opaque token it cannot read, and a token that has been tampered with, has expired, or was minted by a different server is rejected before your tool sees it. You never call any crypto yourself.</p></details>

<p v-pre>因为封印是自动的， <code>request_state</code> 是一个安全的地方，可以将计算值向前移动，而不是每回合重新运算。 保持小——每条腿上通过客户端进行往返。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because sealing is automatic, <code>request_state</code> is a safe place to carry a computed value forward instead of re-deriving it each round. Keep it small — it round-trips through the client on every leg.</p></details>

#### 多层部署

<p v-pre>默认情况下，每个服务器进程封条都会在每进程ephemeral键下。 这对于单流程部署来说是正确的( stdio ，一个HTTP工作进程)，但这意味着一个流程的状态定点被另一个流程拒绝——所以横向的部署，即连续的回合可以降落在不同复制品上，需要共享的密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default each server process seals under a per-process ephemeral key. That is correct for single-process deployments (stdio, one HTTP worker), but it means state minted by one process is rejected by another — so a horizontally scaled deployment, where consecutive rounds may land on different replicas, needs a shared key.</p></details>

<p v-pre>通过 <code>request_state_security</code> ，给每一份复制品都提供相同的密钥(或密钥环):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Give every replica the same key (or key ring) via <code>request_state_security</code>:</p></details>

`python`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from mcp.server.request_state import RequestStateSecurity&#10;&#10;mcp = FastMCP(&#10;    "Booking Server",&#10;    request_state_security=RequestStateSecurity(keys=[os.environ["REQUEST_STATE_KEY"].encode()]),&#10;)</code></pre>

<p v-pre>密钥必须至少为32字节的密钥随机性。 <code>keys</code> 是旋转环： <code>keys[0]</code> 封印，环中每个键都可以解封，这样就可以通过滚动 <code>keys=[old, new]</code> → <code>keys=[new, old]</code> → <code>keys=[new]</code> 跨部署来旋转，而无需停机时间。 生成密钥时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keys must be at least 32 bytes of secret randomness. <code>keys</code> is a rotation ring: <code>keys[0]</code> seals, and every key in the ring can unseal, so you can rotate without downtime by rolling <code>keys=[old, new]</code> → <code>keys=[new, old]</code> → <code>keys=[new]</code> across deployments. Generate a key with:</p></details>

`bash`

<pre v-pre><code>python -c "import secrets; print(secrets.token_hex(32))"</code></pre>

### 协议要求

<p v-pre><code>InputRequiredResult</code> 结果类型是 MCP 2026-07-28 的一部分，在早期的协议版本上并不存在。 如果工具在握手时代返回( ) 2025-11-25 连接， FastMCP 拒绝使用一个明确错误的调用，命名时代不匹配，而不是让它失败为通用无效结果：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>InputRequiredResult</code> result type is part of MCP 2026-07-28 and does not exist on earlier protocol versions. If a tool returns one on a handshake-era (≤ 2025-11-25) connection, FastMCP rejects the call with a clear error naming the era mismatch rather than letting it fail as a generic invalid result:</p></details>

<pre v-pre><code>Tool 'book_flight' returned an InputRequiredResult to request client input, but&#10;the multi-round-trip result type (SEP-2322) only exists at MCP 2026-07-28; this&#10;connection negotiated '2025-11-25'. Use ctx.elicit() for server-initiated input&#10;on handshake-era connections.</code></pre>

<p v-pre>如果要支持两个时代，分支在 <code>ctx.request_context.protocol_version</code> :返回一个 <code>InputRequiredResult</code> 现代连接，倒回到 <code>ctx.elicit()</code> 握手时代的连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you need to support both eras, branch on <code>ctx.request_context.protocol_version</code>: return an <code>InputRequiredResult</code> on modern connections and fall back to <code>ctx.elicit()</code> on handshake-era ones.</p></details>

### 提示和资源

<p v-pre><code>InputRequiredResult</code> 是一种结果类型，而不是工具特征：任何请求都可以解决到一个。 提示，资源，和资源模板要求输入与工具完全相同的输入方式——在下一轮返回一个 <code>InputRequiredResult</code> ，读作 <code>ctx.input_responses</code> ，客户端重新发布相同的 <code>prompts/get</code> 或 <code>resources/read</code> ，并附上答案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>InputRequiredResult</code> is a result type, not a tools feature: any request can resolve to one. Prompts, resources, and resource templates ask for input exactly the way tools do — return an <code>InputRequiredResult</code>, read <code>ctx.input_responses</code> on the next round, and the client re-issues the same <code>prompts/get</code> or <code>resources/read</code> with the answer attached.</p></details>

<p v-pre>此提示会收集它所需要的背景，然后再渲染：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This prompt gathers the context it needs before rendering:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;from mcp.types import InputRequiredResult, ElicitRequest, ElicitRequestFormParams&#10;&#10;mcp = FastMCP("Reporting Server")&#10;&#10;ask_for_quarter = InputRequiredResult(&#10;    result_type="input_required",&#10;    input_requests={&#10;        "quarter": ElicitRequest(&#10;            method="elicitation/create",&#10;            params=ElicitRequestFormParams(&#10;                message="Which quarter should the summary cover?",&#10;                requested_schema={&#10;                    "type": "object",&#10;                    "properties": {"quarter": {"type": "string"}},&#10;                    "required": ["quarter"],&#10;                },&#10;            ),&#10;        )&#10;    },&#10;)&#10;&#10;&#10;@mcp.prompt&#10;async def summarize(ctx: Context) -&gt; str | InputRequiredResult:&#10;    responses = ctx.input_responses&#10;    if responses is None:&#10;        return ask_for_quarter&#10;    quarter = responses["quarter"].content["quarter"]&#10;    return f"Summarize the {quarter} results."</code></pre>

<p v-pre>资源和资源模板同样发挥作用，URI为工具名设置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources and resource templates work the same way, with the URI standing in for the tool name:</p></details>

`python`

<pre v-pre><code>@mcp.resource("report://summary")&#10;async def report(ctx: Context) -&gt; str | InputRequiredResult:&#10;    responses = ctx.input_responses&#10;    if responses is None:&#10;        return ask_for_quarter&#10;    quarter = responses["quarter"].content["quarter"]&#10;    return f"Revenue report for {quarter}"</code></pre>

<p v-pre>同一协议要求适用： <code>InputRequiredResult</code> 需要及时或资源 2026-07-28 连接，以及 FastMCP 名称为时代错配，如果一个老的。 客户端， <code>read_resource</code> 和 <code>get_prompt</code> 驱动循环方式与 <code>call_tool</code> 一样，因此配置的引线处理器在没有额外线条的情况下解答所有三个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The same protocol requirement applies: returning an <code>InputRequiredResult</code> from a prompt or resource needs a 2026-07-28 connection, and FastMCP names the era mismatch if one arrives on an older one. Client-side, <code>read_resource</code> and <code>get_prompt</code> drive the loop the way <code>call_tool</code> does, so a configured elicitation handler answers all three without extra wiring.</p></details>

### 采样和采样根

<p v-pre>以利引是这种方式携带的最常见要求，地图上同样携带其他的。 A <code>ListRootsRequest</code> 或 <code>CreateMessageRequest</code> 坐 <code>input_requests</code> 与 <code>ElicitRequest</code> 完全一样，其答案在 <code>ctx.input_responses</code> 下与 <code>ListRootsResult</code> 或 <code>CreateMessageResult</code> 相同键下到达。 一个地图可以混合所有三个， <code>fastmcp.Client</code> 从它已经拥有的处理器中分别回答—— <code>elicitation_handler=</code> , <code>roots=</code> , <code>sampling_handler=</code> ——所以一个要求混合的工具不需要额外的客户端线。 客户端根覆盖一个根请求包含的内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Elicitation is the most common request to carry this way, and the map carries the others just as well. A <code>ListRootsRequest</code> or a <code>CreateMessageRequest</code> sits in <code>input_requests</code> exactly as an <code>ElicitRequest</code> does, and its answer arrives in <code>ctx.input_responses</code> under the same key as a <code>ListRootsResult</code> or a <code>CreateMessageResult</code>. One map can mix all three, and <code>fastmcp.Client</code> answers each from the handlers it already has — <code>elicitation_handler=</code>, <code>roots=</code>, and <code>sampling_handler=</code> — so a tool that asks for a mixture needs no extra client wiring. Client Roots covers what a roots request contains.</p></details>

[客户端根目录](/mcp/fastmcp/clients/roots)

<p v-pre>根和采样在如何适合往返旅行方面各不相同。 服务器一次次要求根，就得到了它需要的东西，所以额外圆会买下整个答案。 世代很少这样工作，因为每回合都是一个完整的请求-响应周期，并且是一个在循环中生成的工具，每次付出成本——从你的服务器直接调用LLM，除非点是专门使用调用者的模型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Roots and sampling differ in how well they suit the round trip. A server asks for roots once and then has what it needs, so the extra round buys the whole answer. Generation rarely works out that way, because every round is a full request-response cycle and a tool that generates in a loop pays that cost each time — call an LLM directly from your server unless the point is specifically to use the caller's model.</p></details>

[采样](/mcp/fastmcp/servers/sampling)

### 中间件

<p v-pre>因为每回合都是完整的请求~响应周期，所以多回合的工具调用在每个回合上运行完整的中枢软件链。 <code>on_call_tool</code> 每回合一次火力， <code>call_next(context)</code> 将该回合的结果像其他调用一样返回——没有被搁置的公开调用，也没有特别的控制流量来说明。 默认中间软件在无变化的情况下有敏锐的表现：每回合记录记录，每回合计时时间，错误处理中间软件不会向询问回合开火——一个询问是合法的结果，而不是错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because each round is a complete request→response cycle, a multi-round tool call runs the full middleware chain on every round. <code>on_call_tool</code> fires once per round and <code>call_next(context)</code> returns that round's result like any other call — there is no held-open call and no special control flow to account for. Default middleware behaves sensibly with no changes: logging logs each round, timing times each round, and error-handling middleware does not fire on an asking round — an ask is a legitimate result, not an error.</p></details>

<p v-pre>问圆返回一个 <code>InputRequiredToolResult</code> (a <code>ToolResult</code> 子类);最后回合返回一个普通的 <code>ToolResult</code> . 需要以不同方式处理这两个的中件用 <code>isinstance</code> 检查来识别一个问题，并通过检查 <code>ctx.input_responses</code> ( <code>None</code> )第一回合来从继续回合中告诉一个初始回合，一旦客户端回答就到：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An asking round returns an <code>InputRequiredToolResult</code> (a <code>ToolResult</code> subclass); the final round returns an ordinary <code>ToolResult</code>. Middleware that needs to treat the two differently identifies an ask with an <code>isinstance</code> check, and tells an initial round from a continuation round by inspecting <code>ctx.input_responses</code> (<code>None</code> on the first round, present once the client has answered):</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware&#10;from fastmcp.tools import InputRequiredToolResult&#10;&#10;&#10;class GuardAwareMiddleware(Middleware):&#10;    async def on_call_tool(self, context, call_next):&#10;        ctx = context.fastmcp_context&#10;        # Either signal marks a continuation: a state-only round carries&#10;        # request_state with no answers, so it retries with input_responses=None.&#10;        is_continuation = (&#10;            ctx.input_responses is not None or ctx.request_state is not None&#10;        )&#10;&#10;        result = await call_next(context)&#10;&#10;        if isinstance(result, InputRequiredToolResult):&#10;            ...  # this round asked the client for input&#10;        else:&#10;            ...  # this round returned a final result&#10;&#10;        return result</code></pre>

<p v-pre>一个内置的设定故意例外：反应的缓存中件从不存储一个 <code>InputRequiredToolResult</code> ，因为缓存一个询问会重放一个呆板的问题给后来的调用者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One built-in makes a deliberate exception: the response caching middleware never stores an <code>InputRequiredToolResult</code>, because caching an ask would replay a stale question to a later caller.</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
