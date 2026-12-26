---
title: "定义工具"
editLink: false
prev: false
next: false
outline: 2
---

# 定义工具

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/tools.mdx) · [中文站对照](https://fastmcp.cn/servers/tools)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将函数发布为 MCP 客户端可调用的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expose functions as executable capabilities for your MCP client.</p></details>

<p v-pre>工具让大模型与外部系统交互、执行代码，并读取训练数据以外的信息。在 FastMCP 中，工具是通过 MCP 协议提供给大模型的 Python 函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools are the core building blocks that allow your LLM to interact with external systems, execute code, and access data that isn't in its training data. In FastMCP, tools are Python functions exposed to LLMs through the MCP protocol.</p></details>

<p v-pre>注册工具后，模型便可在对话中调用普通的 Python 函数。一次调用包含以下步骤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools in FastMCP transform regular Python functions into capabilities that LLMs can invoke during conversations. When an LLM decides to use a tool:</p></details>

<p v-pre>1. 根据工具的输入模式发出带参数的请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. It sends a request with parameters based on the tool's schema.</p></details>

<p v-pre>2. FastMCP 根据函数签名验证参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. FastMCP validates these parameters against your function's signature.</p></details>

<p v-pre>3. 函数使用验证通过的输入执行操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Your function executes with the validated inputs.</p></details>

<p v-pre>4. 结果返回给大模型，供它组织回答。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. The result is returned to the LLM, which can use it in its response.</p></details>

<p v-pre>模型由此可以查询数据库、调用 API、进行计算或访问文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This allows LLMs to perform tasks like querying databases, calling APIs, making calculations, or accessing files—extending their capabilities beyond what's in their training data.</p></details>

<p v-pre>智能体也可以通过工具报告遇到的障碍。使用智能体反馈功能可以收集缺失的能力和临时解决方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An agent can also use a tool to tell you where it got stuck. Add Agent Feedback to collect reports about missing capabilities and workarounds.</p></details>

[智能体反馈（上游标注未发布）](/mcp/fastmcp/servers/agent-feedback)

## `@tool` 装饰器

<p v-pre>创建工具与装饰一个 Python 函数一样简单，与 <code>@mcp.tool</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Creating a tool is as simple as decorating a Python function with <code>@mcp.tool</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="CalculatorServer")&#10;&#10;@mcp.tool&#10;def add(a: int, b: int) -&gt; int:&#10;    """Adds two integer numbers together."""&#10;    return a + b</code></pre>

<p v-pre>当此工具注册时， FastMCP 自动：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When this tool is registered, FastMCP automatically:</p></details>

<p v-pre>- 使用函数名( <code>add</code> )作为工具名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Uses the function name (<code>add</code>) as the tool name.</p></details>

<p v-pre>- 分析函数的剂量弦用于工具描述，如果有，则分析每参数描述(见Docstring Disions)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Parses the function's docstring for the tool description and, if present, per-parameter descriptions (see Docstring Descriptions).</p></details>

<p v-pre>-根据函数的参数和类型说明生成输入方案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Generates an input schema based on the function's parameters and type annotations.</p></details>

<p v-pre>- 处理参数验证和错误报告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Handles parameter validation and error reporting.</p></details>

<p v-pre>您定义您的 Python 函数的方式决定了工具如何出现和行为，用于 LLM 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The way you define your Python function dictates how the tool appears and behaves for the LLM client.</p></details>

**提示**

<p v-pre>带有 <code>*args</code> 或 <code>kwargs</code> 的函数不作为工具支持。 这个限制之所以存在，是因为 FastMCP 需要生成一个完整的 MCP 协议的参数计划，而用变量列表是不可能实现的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Functions with <code>*args</code> or <code>kwargs</code> are not supported as tools. This restriction exists because FastMCP needs to generate a complete parameter schema for the MCP protocol, which isn't possible with variable argument lists.</p></details>

### 装饰参数

<p v-pre>FastMCP 从功能推断出名称和描述时，您可以使用参数在 <code>@mcp.tool</code> 装饰器中添加这些元数据：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>While FastMCP infers the name and description from your function, you can override these and add additional metadata using arguments to the <code>@mcp.tool</code> decorator:</p></details>

`python`

<pre v-pre><code>@mcp.tool(&#10;    name="find_products",           # Custom tool name for the LLM&#10;    description="Search the product catalog with optional category filtering.", # Custom description&#10;    tags={"catalog", "search"},      # Optional tags for organization/filtering&#10;    meta={"version": "1.2", "author": "product-team"}  # Custom metadata&#10;)&#10;def search_products_implementation(query: str, category: str | None = None) -&gt; list[dict]:&#10;    """Internal function description (ignored if description is provided above)."""&#10;    # Implementation...&#10;    print(f"Searching for '{query}' in category '{category}'")&#10;    return [{"id": 2, "name": "Another Product"}]</code></pre>

#### @tool Decorator Arguments

<p v-pre><code>ParamField body="name" type="str | None"</code></p>

<p v-pre>设置通过 MCP 公开的显式工具名称。 如果没有提供，请使用函数名</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sets the explicit tool name exposed via MCP. If not provided, uses the function name</p></details>

<p v-pre><code>ParamField body="description" type="str | None"</code></p>

<p v-pre>通过 MCP 提供公开的描述。 如果设定，则该函数的docstring对于工具描述被忽略，尽管docstring衍生参数描述仍然适用(参见Docstring Driversisions).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provides the description exposed via MCP. If set, the function's docstring is ignored for the tool description, though docstring-derived parameter descriptions still apply (see Docstring Descriptions).</p></details>

<p v-pre><code>ParamField body="title" type="str | None"</code></p>

<p v-pre>工具的可读显示标题。 如果省略， FastMCP 在存在时会回到 <code>annotations.title</code> ，然后从工具名称中衍生出一个标题(例如。 <code>find_products</code> 成为"寻找产品")——一些 MCP 客户端丢弃了完全没有标题的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A human-readable display title for the tool. If omitted, FastMCP falls back to <code>annotations.title</code> when present, then to a title derived from the tool's name (e.g. <code>find_products</code> becomes "Find Products") — some MCP clients drop tools that have no title at all.</p></details>

<p v-pre><code>ParamField body="tags" type="set[str] | None"</code></p>

<p v-pre>用于对工具进行分类的一组字符串。 这些可以被服务器使用，在某些情况下，也可以被客户端用来过滤或分组可用的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A set of strings used to categorize the tool. These can be used by the server and, in some cases, by clients to filter or group available tools.</p></details>

<p v-pre><code>ParamField body="icons" type="list[Icon] | None"</code></p>

**引入版本**　2.13.0

<p v-pre>此工具的图标表达式的可选列表。 详细示例见图标</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional list of icon representations for this tool. See Icons for detailed examples</p></details>

[图标](/mcp/fastmcp/servers/icons)

<p v-pre><code>ParamField body="annotations" type="ToolAnnotations | dict | None"</code></p>

<p v-pre>一个可选 <code>ToolAnnotations</code> 对象或词典，用于添加关于该工具的额外元数据。 工具的可读标题。 如果为真，则工具不会修改其环境。 如果真实，该工具可能会对其环境进行破坏性更新。 如果真如此，反复使用同样论据调用工具不会对其环境产生额外影响。 如果真有，这个工具可能与外部实体的"开放世界"相互作用。 如果错误，则工具的交互领域关闭。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An optional <code>ToolAnnotations</code> object or dictionary to add additional metadata about the tool. A human-readable title for the tool. If true, the tool does not modify its environment. If true, the tool may perform destructive updates to its environment. If true, calling the tool repeatedly with the same arguments will have no additional effect on its environment. If true, this tool may interact with an "open world" of external entities. If false, the tool's domain of interaction is closed.</p></details>

<p v-pre><code>ParamField body="meta" type="dict[str, Any] | None"</code></p>

**引入版本**　2.11.0

<p v-pre>工具的可选元信息。 此数据作为客户端工具对象的 <code>meta</code> 字段传递给 MCP 客户端，可用于自定义元数据，版本，或其他特定应用程序目的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional meta information about the tool. This data is passed through to the MCP client as the <code>meta</code> field of the client-side tool object and can be used for custom metadata, versioning, or other application-specific purposes.</p></details>

<p v-pre><code>ParamField body="timeout" type="float | None"</code></p>

**引入版本**　3.0.0

<p v-pre>执行暂停数秒。 如果工具需要比这个更长的时间才能完成，则会将一个 MCP 错误还给客户端。 详情请见超时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Execution timeout in seconds. If the tool takes longer than this to complete, an MCP error is returned to the client. See Timeouts for details.</p></details>

<p v-pre><code>ParamField body="version" type="str | int | None"</code></p>

**引入版本**　3.0.0

<p v-pre>此工具的可选版本标识符。 详情见版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional version identifier for this tool. See Versioning for details.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

<p v-pre><code>ParamField body="output_schema" type="dict[str, Any] | None"</code></p>

**引入版本**　2.10.0

<p v-pre>工具输出的可选 JSON 方案。 提供时，工具必须返回符合此方案的结构化输出。 如果不提供， FastMCP 会自动从函数的返回类型注释中生成一个计划。 详情请参见Outsion Schemas.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional JSON schema for the tool's output. When provided, the tool must return structured output matching this schema. If not provided, FastMCP automatically generates a schema from the function's return type annotation. See Output Schemas for details.</p></details>

<p v-pre><code>ParamField body="run_in_thread" type="bool" default="True"</code></p>

<p v-pre>只应用同步工具函数。 当 <code>True</code> (默认)，同步函数被发送到线程池，这样它们就不会阻断事件循环。 设定为 <code>False</code> 运行事件环线上的内含函数——用于像Windows COM( <code>pywin32</code> , <code>uiautomation</code> , <code>comtypes</code> ), <code>tkinter</code> ，或某些GPU/驱动程序绑定等线条亲和度的库。 忽略了自动同步函数，自动同步函数总是运行在事件循环上。 详情见线条亲和。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Applies to sync tool functions only. When <code>True</code> (default), sync functions are dispatched to a thread pool so they don't block the event loop. Set to <code>False</code> to run the function inline on the event loop thread — useful for libraries with thread affinity like Windows COM (<code>pywin32</code>, <code>uiautomation</code>, <code>comtypes</code>), <code>tkinter</code>, or certain GPU/driver bindings. Ignored for async functions, which always run on the event loop. See Thread affinity for details.</p></details>

<p v-pre><code>ParamField body="task" type="bool | TaskConfig | None"</code></p>

<p v-pre>将工具标为可以运行的后台任务。 需要一个同步函数和任务扩展。 详情见后台任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Marks the tool as able to run as a background task. Requires an async function and the tasks extension. See Background Tasks for details.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

<p v-pre><code>ParamField body="auth" type="AuthCheck | list[AuthCheck] | None"</code></p>

<p v-pre>授权检查调用者必须经过查看和调用工具。 详情见授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization checks the caller must pass to see and call the tool. See Authorization for details.</p></details>

[授权](/mcp/fastmcp/servers/authorization)

<p v-pre><code>ParamField body="app" type="AppConfig | dict | bool | None"</code></p>

<p v-pre>将工具的结果作为支持 MCP Apps 的客户端中的互动UI. 详情请参见Apps.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Renders the tool's result as an interactive UI in clients that support MCP Apps. See Apps for details.</p></details>

[应用概览](/mcp/fastmcp/apps/overview)

### 使用方法

<p v-pre><code>@mcp.tool</code> 装饰器立即登记工具，这些工具与实例或类方法不起作用(你可以看到 <code>self</code> 或 <code>cls</code> 作为必要的参数). 对于方法，使用独立的 <code>@tool</code> 装饰器附加元数据，然后注册约束方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>@mcp.tool</code> decorator registers tools immediately, which doesn't work with instance or class methods (you'd see <code>self</code> or <code>cls</code> as required parameters). For methods, use the standalone <code>@tool</code> decorator to attach metadata, then register the bound method:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.tools import tool&#10;&#10;class Calculator:&#10;    def __init__(self, multiplier: int):&#10;        self.multiplier = multiplier&#10;&#10;    @tool()&#10;    def multiply(self, x: int) -&gt; int:&#10;        """Multiply x by the instance multiplier."""&#10;        return x * self.multiplier&#10;&#10;calc = Calculator(multiplier=3)&#10;mcp = FastMCP()&#10;mcp.add_tool(calc.multiply)  # Registers with correct schema (only 'x', not 'self')</code></pre>

### 同步支持

<p v-pre>FastMCP 既支持同步( <code>async def</code> )，又支持同步( <code>def</code> )作为工具的功能。 同步工具自动运行在一个线条池中，以避免阻断事件循环，因此即使单个工具执行阻断操作，多个工具调用也可以同时执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports both asynchronous (<code>async def</code>) and synchronous (<code>def</code>) functions as tools. Synchronous tools automatically run in a threadpool to avoid blocking the event loop, so multiple tool calls can execute concurrently even if individual tools perform blocking operations.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;import time&#10;&#10;mcp = FastMCP()&#10;&#10;@mcp.tool&#10;def slow_tool(x: int) -&gt; int:&#10;    """This sync function won't block other concurrent requests."""&#10;    time.sleep(2)  # Runs in threadpool, not on the event loop&#10;    return x * 2</code></pre>

<p v-pre>对于I/O捆绑操作如网络请求或数据库查询，Aync工具仍然比较喜欢，因为它们比线池调度效率更高。 在与同步库合作时使用同步工具，或者用于线程上线无关紧要的简单操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For I/O-bound operations like network requests or database queries, async tools are still preferred since they're more efficient than threadpool dispatch. Use sync tools when working with synchronous libraries or for simple operations where the threading overhead doesn't matter.</p></details>

### 线索亲和性

<p v-pre>本节仅适用于同步工具。 Async 工具已经在事件循环上运行，并且没有受到影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This section applies to sync tools only. Async tools already run on the event loop and are not affected.</p></details>

<p v-pre>一些库将状态绑定在它们首先使用的线程上，当从不同的线程调用时会断裂。 最常见的案例是Windows COM——像 <code>uiautomation</code> , <code>comtypes</code> , <code>pywin32</code> 的部分内容要求已经调用当前线程的 <code>CoInitialize</code> ，工作进程-池线程默认不会初始化COM. 类似的约束适用于 <code>tkinter</code> ，一些GPU绑定(CUDA上下文)，以及某些硬件驱动程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some libraries bind state to the thread they're first used from and break when called from a different thread. The most common case is Windows COM — libraries like <code>uiautomation</code>, <code>comtypes</code>, and parts of <code>pywin32</code> require <code>CoInitialize</code> to have been called on the current thread, and worker-pool threads don't initialize COM by default. Similar constraints apply to <code>tkinter</code>, some GPU bindings (CUDA contexts), and certain hardware drivers.</p></details>

<p v-pre>对这些案例，通过 <code>run_in_thread=False</code> 所以 FastMCP 引用事件环线上内含的同步函数，而不是将其发送给工作进程：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For these cases, pass <code>run_in_thread=False</code> so FastMCP invokes the sync function inline on the event loop thread instead of dispatching it to a worker:</p></details>

`python`

<pre v-pre><code>import uiautomation as auto&#10;&#10;@mcp.tool(run_in_thread=False)&#10;def list_windows() -&gt; list[str]:&#10;    """List desktop windows via Windows UI Automation (COM)."""&#10;    desktop = auto.GetRootControl()&#10;    return [w.Name for w in desktop.GetChildren()[:5]]</code></pre>

<p v-pre>权衡的是，事件环路在调用期间被屏蔽——其他飞行中请求等待工具返回。 保留 <code>run_in_thread=False</code> 用于真正需要线性亲和性的工具，并倾向于在这条路径中短跑的调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tradeoff is that the event loop is blocked for the duration of the call — other in-flight requests wait until the tool returns. Keep <code>run_in_thread=False</code> reserved for tools that genuinely need thread affinity, and prefer short-running calls in that path.</p></details>

<p v-pre>内线同步调用没有取消检查站，因此 <code>timeout</code> 不能打断。 在一个同步函数上将 <code>timeout</code> 和 <code>run_in_thread=False</code> 合并在注册时被拒绝——放弃一个或另一个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inline sync calls have no cancellation checkpoints, so <code>timeout</code> cannot interrupt them. Combining <code>timeout</code> with <code>run_in_thread=False</code> on a sync function is rejected at registration — drop one or the other.</p></details>

## 参数

<p v-pre>默认情况下， FastMCP 通过检查函数的签名和类型说明，将 Python 函数转换为 MCP 工具。 这允许您使用标准 Python 类型注释用于您的工具。 一般来说，框架努力"公正工作": idiomatic Python 参数默认等行为和类型说明自动翻译为 MCP schemas. 然而，有一些方法可以定制您工具的行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP converts Python functions into MCP tools by inspecting the function's signature and type annotations. This allows you to use standard Python type annotations for your tools. In general, the framework strives to "just work": idiomatic Python behaviors like parameter defaults and type annotations are automatically translated into MCP schemas. However, there are a number of ways to customize the behavior of your tools.</p></details>

**说明**

<p v-pre>FastMCP 自动在工具计划中调试 <code>$ref</code> 项，以确保与不完全支持 JSON Schema 项引用的 MCP 客户端兼容(如VS Code Copilot, Claude Desktop ). 这意味着具有共享类型的复杂 Pydantic 模型在图案中被内含，而不是使用 <code>$defs</code> 引用。 其内嵌式将非常大 <code>$defs</code> 保存的Schemas，只有根级 <code>$ref</code> 解决，如递归式的计数已经解决了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically dereferences <code>$ref</code> entries in tool schemas to ensure compatibility with MCP clients that don't fully support JSON Schema references (e.g., VS Code Copilot, Claude Desktop). This means complex Pydantic models with shared types are inlined in the schema rather than using <code>$defs</code> references. Schemas whose inlined form would be very large keep their <code>$defs</code>, with only a root-level <code>$ref</code> resolved, as recursive schemas already do.</p></details>

<p v-pre>调试在服务时通过中间软件发生，因此你的计程器保存在 <code>$ref</code> 完好无损的状态下，并且只有在发送客户时才会内置。 如果你知道你的客户正确处理 <code>$ref</code> 并且更喜欢小的计画，你可以选择退出：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dereferencing happens at serve-time via middleware, so your schemas are stored with <code>$ref</code> intact and only inlined when sent to clients. If you know your clients handle <code>$ref</code> correctly and prefer smaller schemas, you can opt out:</p></details>

`python`

<pre v-pre><code>mcp = FastMCP("my-server", dereference_schemas=False)</code></pre>

### 类型说明

<p v-pre>MCP 工具有键入参数， FastMCP 使用类型说明来确定这些类型。 因此，您应该使用标准 Python 类型注释来表示工具参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP tools have typed arguments, and FastMCP uses type annotations to determine those types. Therefore, you should use standard Python type annotations for tool arguments:</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;def analyze_text(&#10;    text: str,&#10;    max_tokens: int = 100,&#10;    language: str | None = None&#10;) -&gt; dict:&#10;    """Analyze the provided text."""&#10;    # Implementation...</code></pre>

<p v-pre>FastMCP 支持广泛的类型说明，包括所有 Pydantic 类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports a wide range of type annotations, including all Pydantic types:</p></details>

<table v-pre><tbody><tr><th>类型注释</th><th>示例</th><th>描述</th></tr><tr><td>基本类型</td><td><code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code></td><td>简单的平面值</td></tr><tr><td>二进制数据</td><td><code>bytes</code></td><td>二进制内容( rawstring，而不是自动解码的碱基64)</td></tr><tr><td>日期和时间</td><td><code>datetime</code>, <code>date</code>, <code>timedelta</code></td><td>日期和时间对象(ISO格式字符串)</td></tr><tr><td>收藏类型</td><td><code>list[str]</code>, <code>dict[str, int]</code>, <code>set[int]</code></td><td>收缴物品</td></tr><tr><td>可选类型</td><td><code>float \| None</code>, <code>Optional[float]</code></td><td>可能无效/允许使用的参数</td></tr><tr><td>工会类型</td><td><code>str \| int</code>, <code>Union[str, int]</code></td><td>接受多种类型的参数</td></tr><tr><td>约束类型</td><td><code>Literal["A", "B"]</code>, <code>Enum</code></td><td>带有特定允许值的参数</td></tr><tr><td>路径</td><td><code>Path</code></td><td>文件系统路径(从字符串自动转换)</td></tr><tr><td>UUIDs</td><td><code>UUID</code></td><td>通用独有的标识符(从字符串自动转换)</td></tr><tr><td>Pydantic 型号</td><td><code>UserData</code></td><td>结构复杂的数据，并经过验证</td></tr></tbody></table>

<p v-pre>FastMCP 支持 Pydantic 作为字段支持的所有类型，包括所有 Pydantic 自定义类型。 少数 FastMCP - 具体行为需要注意：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports all types that Pydantic supports as fields, including all Pydantic custom types. A few FastMCP-specific behaviors to note:</p></details>

<p v-pre>二进制数据： <code>bytes</code> 参数接受没有自动碱基64解码的原始字符串。 对于基础64数据，使用 <code>str</code> ，并用 <code>base64.b64decode()</code> 手动解码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Binary Data: <code>bytes</code> parameters accept raw strings without automatic base64 decoding. For base64 data, use <code>str</code> and decode manually with <code>base64.b64decode()</code>.</p></details>

<p v-pre>Enums:客户端发送enum值( <code>"red"</code> )，而不是名称( <code>"RED"</code> ). 您的功能接收 Enum 成员 ( <code>Color.RED</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enums: Clients send enum values (<code>"red"</code>), not names (<code>"RED"</code>). Your function receives the Enum member (<code>Color.RED</code>).</p></details>

<p v-pre>路径和UUID:字符串输入自动转换为 <code>Path</code> 和 <code>UUID</code> 对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Paths and UUIDs: String inputs are automatically converted to <code>Path</code> and <code>UUID</code> objects.</p></details>

<p v-pre>Pydantic 模型：必须作为JSON对象(dits)提供，而不是字符串化的JSON. 即使有灵活的验证， <code>&#123;"user": &#123;"name": "Alice"&#125;&#125;</code> 也是可行的，但 <code>&#123;"user": '&#123;"name": "Alice"&#125;'&#125;</code> 并不有效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pydantic Models: Must be provided as JSON objects (dicts), not stringified JSON. Even with flexible validation, <code>&#123;"user": &#123;"name": "Alice"&#125;&#125;</code> works, but <code>&#123;"user": '&#123;"name": "Alice"&#125;'&#125;</code> does not.</p></details>

### 可选参数

<p v-pre>FastMCP 遵循 Python 的标准函数参数公约。 需要没有默认值的参数，而有默认值的参数是可选的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP follows Python's standard function parameter conventions. Parameters without default values are required, while those with default values are optional.</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;def search_products(&#10;    query: str,                   # Required - no default value&#10;    max_results: int = 10,        # Optional - has default value&#10;    sort_by: str = "relevance",   # Optional - has default value&#10;    category: str | None = None   # Optional - can be None&#10;) -&gt; list[dict]:&#10;    """Search the product catalog."""&#10;    # Implementation...</code></pre>

<p v-pre>在这个例子中，LLM必须提供 <code>query</code> 参数，而 <code>max_results</code> , <code>sort_by</code> ，和 <code>category</code> 如果没有明确提供，则会使用它们的默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In this example, the LLM must provide a <code>query</code> parameter, while <code>max_results</code>, <code>sort_by</code>, and <code>category</code> will use their default values if not explicitly provided.</p></details>

#### 可选但不可撤销

<p v-pre>有时一个参数可能会被忽略，但当客户端确实发送时，它必须是真实值而不是 <code>null</code> . 将它作为 <code>int | None</code> 的注释，让客户端发送 <code>null</code> . 相反，保留不可更改的类型，并通过 <code>Field</code> 设置默认值：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sometimes a parameter may be left out, but when a client does send it, it must be a real value rather than <code>null</code>. Annotating it as <code>int | None</code> would let clients send <code>null</code>. Instead, keep the type non-nullable and set the default through <code>Field</code>:</p></details>

`python`

<pre v-pre><code>from typing import Annotated&#10;&#10;from fastmcp import FastMCP&#10;from pydantic import Field&#10;&#10;mcp = FastMCP()&#10;&#10;ORDERS = [{"id": 1}, {"id": 2}, {"id": 3}]&#10;&#10;&#10;@mcp.tool&#10;def list_orders(limit: Annotated[int, Field(default=None)]) -&gt; list[dict]:&#10;    """List orders, optionally capped at `limit`."""&#10;    if limit is None:&#10;        return ORDERS&#10;    return ORDERS[:limit]</code></pre>

<p v-pre><code>limit</code> 的计策是 <code>&#123;"type": "integer"&#125;</code> , <code>limit</code> 不在 <code>required</code> 的列表中。 客户端可以省略，功能接收 <code>None</code> . 发送 <code>"limit": null</code> 的客户端会得到一个验证错误。 FastMCP 只要参数的类型不接受 <code>None</code> ，则会离开 <code>"default": null</code> 出局，因为默认会与类型相矛盾。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The schema for <code>limit</code> is <code>&#123;"type": "integer"&#125;</code>, and <code>limit</code> is not in the <code>required</code> list. A client can omit it, and the function receives <code>None</code>. A client that sends <code>"limit": null</code> gets a validation error. FastMCP leaves <code>"default": null</code> out of the schema whenever the parameter's type doesn't accept <code>None</code>, because that default would contradict the type.</p></details>

<p v-pre>避免短 <code>limit: int = None</code> . 它在运行时的表现相同，但类型检查器拒绝 <code>None</code> 在 <code>int</code> 参数上的默认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Avoid the shorter <code>limit: int = None</code>. It behaves the same at runtime, but type checkers reject a <code>None</code> default on an <code>int</code> parameter.</p></details>

### 验证模式

**引入版本**　2.13.0

<p v-pre>默认情况下， FastMCP 使用 Pydantic 的灵活验证，强制兼容输入与您的类型说明匹配。 这改善了与LLM客户端的兼容性，这些客户端可能发送值的字符串表示(如 <code>"10"</code> 对一个整数参数).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP uses Pydantic's flexible validation that coerces compatible inputs to match your type annotations. This improves compatibility with LLM clients that may send string representations of values (like <code>"10"</code> for an integer parameter).</p></details>

<p v-pre>如果您需要更严格的验证来拒绝任何类型不匹配，则可以启用严格的输入验证。 严格模式验证参数 Pydantic 严格的模式，拒绝像字符串这样的强制 <code>"10"</code> 代表 <code>int</code> 仍在接受 JSON 格式时，您的输入方案描述( ISO 日期字符串、 enum 值、 UUID 字符串 ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you need stricter validation that rejects any type mismatches, you can enable strict input validation. Strict mode validates arguments with Pydantic's strict mode, which rejects coercions such as the string <code>"10"</code> for an <code>int</code> while still accepting the JSON forms your input schema describes (ISO date strings, enum values, UUID strings):</p></details>

`python`

<pre v-pre><code># Enable strict validation for this server&#10;mcp = FastMCP("StrictServer", strict_input_validation=True)&#10;&#10;@mcp.tool&#10;def add_numbers(a: int, b: int) -&gt; int:&#10;    """Add two numbers."""&#10;    return a + b&#10;&#10;# With strict_input_validation=True, sending {"a": "10", "b": "20"} will fail&#10;# With strict_input_validation=False (default), it will be coerced to integers</code></pre>

<p v-pre>验证行为比较：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validation Behavior Comparison:</p></details>

<table v-pre><tbody><tr><th>输入类型</th><th>严格_ 输入_ 验证=假( 默认)</th><th>strict_input_validation=True</th></tr><tr><td>字符串整数 ( <code>"10"</code> 表示 <code>int</code> )</td><td>强制整数</td><td>校验错误</td></tr><tr><td>字符串浮点数 ( <code>"3.14"</code> for <code>float</code> )</td><td>强迫浮动</td><td>校验错误</td></tr><tr><td>字符串布尔斯 ( <code>"true"</code> for <code>bool</code> )</td><td>强迫布尔</td><td>校验错误</td></tr><tr><td>含有字符串元素的列表 ( <code>["1", "2"]</code> for <code>list[int]</code> )</td><td>被胁迫的要件</td><td>校验错误</td></tr><tr><td>Pydantic 类型不匹配的模型字段</td><td>受胁迫的战地</td><td>校验错误</td></tr><tr><td>无效的值 ( <code>"abc"</code> for <code>int</code> )</td><td>校验错误</td><td>校验错误</td></tr><tr><td>(a)未声明的参数 OpenAPI 工具</td><td>\ 警告 \</td><td>校验错误</td></tr></tbody></table>

**说明**

<p v-pre>Pydantic 模型上的注释：即使有 <code>strict_input_validation=False</code> , Pydantic 模型参数也必须作为JSON对象(dits)提供，而不是作为字符串的JSON. 例如 <code>&#123;"user": &#123;"name": "Alice"&#125;&#125;</code> 是有效的，但 <code>&#123;"user": '&#123;"name": "Alice"&#125;'&#125;</code> 是不可行的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note on Pydantic Models: Even with <code>strict_input_validation=False</code>, Pydantic model parameters must be provided as JSON objects (dicts), not as stringified JSON. For example, <code>&#123;"user": &#123;"name": "Alice"&#125;&#125;</code> works, but <code>&#123;"user": '&#123;"name": "Alice"&#125;'&#125;</code> does not.</p></details>

<p v-pre>默认的灵活验证模式被推荐给大多数使用的案例，因为它处理常见的LLM客户端行为优雅，同时仍然通过 Pydantic 验证提供强型安全。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default flexible validation mode is recommended for most use cases as it handles common LLM client behaviors gracefully while still providing strong type safety through Pydantic's validation.</p></details>

### 参数元数据

<p v-pre>您可以以以下几种方式提供参数的额外元数据：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can provide additional metadata about parameters in several ways:</p></details>

#### 注释字符串描述

**引入版本**　3.2.4

<p v-pre>FastMCP 解析您的函数的docstring，以提取工具描述和每参数描述。 Google, NumPy，以及Sphinx docstring 样式都得到了支持——parser尝试了每个，并使用第一个识别结构化部分的版本，如 <code>Args</code> , <code>Returns</code> ，或 <code>Raises</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP parses your function's docstring to extract both the tool description and per-parameter descriptions. Google, NumPy, and Sphinx docstring styles are all supported — the parser tries each and uses the first one that recognizes a structured section such as <code>Args</code>, <code>Returns</code>, or <code>Raises</code>:</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;def process_image(&#10;    image_url: str,&#10;    resize: bool = False,&#10;    width: int = 800,&#10;) -&gt; dict:&#10;    """Process an image with optional resizing.&#10;&#10;    Args:&#10;        image_url: URL of the image to process.&#10;        resize: Whether to resize the image.&#10;        width: Target width in pixels.&#10;    """&#10;    # Implementation...</code></pre>

<p v-pre><code>Args</code> 节上方的自由形式文字——无论是单行还是多个段落——成为工具描述，每个参数的docstring条目成为生成的schema中该参数的描述。 诸如 <code>Returns</code> , <code>Raises</code> , <code>Example</code> 等节被排除于描述之外，但另有忽略。 这也适用于没有参数的函数：仅包含一个 <code>Returns</code> 节的docstring只输出上面的自由形式文本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The free-form text above the <code>Args</code> section — whether a single line or multiple paragraphs — becomes the tool description, and each parameter's docstring entry becomes the description for that parameter in the generated schema. Sections like <code>Returns</code>, <code>Raises</code>, and <code>Example</code> are excluded from the description but otherwise ignored. This applies to functions without parameters as well: a docstring with only a <code>Returns</code> section yields just the free-form text above it.</p></details>

<p v-pre>如果一个参数已经有一个明确的描述——通过 <code>Annotated[x, "..."]</code> 或 <code>Field(description=...)</code> ——则该描述优先于docstring. 这使得逐渐采用基于docstring的描述是安全的：现有的说明继续有效，而docstrings填补了空白。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If a parameter already has an explicit description — via <code>Annotated[x, "..."]</code> or <code>Field(description=...)</code> — that description takes precedence over the docstring. This makes it safe to adopt docstring-based descriptions incrementally: existing annotations keep working, and docstrings fill in the gaps.</p></details>

#### 简单字符串描述

**引入版本**　2.11.0

<p v-pre>对于基本参数描述，可以使用方便的简写 <code>Annotated</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For basic parameter descriptions, you can use a convenient shorthand with <code>Annotated</code>:</p></details>

`python`

<pre v-pre><code>from typing import Annotated&#10;&#10;@mcp.tool&#10;def process_image(&#10;    image_url: Annotated[str, "URL of the image to process"],&#10;    resize: Annotated[bool, "Whether to resize the image"] = False,&#10;    width: Annotated[int, "Target width in pixels"] = 800,&#10;    format: Annotated[str, "Output image format"] = "jpeg"&#10;) -&gt; dict:&#10;    """Process an image with optional resizing."""&#10;    # Implementation...</code></pre>

<p v-pre>这种简写语法相当于使用 <code>Field(description=...)</code> ，但对于简单的描述来说更为简洁。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This shorthand syntax is equivalent to using <code>Field(description=...)</code> but more concise for simple descriptions.</p></details>

**提示**

<p v-pre>这种短手语法只适用于 <code>Annotated</code> 有单一字符串描述的类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This shorthand syntax is only applied to <code>Annotated</code> types with a single string description.</p></details>

#### 高级元数据与字段

<p v-pre>对于验证限制和高级元数据，使用 Pydantic 的 <code>Field</code> 类，与 <code>Annotated</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For validation constraints and advanced metadata, use Pydantic's <code>Field</code> class with <code>Annotated</code>:</p></details>

`python`

<pre v-pre><code>from typing import Annotated, Literal&#10;from pydantic import Field&#10;&#10;@mcp.tool&#10;def process_image(&#10;    image_url: Annotated[str, Field(description="URL of the image to process")],&#10;    resize: Annotated[bool, Field(description="Whether to resize the image")] = False,&#10;    width: Annotated[int, Field(description="Target width in pixels", ge=1, le=2000)] = 800,&#10;    format: Annotated[&#10;        Literal["jpeg", "png", "webp"], &#10;        Field(description="Output image format")&#10;    ] = "jpeg"&#10;) -&gt; dict:&#10;    """Process an image with optional resizing."""&#10;    # Implementation...</code></pre>

<p v-pre>您也可以使用字段作为默认值，尽管首选附加说明的方法是：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also use the Field as a default value, though the Annotated approach is preferred:</p></details>

`python`

<pre v-pre><code>from pydantic import Field&#10;&#10;@mcp.tool&#10;def search_database(&#10;    query: str = Field(description="Search query string"),&#10;    limit: int = Field(10, description="Maximum number of results", ge=1, le=100)&#10;) -&gt; list:&#10;    """Search the database with the provided query."""&#10;    # Implementation...</code></pre>

<p v-pre>字段提供几种验证和文献特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Field provides several validation and documentation features:</p></details>

<p v-pre>- <code>description</code> :参数的可人读解释(shown to LLM)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>description</code>: Human-readable explanation of the parameter (shown to LLMs)</p></details>

<p v-pre>- <code>title</code> :参数的短显示标签，用于从schema构建窗体的客户端。 FastMCP 省略了标题 Pydantic 来源于参数名称，因此标题只有在与 <code>account</code> 上衍生的标签( <code>Field(title="Account")</code> )不同时才会出现，因此没有添加任何内容，而是省略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>title</code>: Short display label for the parameter, for clients that build forms from the schema. FastMCP omits the titles Pydantic derives from parameter names, so a title appears only when it differs from that derived label (<code>Field(title="Account")</code> on <code>account</code> adds nothing and is omitted).</p></details>

<p v-pre>- <code>ge</code> / <code>gt</code> / <code>le</code> / <code>lt</code> :大于/小于(或相等)制约</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ge</code>/<code>gt</code>/<code>le</code>/<code>lt</code>: Greater/less than (or equal) constraints</p></details>

<p v-pre>- <code>min_length</code> / <code>max_length</code> :字符串或收藏长度限制</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>min_length</code>/<code>max_length</code>: String or collection length constraints</p></details>

<p v-pre>- <code>pattern</code> :用于字符串验证的Regex图案</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>pattern</code>: Regex pattern for string validation</p></details>

<p v-pre>- <code>default</code> :如果省略参数的默认值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>default</code>: Default value if parameter is omitted</p></details>

### 从 LLM 隐藏参数

**引入版本**　2.14.0

<p v-pre>在运行时注入值而不将其暴露于LLM(如 <code>user_id</code> ，资信，或数据库连接)，使用依赖性注入 <code>Depends()</code> . 使用 <code>Depends()</code> 的参数自动排除在工具计划之外：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To inject values at runtime without exposing them to the LLM (such as <code>user_id</code>, credentials, or database connections), use dependency injection with <code>Depends()</code>. Parameters using <code>Depends()</code> are automatically excluded from the tool schema:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import Depends&#10;&#10;mcp = FastMCP()&#10;&#10;def get_user_id() -&gt; str:&#10;    return "user_123"  # Injected at runtime&#10;&#10;@mcp.tool&#10;def get_user_details(user_id: str = Depends(get_user_id)) -&gt; str:&#10;    # user_id is injected by the server, not provided by the LLM&#10;    return f"Details for {user_id}"</code></pre>

<p v-pre>有关依赖性注射的更多详情，请参见自定义依赖性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Custom Dependencies for more details on dependency injection.</p></details>

[依赖注入](/mcp/fastmcp/servers/dependency-injection)

## 返回值

<p v-pre>FastMCP 工具可以两种互补格式返回数据：传统内容块(如文本和图像)和结构化输出(机器可读JSON). 当添加返回类型说明时， FastMCP 自动生成输出计划，以验证结构化数据，并使客户端能够将结果去序列化回 Python 对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP tools can return data in two complementary formats: traditional content blocks (like text and images) and structured outputs (machine-readable JSON). When you add return type annotations, FastMCP automatically generates output schemas to validate the structured data and enables clients to deserialize results back to Python objects.</p></details>

<p v-pre>了解这三个概念如何共同运作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Understanding how these three concepts work together:</p></details>

<p v-pre>- 返回值：您的 Python 函数返回什么( 既决定内容块，也决定结构化数据)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Return Values: What your Python function returns (determines both content blocks and structured data)</p></details>

<p v-pre>- 结构化产出：JSON数据连同传统内容一起发送，用于机器处理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Structured Outputs: JSON data sent alongside traditional content for machine processing</p></details>

<p v-pre>- 输出Schemas: JSON Schema 描述和验证结构化输出格式的宣告</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Output Schemas: JSON Schema declarations that describe and validate the structured output format</p></details>

<p v-pre>以下各节详细解释每个概念。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The following sections explain each concept in detail.</p></details>

### 内容块

<p v-pre>FastMCP 自动将工具返回值转换成适当的 MCP 内容块：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically converts tool return values into appropriate MCP content blocks:</p></details>

<p v-pre>- <code>str</code> :作为 <code>TextContent</code> 发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>str</code>: Sent as <code>TextContent</code></p></details>

<p v-pre>- <code>bytes</code> :发送为 <code>TextContent</code> ，在可能时解码为UTF-8，基数64-编码为其他。 嵌入一个 <code>dict</code> 或 <code>list</code> 的字节，当工具没有输出计划时，得到相同的基数64回落;如果输出计划，一个 <code>bytes</code> 字段必须是有效的UTF-8. 要在 <code>dict</code> 或 <code>list</code> 中发送任意二进制，将数值或项作为 pydantic 的 <code>Base64Bytes</code> 注释。 一个pydantic模型字段键 <code>Base64Bytes</code> 期望已经是碱基64-编码的输入：给它分配像 <code>b"\xff\xfe"</code> 这样的原始字节产生一个空字符串，而不是一个错误。 要将二进制数据作为包含 MIME 类型的嵌入式资源发送，请返回一个 <code>File</code> 代替</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>bytes</code>: Sent as <code>TextContent</code>, decoded as UTF-8 when possible and base64-encoded otherwise. Bytes nested in a <code>dict</code> or <code>list</code> get the same base64 fallback when the tool has no output schema; with an output schema, a <code>bytes</code> field must be valid UTF-8. To send arbitrary binary in a <code>dict</code> or <code>list</code>, annotate the values or items as pydantic's <code>Base64Bytes</code>. A pydantic model field typed <code>Base64Bytes</code> expects input that is already base64-encoded: assigning raw bytes such as <code>b"\xff\xfe"</code> to it yields an empty string, not an error. To send binary data as an embedded resource with a MIME type, return a <code>File</code> instead</p></details>

<p v-pre>- <code>fastmcp.utilities.types.Image</code> :作为 <code>ImageContent</code> 发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fastmcp.utilities.types.Image</code>: Sent as <code>ImageContent</code></p></details>

<p v-pre>- <code>fastmcp.utilities.types.Audio</code> :作为 <code>AudioContent</code> 发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fastmcp.utilities.types.Audio</code>: Sent as <code>AudioContent</code></p></details>

<p v-pre>- <code>fastmcp.utilities.types.File</code> :作为基数64-编码发送 <code>EmbeddedResource</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fastmcp.utilities.types.File</code>: Sent as base64-encoded <code>EmbeddedResource</code></p></details>

<p v-pre>- MCP SDK 内容块：发送到正时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCP SDK content blocks: Sent as-is</p></details>

<p v-pre>-上述任何一项的清单：按照上述规则转换每个项目</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A list of any of the above: Converts each item according to the above rules</p></details>

<p v-pre>- <code>None</code> :空响应的结果</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>None</code>: Results in an empty response</p></details>

#### 媒体帮助类

<p v-pre>FastMCP 为返回图像，音频，和文件提供帮助者类。 当返回其中的一个类时，无论是直接还是作为列表的一部分， FastMCP 自动将其转换为适当的 MCP 内容块。 例如，如果返回一个 <code>fastmcp.utilities.types.Image</code> 对象， FastMCP 将转换为一个 MCP <code>ImageContent</code> 块，并带有正确的MIME类型和基数64编码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides helper classes for returning images, audio, and files. When you return one of these classes, either directly or as part of a list, FastMCP automatically converts it to the appropriate MCP content block. For example, if you return a <code>fastmcp.utilities.types.Image</code> object, FastMCP will convert it to an MCP <code>ImageContent</code> block with the correct MIME type and base64 encoding.</p></details>

`python`

<pre v-pre><code>from fastmcp.utilities.types import Image, Audio, File&#10;&#10;@mcp.tool&#10;def get_chart() -&gt; Image:&#10;    """Generate a chart image."""&#10;    return Image(path="chart.png")&#10;&#10;@mcp.tool&#10;def get_multiple_charts() -&gt; list[Image]:&#10;    """Return multiple charts."""&#10;    return [Image(path="chart1.png"), Image(path="chart2.png")]</code></pre>

**提示**

<p v-pre>帮助类仅在直接返回或作为列表的一部分时自动转换为 MCP 内容块。 对于像dicts这样的更复杂的容器，可以手动转换为 MCP 类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Helper classes are only automatically converted to MCP content blocks when returned directly or as part of a list. For more complex containers like dicts, you can manually convert them to MCP types:</p></details>

`python`

<pre v-pre><code># ✅ Automatic conversion&#10;return Image(path="chart.png")&#10;return [Image(path="chart1.png"), "text content"]&#10;&#10;# ❌ Will not be automatically converted&#10;return {"image": Image(path="chart.png")}&#10;&#10;# ✅ Manual conversion for nested use&#10;return {"image": Image(path="chart.png").to_image_content()}</code></pre>

<p v-pre>每个帮助者类接受 <code>path=</code> 或 <code>data=</code> (相互排斥):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each helper class accepts either <code>path=</code> or <code>data=</code> (mutually exclusive):</p></details>

<p v-pre>- <code>path</code> :文件路径(字符串或路径对象) -从扩展中检测到的 MIME 类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: File path (string or Path object) - MIME type detected from extension</p></details>

<p v-pre>- <code>data</code> : Raw 字节 - 需要为 MIME 类型提供 <code>format=</code> 参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>data</code>: Raw bytes - requires <code>format=</code> parameter for MIME type</p></details>

<p v-pre>- <code>format</code> :可选格式覆盖(如"png","wav","pdf")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>format</code>: Optional format override (e.g., "png", "wav", "pdf")</p></details>

<p v-pre>- <code>name</code> :使用 <code>data=</code> 时，可选名称 <code>File</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Optional name for <code>File</code> when using <code>data=</code></p></details>

<p v-pre>- <code>annotations</code> :内容的可选说明 MCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>annotations</code>: Optional MCP annotations for the content</p></details>

#### 表格和图表

<p v-pre>要返回表格数据，请返回记录清单。 FastMCP 以文本和 <code>structuredContent</code> 的形式发送，因此任何客户端都可以读取行：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To return tabular data, return a list of records. FastMCP sends it as text and as <code>structuredContent</code>, so any client can read the rows:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Orders")&#10;&#10;&#10;@mcp.tool&#10;def list_orders() -&gt; list[dict]:&#10;    """Return recent orders as a list of records."""&#10;    return [&#10;        {"order_id": 1001, "customer": "Acme", "total": 249.50},&#10;        {"order_id": 1002, "customer": "Globex", "total": 80.00},&#10;    ]</code></pre>

<p v-pre>要在支持它的主机中将记录作为交互式表格或图表来制作，请参见 MCP Apps .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To render records as an interactive table or chart in hosts that support it, see MCP Apps.</p></details>

[应用概览](/mcp/fastmcp/apps/overview)

### 结构化输出

**引入版本**　2.10.0

<p v-pre>6/18/2025 MCP spec更新引入了结构化内容：一个JSON对象随传统内容一起发送。 FastMCP 当工具返回具有JSON对象表示的数据时，自动创建结构化输出与传统内容并列。 这提供了机器可读的JSON数据，客户端可以将数据解析回 Python 对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The 6/18/2025 MCP spec update introduced structured content: a JSON object sent alongside traditional content. FastMCP automatically creates structured outputs alongside traditional content when your tool returns data that has a JSON object representation. This provides machine-readable JSON data that clients can deserialize back to Python objects.</p></details>

[introduced](https://modelcontextprotocol.io/specification/2025-06-18/server/tools#structured-content)

<p v-pre>自动结构化内容规则：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Automatic Structured Content Rules:</p></details>

<p v-pre>- 对象类结果 ( <code>dict</code> , Pydantic 模型，数据类) − 总是成为结构化的内容(即使没有输出计划)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Object-like results (<code>dict</code>, Pydantic models, dataclasses) → Always become structured content (even without output schema)</p></details>

<p v-pre>-非对象结果( <code>int</code> , <code>str</code> , <code>list</code> ) ——只有当有输出计划验证/序列化时，才成为结构化内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Non-object results (<code>int</code>, <code>str</code>, <code>list</code>) → Only become structured content if there's an output schema to validate/serialize them</p></details>

<p v-pre>-所有结果 —— 总是成为传统内容块向后兼容</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- All results → Always become traditional content blocks for backward compatibility</p></details>

**说明**

<p v-pre>这种自动行为使客户端能够与人可读内容一起接收机器可读数据，而不需要对象类返回的明确输出计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This automatic behavior enables clients to receive machine-readable data alongside human-readable content without requiring explicit output schemas for object-like returns.</p></details>

#### 词典和对象

<p v-pre>当您的工具返回一个词典，数据类，或 Pydantic 模型， FastMCP 自动从它创建结构化的内容。 结构化内容包含实际对象数据，使得客户端很容易将对象解析回原生对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When your tool returns a dictionary, dataclass, or Pydantic model, FastMCP automatically creates structured content from it. The structured content contains the actual object data, making it easy for clients to deserialize back to native objects.</p></details>

`python Tool Definition`

<pre v-pre><code>@mcp.tool&#10;def get_user_data(user_id: str) -&gt; dict:&#10;    """Get user data."""&#10;    return {"name": "Alice", "age": 30, "active": True}</code></pre>

`json MCP Result`

<pre v-pre><code>{&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "{\n  \"name\": \"Alice\",\n  \"age\": 30,\n  \"active\": true\n}"&#10;    }&#10;  ],&#10;  "structuredContent": {&#10;    "name": "Alice",&#10;    "age": 30,&#10;    "active": true&#10;  }&#10;}</code></pre>

#### 初级和收藏

<p v-pre>当您的工具返回原始类型(int,str, bul)或集合(list, set)时， FastMCP 需要返回类型注释来生成结构化的内容。 注释告诉 FastMCP 如何验证和序列化结果。 注释必须说一些关于物品的内容：一个赤 <code>list</code> , <code>tuple</code> ，或 <code>Sequence</code> (或 <code>list[Any]</code> ) 描述无一文，因此 FastMCP 推断没有输出计划用于它，与 <code>Any</code> 相同。 需要结构化输出时使用 <code>list[int]</code> , <code>list[dict]</code> 等来进行集合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When your tool returns a primitive type (int, str, bool) or a collection (list, set), FastMCP needs a return type annotation to generate structured content. The annotation tells FastMCP how to validate and serialize the result. The annotation has to say something about the items: a bare <code>list</code>, <code>tuple</code>, or <code>Sequence</code> (or <code>list[Any]</code>) describes nothing, so FastMCP infers no output schema for it, the same as for <code>Any</code>. Use <code>list[int]</code>, <code>list[dict]</code>, and so on when you want structured output for a collection.</p></details>

<p v-pre>没有类型的注释，该工具只产生 <code>content</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without a type annotation, the tool only produces <code>content</code>:</p></details>

`python Tool Definition`

<pre v-pre><code>@mcp.tool&#10;def calculate_sum(a: int, b: int):&#10;    """Calculate sum without return annotation."""&#10;    return a + b  # Returns 8</code></pre>

`json MCP Result`

<pre v-pre><code>{&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "8"&#10;    }&#10;  ]&#10;}</code></pre>

<p v-pre>当添加回向注释时，例如 <code>-&gt; int</code> , FastMCP 通过将原始值包在 <code>&#123;"result": ...&#125;</code> 对象中来生成 <code>structuredContent</code> ，因为JSON schemas需要对象类型根来进行结构输出：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you add a return annotation, such as <code>-&gt; int</code>, FastMCP generates <code>structuredContent</code> by wrapping the primitive value in a <code>&#123;"result": ...&#125;</code> object, since JSON schemas require object-type roots for structured output:</p></details>

`python Tool Definition`

<pre v-pre><code>@mcp.tool&#10;def calculate_sum(a: int, b: int) -&gt; int:&#10;    """Calculate sum with return annotation."""&#10;    return a + b  # Returns 8</code></pre>

`json MCP Result`

<pre v-pre><code>{&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "8"&#10;    }&#10;  ],&#10;  "structuredContent": {&#10;    "result": 8&#10;  }&#10;}</code></pre>

#### 类型型号

<p v-pre>回转类型说明工作，任何可以转换为JSON schema的类型。 数据类和 Pydantic 模型特别有用，因为 FastMCP 提取其域定义来创建详细的计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return type annotations work with any type that can be converted to a JSON schema. Dataclasses and Pydantic models are particularly useful because FastMCP extracts their field definitions to create detailed schemas.</p></details>

`python Tool Definition`

<pre v-pre><code>from dataclasses import dataclass&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP()&#10;&#10;@dataclass&#10;class Person:&#10;    name: str&#10;    age: int&#10;    email: str&#10;&#10;@mcp.tool&#10;def get_user_profile(user_id: str) -&gt; Person:&#10;    """Get a user's profile information."""&#10;    return Person(&#10;        name="Alice",&#10;        age=30,&#10;        email="alice@example.com",&#10;    )</code></pre>

`json Generated Output Schema`

<pre v-pre><code>{&#10;  "properties": {&#10;    "name": {"title": "Name", "type": "string"},&#10;    "age": {"title": "Age", "type": "integer"},&#10;    "email": {"title": "Email", "type": "string"}&#10;  },&#10;  "required": ["name", "age", "email"],&#10;  "title": "Person",&#10;  "type": "object"&#10;}</code></pre>

`json MCP Result`

<pre v-pre><code>{&#10;  "content": [&#10;    {&#10;      "type": "text",&#10;      "text": "{\"name\": \"Alice\", \"age\": 30, \"email\": \"alice@example.com\"}"&#10;    }&#10;  ],&#10;  "structuredContent": {&#10;    "name": "Alice",&#10;    "age": 30,&#10;    "email": "alice@example.com"&#10;  }&#10;}</code></pre>

<p v-pre><code>Person</code> 数据类成为了描述预期格式的输出计划(second tab). 执行时，客户端会收到结果(第三标签)，同时带有 <code>content</code> 和 <code>structuredContent</code> 字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Person</code> dataclass becomes an output schema (second tab) that describes the expected format. When executed, clients receive the result (third tab) with both <code>content</code> and <code>structuredContent</code> fields.</p></details>

### 输出Schemas

**引入版本**　2.10.0

<p v-pre>6/18/2025 MCP spec更新引入了输出计划，这是描述一个工具的预期输出格式的新方法。 当提供输出计划时，工具*must* 返回与计划匹配的结构化输出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The 6/18/2025 MCP spec update introduced output schemas, which are a new way to describe the expected output format of a tool. When an output schema is provided, the tool *must* return structured output that matches the schema.</p></details>

[introduced](https://modelcontextprotocol.io/specification/2025-06-18/server/tools#output-schema)

<p v-pre>当您在函数中添加返回类型注释时， FastMCP 自动生成描述预期输出格式的 JSON 计划。 这些计划帮助 MCP 客户理解和验证他们收到的结构化数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you add return type annotations to your functions, FastMCP automatically generates JSON schemas that describe the expected output format. These schemas help MCP clients understand and validate the structured data they receive.</p></details>

#### 初级类型包装

<p v-pre>对于原始返回类型(如 <code>int</code> , <code>str</code> , <code>bool</code> ), FastMCP 自动将结果包在一个 <code>"result"</code> 键下，以创建有效的结构输出：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For primitive return types (like <code>int</code>, <code>str</code>, <code>bool</code>), FastMCP automatically wraps the result under a <code>"result"</code> key to create valid structured output:</p></details>

`python Primitive Return Type`

<pre v-pre><code>@mcp.tool&#10;def calculate_sum(a: int, b: int) -&gt; int:&#10;    """Add two numbers together."""&#10;    return a + b</code></pre>

`json Generated Schema (Wrapped)`

<pre v-pre><code>{&#10;  "type": "object",&#10;  "properties": {&#10;    "result": {"type": "integer"}&#10;  },&#10;  "x-fastmcp-wrap-result": true&#10;}</code></pre>

`json Structured Output`

<pre v-pre><code>{&#10;  "result": 8&#10;}</code></pre>

#### 手动Schema 控制

<p v-pre>您可以通过提供自定义来覆盖自动生成的策略 <code>output_schema</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can override the automatically generated schema by providing a custom <code>output_schema</code>:</p></details>

`python`

<pre v-pre><code>@mcp.tool(output_schema={&#10;    "type": "object", &#10;    "properties": {&#10;        "data": {"type": "string"},&#10;        "metadata": {"type": "object"}&#10;    }&#10;})&#10;def custom_schema_tool() -&gt; dict:&#10;    """Tool with custom output schema."""&#10;    return {"data": "Hello", "metadata": {"version": "1.0"}}</code></pre>

<p v-pre>Schema生成工作涉及最常见的类型，包括基本类型，集合，联盟类型， Pydantic 模型，TypedDict结构，以及数据类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Schema generation works for most common types including basic types, collections, union types, Pydantic models, TypedDict structures, and dataclasses.</p></details>

**警告**

<p v-pre>重要的制约因素：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Important Constraints:</p></details>

<p v-pre>- 输出计划必须是对象类型( <code>"type": "object"</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Output schemas must be object types (<code>"type": "object"</code>)</p></details>

<p v-pre>-如果您提供了输出方案，您的工具必须返回匹配其的结构化输出</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- If you provide an output schema, your tool must return structured output that matches it</p></details>

<p v-pre>-然而，你可以提供结构化输出，而无需输出计划(使用 <code>ToolResult</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- However, you can provide structured output without an output schema (using <code>ToolResult</code>)</p></details>

### 工具结果和元数据

<p v-pre>对于工具响应的完整控制，返回一个 <code>ToolResult</code> 对象。 这给了你对工具输出的所有方面的明确控制：传统内容，结构化数据和元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete control over tool responses, return a <code>ToolResult</code> object. This gives you explicit control over all aspects of the tool's output: traditional content, structured data, and metadata.</p></details>

`python`

<pre v-pre><code>from fastmcp.tools import ToolResult&#10;from mcp.types import TextContent&#10;&#10;@mcp.tool&#10;def advanced_tool() -&gt; ToolResult:&#10;    """Tool with full control over output."""&#10;    return ToolResult(&#10;        content=[TextContent(type="text", text="Found 42 matches for 'value'")],&#10;        structured_content={"data": "value", "count": 42},&#10;        meta={"execution_time_ms": 145}&#10;    )</code></pre>

<p v-pre><code>ToolResult</code> 接受四个字段：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ToolResult</code> accepts four fields:</p></details>

<p v-pre><code>content</code> - MCP 内容块返回客户端。 客户端可能向用户展示，许多客户端也将它们传递给模型，有时会代替 <code>structured_content</code> . 可以是字符串(自动转换为 <code>TextContent</code> )，包含 MCP 内容块的列表，也可以是任何可序列的值(转换为JSON字符串). 至少有 <code>content</code> 或 <code>structured_content</code> 个必须提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>content</code> - The MCP content blocks returned to the client. Clients may show them to the user, and many clients also pass them to the model, sometimes instead of <code>structured_content</code>. Can be a string (automatically converted to <code>TextContent</code>), a list of MCP content blocks, or any serializable value (converted to JSON string). At least one of <code>content</code> or <code>structured_content</code> must be provided.</p></details>

`python`

<pre v-pre><code>from mcp.types import ImageContent, TextContent&#10;&#10;# Simple string&#10;ToolResult(content="Hello, world!")&#10;&#10;# List of content blocks&#10;ToolResult(content=[&#10;    TextContent(type="text", text="Result: 42"),&#10;    ImageContent(type="image", data="base64...", mime_type="image/png")&#10;])</code></pre>

<p v-pre><code>structured_content</code> - 包含结构化数据的词典，与工具输出的图案相匹配。 这使客户能够以方案方式处理结果。 如果你提供 <code>structured_content</code> ，它必须是字典或 <code>None</code> . 如果只提供 <code>structured_content</code> ，它也会作为 <code>content</code> (转换为JSON字符串)使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>structured_content</code> - A dictionary containing structured data that matches your tool's output schema. This enables clients to programmatically process the results. If you provide <code>structured_content</code>, it must be a dictionary or <code>None</code>. If only <code>structured_content</code> is provided, it will also be used as <code>content</code> (converted to JSON string).</p></details>

<p v-pre>当设置两者时，make <code>content</code> 携带相同的数据，要么是序列化的JSON，要么是包含值的文本。 MCP 规范说，一个返回结构化内容的工具也应该在文本块中返回，而只读 <code>content</code> 的客户端则从未看到 <code>structured_content</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you set both, make <code>content</code> carry the same data, either as the serialized JSON or as text that includes the values. The MCP specification says a tool that returns structured content should also return it in a text block, and a client that reads only <code>content</code> never sees <code>structured_content</code>.</p></details>

`python`

<pre v-pre><code>import json&#10;&#10;users = {"users": [{"name": "Alice"}, {"name": "Bob"}]}&#10;&#10;ToolResult(&#10;    content=json.dumps(users),&#10;    structured_content=users,&#10;)</code></pre>

<p v-pre><code>meta</code> 2.13.1 运行时关于工具执行的元数据。 使用此功能用于性能度量，调试信息，或不属于内容或结构输出的任何客户端特定数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>meta</code> 2.13.1 Runtime metadata about the tool execution. Use this for performance metrics, debugging information, or any client-specific data that doesn't belong in the content or structured output.</p></details>

`python`

<pre v-pre><code>ToolResult(&#10;    content="Analysis complete: positive",&#10;    structured_content={"result": "positive"},&#10;    meta={&#10;        "execution_time_ms": 145,&#10;        "model_version": "2.1",&#10;        "confidence": 0.95&#10;    }&#10;)</code></pre>

<p v-pre><code>is_error</code> - 将结果标为工具执行错误。 默认为 <code>False</code> . <code>True</code> 当，客户端接收内容时，会因错误结果( <code>isError: true</code> )而不是成功，而无需您的工具提出例外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>is_error</code> - Marks the result as a tool execution error. Defaults to <code>False</code>. When <code>True</code>, the client receives the content as an error result (<code>isError: true</code>) instead of a success, without your tool raising an exception.</p></details>

`python`

<pre v-pre><code>ToolResult(content="Upstream service unavailable", is_error=True)</code></pre>

**说明**

<p v-pre><code>ToolResult</code> 中的 <code>meta</code> 字段是用于运行时间元数据，涉及工具执行(例如执行时间，性能度量). 这与 <code>@mcp.tool(meta=&#123;...&#125;)</code> 中的 <code>meta</code> 参数是分开的，它提供了工具定义本身的静态元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>meta</code> field in <code>ToolResult</code> is for runtime metadata about tool execution (e.g., execution time, performance metrics). This is separate from the <code>meta</code> parameter in <code>@mcp.tool(meta=&#123;...&#125;)</code>, which provides static metadata about the tool definition itself.</p></details>

<p v-pre>返回 <code>ToolResult</code> 时，你拥有完全的控制 - FastMCP 不会自动包装或转换你的数据。 <code>ToolResult</code> 可以通过输出计划或不使用输出计划返回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When returning <code>ToolResult</code>, you have full control - FastMCP won't automatically wrap or transform your data. <code>ToolResult</code> can be returned with or without an output schema.</p></details>

### 自定义序列化

<p v-pre>当需要自定义序列化(如YAML,Markdown表格，或专用格式)时，返回 <code>ToolResult</code> ，并带有你序列化的内容。 这使得序列化在工具代码中清晰可见：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you need custom serialization (like YAML, Markdown tables, or specialized formats), return <code>ToolResult</code> with your serialized content. This makes the serialization explicit and visible in your tool's code:</p></details>

`python`

<pre v-pre><code>import yaml&#10;from fastmcp import FastMCP&#10;from fastmcp.tools import ToolResult&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.tool&#10;def get_config() -&gt; ToolResult:&#10;    """Returns configuration as YAML."""&#10;    data = {"api_key": "abc123", "debug": True, "rate_limit": 100}&#10;    return ToolResult(&#10;        content=yaml.dump(data, sort_keys=False),&#10;        structured_content=data&#10;    )</code></pre>

**提示**

<p v-pre>对于跨多个工具的可重复使用的序列化，创建一个折叠器，以返回 <code>ToolResult</code> . 这使得您可以用其他行为(博客，验证，缓存)来编译序列器，并保持序列化在工具定义中可见。 完整的执行请参见example/custom_tool_seriderizer_decorator.py.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For reusable serialization across multiple tools, create a wrapper decorator that returns <code>ToolResult</code>. This lets you compose serializers with other behaviors (logging, validation, caching) and keeps the serialization visible at the tool definition. See examples/custom_tool_serializer_decorator.py for a complete implementation.</p></details>

[examples/custom_tool_serializer_decorator.py](https://github.com/PrefectHQ/fastmcp/blob/main/examples/custom_tool_serializer_decorator.py)

## 错误处理

**引入版本**　2.4.1

<p v-pre>使用 <code>ToolError</code> 给LLM一个可以执行的邮件，包括给一个无效的日期范围或不存在的实体ID等预期的商业错误。 它不是为服务器错误保留的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>ToolError</code> to give the LLM a message it can act on, including for expected business errors such as an invalid date range or an entity ID that does not exist. It is not reserved for server bugs.</p></details>

<p v-pre><code>fastmcp.exceptions</code> 中的例外描述不同的背景：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The exceptions in <code>fastmcp.exceptions</code> describe different contexts:</p></details>

<table v-pre><tbody><tr><th>例外</th><th>什么时候用</th></tr><tr><td><code>ToolError</code></td><td>工具无法完成操作。 给调用者一个安全，可操作的信息，以便它能够纠正其论据或选择另一个动作。</td></tr><tr><td><code>ValidationError</code></td><td>参数或返回值验证失败。 FastMCP 也提出来作为函数工具参数验证。 这与 <code>pydantic.ValidationError</code> 不同。 协议中任一部分的响应取决于处理错误的地点，如下文所述。</td></tr><tr><td><code>AuthorizationError</code></td><td>授权检查或自定义中间软件拒绝访问。 组件级授权可以隐藏组件从查取和上市中，因此结果取决于检查运行地点。</td></tr><tr><td><code>NotFoundError</code></td><td>FastMCP 组件搜索失败，例如缺少工具，资源，或即时。 对于工具内缺失的商业实体，使用 <code>ToolError</code> 并带有关于该实体的信息。</td></tr></tbody></table>

<p v-pre>在默认错误处理中， <code>ToolError</code> , FastMCP 的 <code>ValidationError</code> ，以及 <code>AuthorizationError</code> 到达 <code>tools/call</code> 处理器成为工具结果，与 <code>isError: true</code> . 这是 JSON-RPC 描述一个失败的工具调用的结果，区别于一个 JSON-RPC 带有数字代码的错误。 其他操作和错误处理中间软件都有自己的映射;仅更改例外类并不选择线条错误代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With default error handling, <code>ToolError</code>, FastMCP's <code>ValidationError</code>, and <code>AuthorizationError</code> reaching the <code>tools/call</code> handler become a tool result with <code>isError: true</code>. This is a JSON-RPC result describing a failed tool call, distinct from a JSON-RPC error with a numeric code. Other operations and error-handling middleware have their own mappings; changing the exception class alone does not select a wire error code.</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

<p v-pre>set <code>mask_error_details=True</code> 以掩盖工具执行期间提出的普通例外。 FastMCP 明确错误，如 <code>ToolError</code> 和 <code>ValidationError</code> 保留其消息，因此这些消息必须安全地发送给调用者。 例如，这个工具在掩盖出乎意料的内部故障的同时，会暴露出一个可操作的日期-距离错误：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>mask_error_details=True</code> to mask ordinary exceptions raised during tool execution. Explicit FastMCP errors such as <code>ToolError</code> and <code>ValidationError</code> keep their messages, so those messages must be safe to send to the caller. For example, this tool exposes an actionable date-range error while masking unexpected internal failures:</p></details>

`python`

<pre v-pre><code>import logging&#10;from datetime import date&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.exceptions import ToolError&#10;&#10;mcp = FastMCP("DateTools", mask_error_details=True)&#10;&#10;&#10;@mcp.tool&#10;def count_days(start_date: date, end_date: date) -&gt; int:&#10;    """Count the days in a date range."""&#10;    if start_date &gt;= end_date:&#10;        raise ToolError(&#10;            "start_date must be before end_date. Please correct the date range.",&#10;            log_level=logging.WARNING,&#10;        )&#10;    return (end_date - start_date).days</code></pre>

<p v-pre><code>log_level</code> 参数控制工具执行日志条目 <code>ToolError</code> (默认： <code>logging.ERROR</code> ). FastMCP 's <code>ValidationError</code> 在工具执行时在 <code>WARNING</code> 记录。 验证警告识别工具，对于 Pydantic 错误，包括错误计数和内置错误类型(如 <code>int_parsing</code> ). 自定义错误代码报告为 <code>custom_error</code> . 参数值，验证位置，以及验证器消息都省略，因为它们可能包含私人客户端数据。 这不会改变返回到调用器的验证细节，也不会修改明确的调试日志或自定义的中间软件日志。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>log_level</code> argument controls the tool-execution log entry for <code>ToolError</code> (default: <code>logging.ERROR</code>). FastMCP's <code>ValidationError</code> is logged at <code>WARNING</code> during tool execution. Validation warnings identify the tool and, for Pydantic errors, include the error count and built-in error types (such as <code>int_parsing</code>). Custom error codes are reported as <code>custom_error</code>. Argument values, validation locations, and validator messages are omitted because they may contain private client data. This does not change the validation details returned to the caller or redact explicit debug logging or custom middleware logs.</p></details>

<p v-pre>逻辑严重性， MCP 反应，和追踪状态是分开的。 例外通过一个录制的 FastMCP 服务器横跨它 <code>ERROR</code> ，如遥测错误处理中描述的。 降低 <code>log_level</code> 改变记录，而不是这个跨度处理。 外部仪表板可采用自己的分类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Log severity, MCP responses, and trace status are separate. Exceptions propagating through a recorded FastMCP server span mark it <code>ERROR</code>, as described in Telemetry error handling. Lowering <code>log_level</code> changes logging, not this span handling. External dashboards may apply their own classification.</p></details>

[OpenTelemetry 可观测性](/mcp/fastmcp/servers/telemetry)

## 超时

**引入版本**　3.0.0

<p v-pre>工具可以指定一个 <code>timeout</code> 参数来拒绝需要过长的操作。 当超时时，客户端会收到一个 MCP 错误而不是工具的结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools can specify a <code>timeout</code> parameter to reject operations that take too long. When the timeout is exceeded, the client receives an MCP error instead of the tool's result.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP()&#10;&#10;@mcp.tool(timeout=30.0)&#10;async def fetch_data(url: str) -&gt; dict:&#10;    """Fetch data with a 30-second timeout."""&#10;    # If this takes longer than 30 seconds,&#10;    # the client receives an MCP error&#10;    ...</code></pre>

<p v-pre>超时以秒表示为浮点。 当一个工具超过其超时时， FastMCP 返回一个 MCP 错误，并带有代码 <code>-32000</code> ，以及一条信息，说明哪个工具超时，运行时间有多长。 同步和sync工具都支持超时——同步函数运行在线程池中，所以超时适用于整个操作，而不管执行模式如何。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Timeouts are specified in seconds as a float. When a tool exceeds its timeout, FastMCP returns an MCP error with code <code>-32000</code> and a message indicating which tool timed out and how long it ran. Both sync and async tools support timeouts—sync functions run in thread pools, so the timeout applies to the entire operation regardless of execution model.</p></details>

**说明**

<p v-pre>Async工具在他们的下一个取消检查站被取消。 同步工作进程线程不能中断： FastMCP 等待工作进程完成后再返回超时错误，直到那时才提供其依赖性。 超时不能消除副作用，也不能停止永远不返回的同步工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Async tools are cancelled at their next cancellation checkpoint. Synchronous worker threads cannot be interrupted: FastMCP waits for the worker to finish before returning the timeout error, keeping its dependencies available until then. A timeout does not undo side effects or stop a synchronous tool that never returns.</p></details>

**说明**

<p v-pre>工具必须明确选择进入超时。 没有服务器级别的默认超时设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools must explicitly opt-in to timeouts. There is no server-level default timeout setting.</p></details>

### 超时对后台任务

<p v-pre>超时适用于前景执行——当一个工具直接响应客户端请求运行时。 他们保护你的服务器免遭由于网络问题、资源争议或其他瞬间问题而意外挂起的工具的伤害</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Timeouts apply to foreground execution—when a tool runs directly in response to a client request. They protect your server from tools that unexpectedly hang due to network issues, resource contention, or other transient problems.</p></details>

**警告**

<p v-pre><code>timeout</code> 参数不适用于后台任务。 当一个工具作为后台任务运行( <code>task=True</code> )时，执行发生在一个 Docket 工作进程，而该 FastMCP 超时不执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>timeout</code> parameter does not apply to background tasks. When a tool runs as a background task (<code>task=True</code>), execution happens in a Docket worker where the FastMCP timeout is not enforced.</p></details>

<p v-pre>对于任务超时，请直接在函数签名中使用 Docket <code>Timeout</code> 依赖：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For task timeouts, use Docket's <code>Timeout</code> dependency directly in your function signature:</p></details>

`python`

<pre v-pre><code>from datetime import timedelta&#10;from docket import Timeout&#10;&#10;@mcp.tool(task=True)&#10;async def long_running_task(&#10;    data: str,&#10;    timeout: Timeout = Timeout(timedelta(minutes=10))&#10;) -&gt; str:&#10;    """Task with a 10-minute timeout enforced by Docket."""&#10;    ...</code></pre>

<p v-pre>更多关于任务超时和复试的参考文献，请参见 Docket .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the Docket documentation for more on task timeouts and retries.</p></details>

[Docket documentation](https://docket.lol/en/latest/task-behaviors/#task-timeouts)

<p v-pre>当工具超时， FastMCP 记录一个提示任务模式的警告。 使用 <code>task=True</code> 反之- 将后台任务卸载到分布的工作进程身上，让客户投票以取得进步。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a tool times out, FastMCP logs a warning suggesting task mode. For operations you know will be long-running, use <code>task=True</code> instead—background tasks offload work to distributed workers and let clients poll for progress.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

## 组件可见度

**引入版本**　3.0.0

<p v-pre>您可以控制哪些工具是使用服务器级启用控制为客户端启用的。 残废的工具不出现在 <code>list_tools</code> 中，不能被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can control which tools are enabled for clients using server-level enabled control. Disabled tools don't appear in <code>list_tools</code> and can't be called.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.tool(tags={"admin"})&#10;def admin_action() -&gt; str:&#10;    """Admin-only action."""&#10;    return "Done"&#10;&#10;@mcp.tool(tags={"public"})&#10;def public_action() -&gt; str:&#10;    """Public action."""&#10;    return "Done"&#10;&#10;# Disable specific tools by key&#10;mcp.disable(names={"admin_action"})&#10;&#10;# Disable tools by tag&#10;mcp.disable(tags={"admin"})&#10;&#10;# Or use allowlist mode - only enable tools with specific tags&#10;mcp.enable(tags={"public"}, only=True)</code></pre>

<p v-pre>参见全可见度控制API的可见度，包括密钥格式，基于标记的过滤，以及提供者级别的控制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Visibility for the complete visibility control API including key formats, tag-based filtering, and provider-level control.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

## MCP 说明

**引入版本**　2.2.7

<p v-pre>FastMCP 允许您通过注释在工具中添加专门的元数据。 这些说明在LLM 提示中传达工具在不消耗符号上下文的情况下如何对客户端应用程序进行行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP allows you to add specialized metadata to your tools through annotations. These annotations communicate how tools behave to client applications without consuming token context in LLM prompts.</p></details>

<p v-pre>说明在客户应用程序中有几个目的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Annotations serve several purposes in client applications:</p></details>

<p v-pre>- 增加方便用户的标题，以显示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Adding user-friendly titles for display purposes</p></details>

<p v-pre>- 说明工具是否修改数据或系统</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Indicating whether tools modify data or systems</p></details>

<p v-pre>- 描述工具的安全情况(破坏性与无损)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Describing the safety profile of tools (destructive vs. non-destructive)</p></details>

<p v-pre>- 与外部系统互动的工具发出信号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Signaling if tools interact with external systems</p></details>

<p v-pre>您可以在 <code>@mcp.tool</code> 装饰器中使用 <code>annotations</code> 参数向工具添加注释。 FastMCP 接受一个平庸的dict或 <code>ToolAnnotations</code> ;下面的例子使用 <code>ToolAnnotations</code> 来表示一致性和更强的编辑器/类型支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can add annotations to a tool using the <code>annotations</code> parameter in the <code>@mcp.tool</code> decorator. FastMCP accepts either a plain dict or <code>ToolAnnotations</code>; the examples below use <code>ToolAnnotations</code> for consistency and stronger editor/type support.</p></details>

`python`

<pre v-pre><code>from mcp.types import ToolAnnotations&#10;&#10;@mcp.tool(&#10;    annotations=ToolAnnotations(&#10;        title="Calculate Sum",&#10;        readOnlyHint=True,&#10;        openWorldHint=False,&#10;    )&#10;)&#10;def calculate_sum(a: float, b: float) -&gt; float:&#10;    """Add two numbers together."""&#10;    return a + b</code></pre>

<p v-pre>FastMCP 支持这些标准说明：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports these standard annotations:</p></details>

<table v-pre><tbody><tr><th>注释</th><th>类型</th><th>默认值</th><th>用途</th></tr><tr><td><code>title</code></td><td>字符串</td><td>-</td><td>显示用户界面的名称</td></tr><tr><td><code>readOnlyHint</code></td><td>布尔</td><td>虚假</td><td>显示工具是否只读而不修改</td></tr><tr><td><code>destructiveHint</code></td><td>布尔</td><td>真实</td><td>对于非只读工具，如果更改具有破坏性，则信号</td></tr><tr><td><code>idempotentHint</code></td><td>布尔</td><td>虚假</td><td>指出重复的相同调用是否具有与单一调用相同的效力</td></tr><tr><td><code>openWorldHint</code></td><td>布尔</td><td>真实</td><td>指定工具是否与外部系统交互</td></tr></tbody></table>

<p v-pre>记住，说明有助于改进用户的经验，但应作为咨询提示对待。 它们帮助客户端应用程序呈现适当的UI元素和安全控制，但不会单独强制实施安全界限。 总是专注于准确的制作你的注解代表你的工具实际做什么。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remember that annotations help make better user experiences but should be treated as advisory hints. They help client applications present appropriate UI elements and safety controls, but won't enforce security boundaries on their own. Always focus on making your annotations accurately represent what your tool actually does.</p></details>

### 使用注释提示

<p v-pre>MCP Claude和 ChatGPT 等客户端使用注释提示来确定何时跳过确认提示，以及如何向用户呈现工具。 最常用的提示是 <code>readOnlyHint</code> ，它表示一个工具只读数据而不做修改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP clients like Claude and ChatGPT use annotation hints to determine when to skip confirmation prompts and how to present tools to users. The most commonly used hint is <code>readOnlyHint</code>, which signals that a tool only reads data without making changes.</p></details>

<p v-pre>仅读工具通过以下方式改善用户体验：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read-only tools improve user experience by:</p></details>

<p v-pre>- 跳过安全操作确认提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Skipping confirmation prompts for safe operations</p></details>

<p v-pre>- 允许在不担心安全的情况下扩大准入范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Allowing broader access without security concerns</p></details>

<p v-pre>- 促成更积极的批量和缓冲</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Enabling more aggressive batching and caching</p></details>

<p v-pre>在一个工具在不修改状态的情况下检索数据、进行计算或检查状态时，标记为只读：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark a tool as read-only when it retrieves data, performs calculations, or checks status without modifying state:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp.types import ToolAnnotations&#10;&#10;mcp = FastMCP("Data Server")&#10;&#10;@mcp.tool(annotations=ToolAnnotations(readOnlyHint=True))&#10;def get_user(user_id: str) -&gt; dict:&#10;    """Retrieve user information by ID."""&#10;    return {"id": user_id, "name": "Alice"}&#10;&#10;@mcp.tool(&#10;    annotations=ToolAnnotations(&#10;        readOnlyHint=True,&#10;        idempotentHint=True,  # Same result for repeated calls&#10;        openWorldHint=False   # Only internal data&#10;    )&#10;)&#10;def search_products(query: str) -&gt; list[dict]:&#10;    """Search the product catalog."""&#10;    return [{"id": 1, "name": "Widget", "price": 29.99}]&#10;&#10;# Write operations - no readOnlyHint&#10;@mcp.tool()&#10;def update_user(user_id: str, name: str) -&gt; dict:&#10;    """Update user information."""&#10;    return {"id": user_id, "name": name, "updated": True}&#10;&#10;@mcp.tool(annotations=ToolAnnotations(destructiveHint=True))&#10;def delete_user(user_id: str) -&gt; dict:&#10;    """Permanently delete a user account."""&#10;    return {"deleted": user_id}</code></pre>

<p v-pre>对于写到数据库，发送通知，创建/更新/删除资源，或触发工作流程，省略 <code>readOnlyHint</code> 或设置为 <code>False</code> 的工具。 用于无法撤销的操作 <code>destructiveHint=True</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For tools that write to databases, send notifications, create/update/delete resources, or trigger workflows, omit <code>readOnlyHint</code> or set it to <code>False</code>. Use <code>destructiveHint=True</code> for operations that cannot be undone.</p></details>

<p v-pre>客户特定行为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client-specific behavior:</p></details>

<p v-pre>- ChatGPT : Chat模式下只读工具跳过确认提示(参见 ChatGPT 集成)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ChatGPT: Skips confirmation prompts for read-only tools in Chat mode (see ChatGPT integration)</p></details>

[ChatGPT 集成](/mcp/fastmcp/integrations/chatgpt)

<p v-pre>-Claude:使用提示来理解工具安全简介并作出更好的执行决定</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Claude: Uses hints to understand tool safety profiles and make better execution decisions</p></details>

## 通知

**引入版本**　2.9.1

<p v-pre>在服务器或提供者级别添加，删除，启用或失效的工具不会通知连接客户端。 客户在下次列出工具时看到变化，除非你更早地告诉他们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Adding, removing, enabling, or disabling tools at the server or provider level does not notify connected clients. Clients see the change the next time they list tools, unless you tell them sooner.</p></details>

<p v-pre><code>notify_tools_changed()</code> 告诉每个正在监听工具更改的客户端。 它全服务器，飞行中不需要任何请求，所以它从后台任务、提供者或工具中工作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>notify_tools_changed()</code> tells every client that is listening for tool changes. It is server-wide and needs no request in flight, so it works from a background task, a provider, or a tool:</p></details>

`python`

<pre v-pre><code>import asyncio&#10;&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Server")&#10;&#10;&#10;def report() -&gt; str:&#10;    return "Monthly report"&#10;&#10;&#10;async def enable_reports_later() -&gt; None:&#10;    await asyncio.sleep(60)&#10;    mcp.tool(report)&#10;    await mcp.notify_tools_changed()</code></pre>

<p v-pre>在 <code>2026-07-28</code> 协议上，一个服务器没有常备通道给客户端，因此更改通知只到达打开一个听流的客户端， <code>notify_tools_changed()</code> 是服务器如何向客户端发布。 附加在另一个服务器上的服务器，有 <code>mount()</code> , <code>add_provider()</code> ，或 <code>providers=</code> ，也到达客户端听这个父的。 代理服务器只有在请求中通知到达时，才会从它的上游服务器中转发列表更改。 由于代理机每请求打开上游会话，上游在请求之间宣布的更改不会到达代理机客户端。 听流生活在服务器过程中，因此，有几名工作进程或复制人只向与该过程相关的客户端发出调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On the <code>2026-07-28</code> protocol, a server has no standing channel to the client, so change notifications reach only clients that opened a listen stream, and <code>notify_tools_changed()</code> is how a server publishes to them. A server attached to another, with <code>mount()</code>, <code>add_provider()</code>, or <code>providers=</code>, also reaches clients listening on that parent. A proxy relays a list change from its upstream server only when the notification arrives during a request the proxy is forwarding. Because the proxy opens upstream sessions per request, a change the upstream announces between requests does not reach the proxy's clients. Listen streams live in the server process, so with several workers or replicas a call reaches only the clients connected to that process.</p></details>

[通知](/mcp/fastmcp/clients/notifications)

<p v-pre>客户端在较早时，握手时代的协议版本不打开听流，也不接收 <code>notify_tools_changed()</code> . 处理请求的工具可以通过发送 <code>notifications/tools/list_changed</code> 本身来告诉调用会话：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients on earlier, handshake-era protocol versions do not open listen streams and do not receive <code>notify_tools_changed()</code>. For them, the tool handling a request can tell the calling session by sending <code>notifications/tools/list_changed</code> itself:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.context import Context&#10;from mcp_types import ToolListChangedNotification&#10;&#10;mcp = FastMCP("Server")&#10;&#10;@mcp.tool&#10;async def unlock_extras(ctx: Context) -&gt; str:&#10;    def report() -&gt; str:&#10;        return "Monthly report"&#10;&#10;    mcp.tool(report)&#10;    await ctx.send_notification(ToolListChangedNotification())&#10;    return "Extras unlocked"</code></pre>

<p v-pre>使用 <code>ctx.enable_components()</code> 和 <code>ctx.disable_components()</code> 自动发送这些通知而更改会话的可见度。 见客户通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session visibility changes made with <code>ctx.enable_components()</code> and <code>ctx.disable_components()</code> send these notifications automatically. See Client Notifications.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

<p v-pre>客户端可以使用消息处理器处理这些通知，以自动刷新其工具列表或更新其界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients can handle these notifications using a message handler to automatically refresh their tool lists or update their interfaces.</p></details>

[通知](/mcp/fastmcp/clients/notifications)

## 访问 MCP 背景

<p v-pre>工具可以访问 MCP 功能，如日志，阅读资源，或通过 <code>Context</code> 对象报告进度。 要使用它，请在工具函数中添加一个参数，并带有类型提示 <code>Context</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools can access MCP features like logging, reading resources, or reporting progress through the <code>Context</code> object. To use it, add a parameter to your tool function with the type hint <code>Context</code>.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP(name="ContextDemo")&#10;&#10;@mcp.tool&#10;async def process_data(data_uri: str, ctx: Context) -&gt; dict:&#10;    """Process data from a resource with progress reporting."""&#10;    await ctx.info(f"Processing data from {data_uri}")&#10;&#10;    result = await ctx.read_resource(data_uri)&#10;    data = result.contents[0].content if result.contents else ""&#10;    await ctx.report_progress(progress=50, total=100)&#10;&#10;    summary = str(data)[:200]&#10;    await ctx.report_progress(progress=100, total=100)&#10;    return {"length": len(data), "summary": summary}</code></pre>

<p v-pre>上下文对象提供访问：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Context object provides access to:</p></details>

<p v-pre>- 日志记录： <code>ctx.debug()</code> 、 <code>ctx.info()</code> 、 <code>ctx.warning()</code> 、 <code>ctx.error()</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Logging: <code>ctx.debug()</code>, <code>ctx.info()</code>, <code>ctx.warning()</code>, <code>ctx.error()</code></p></details>

<p v-pre>- 进度报告： <code>ctx.report_progress(progress, total)</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Progress Reporting: <code>ctx.report_progress(progress, total)</code></p></details>

<p v-pre>- 资源存取： <code>ctx.read_resource(uri)</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resource Access: <code>ctx.read_resource(uri)</code></p></details>

<p v-pre>- 请求信息： <code>ctx.request_id</code> , <code>ctx.client_id</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Request Information: <code>ctx.request_id</code>, <code>ctx.client_id</code></p></details>

<p v-pre>关于背景对象及其全部能力的完整文档，请参见背景文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For full documentation on the Context object and all its capabilities, see the Context documentation.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

## 服务器行为

### 复制工具

**引入版本**　2.1.0

<p v-pre>如何控制着 FastMCP 服务器如果注册同一组件两次，则其行为。 身份是组件的型号，名称，和版本一起，所以一个工具和一个提示可能共享一个名称，一个工具的两个版本共存。 仅仅是三条罪状的重复重复 <code>on_duplicate</code> 论点为每一种组件类型设定了一次政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can control how the FastMCP server behaves if you register the same component twice. Identity is the component's type, name, and version together, so a tool and a prompt may share a name, and two versions of one tool coexist. Only an exact repeat of all three counts as a duplicate. The <code>on_duplicate</code> argument sets that policy once for every component type.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(&#10;    name="StrictServer",&#10;    # Configure behavior for exact component duplicates&#10;    on_duplicate="error"&#10;)&#10;&#10;@mcp.tool&#10;def my_tool(): return "Version 1"&#10;&#10;# This will now raise a ValueError because 'my_tool' already exists&#10;# and on_duplicate is set to "error".&#10;# @mcp.tool&#10;# def my_tool(): return "Version 2"</code></pre>

<p v-pre>重复行为选项有：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The duplicate behavior options are:</p></details>

<p v-pre>- <code>"warn"</code> (默认):记录一个警告，新工具替换旧工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"warn"</code> (default): Logs a warning and the new tool replaces the old one.</p></details>

<p v-pre>- <code>"error"</code> :提出 <code>ValueError</code> ，防止重复登记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"error"</code>: Raises a <code>ValueError</code>, preventing the duplicate registration.</p></details>

<p v-pre>- <code>"replace"</code> :静静地用新工具取代现有工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"replace"</code>: Silently replaces the existing tool with the new one.</p></details>

<p v-pre>- <code>"ignore"</code> :保留原始工具，忽略新注册尝试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"ignore"</code>: Keeps the original tool and ignores the new registration attempt.</p></details>

### 删除工具

**引入版本**　2.3.4

<p v-pre>您可以通过服务器的本地提供者动态删除服务器上的工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can dynamically remove tools from a server through its local provider:</p></details>

[本地提供方](/mcp/fastmcp/servers/providers/local)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="DynamicToolServer")&#10;&#10;@mcp.tool&#10;def calculate_sum(a: int, b: int) -&gt; int:&#10;    """Add two numbers together."""&#10;    return a + b&#10;&#10;mcp.local_provider.remove_tool("calculate_sum")</code></pre>

## 版本管理

**引入版本**　3.0.0

<p v-pre>工具支持版本，允许您在客户端自动接收最高版本的同时，在同一名称下维护多个执行。 版本比较、检索和迁移模式的完整文件见版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools support versioning, allowing you to maintain multiple implementations under the same name while clients automatically receive the highest version. See Versioning for complete documentation on version comparison, retrieval, and migration patterns.</p></details>

[组件版本管理](/mcp/fastmcp/servers/versioning)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
