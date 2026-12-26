---
title: "代码模式"
editLink: false
prev: false
next: false
outline: 2
---

# 代码模式

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/transforms/code-mode.mdx) · [中文站对照](https://fastmcp.cn/servers/transforms/code-mode)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>让 LLMs 写 Python 来在沙盒中管弦乐工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Let LLMs write Python to orchestrate tools in a sandbox</p></details>

**引入版本**　3.1.0

**警告**

<p v-pre>代码代号是实验性的。 核心界面是稳定的，但具体的发现工具及其参数可能会随着我们更多地了解哪些方法在实践中最有效而演变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CodeMode is experimental. The core interface is stable, but the specific discovery tools and their parameters may evolve as we learn more about what works best in practice.</p></details>

<p v-pre>标准 MCP 工具使用有两个缩放问题。 首先，目录中的每一工具都被装入LLM的前身——有数百个工具，也就是在LLM甚至读到用户请求之前花费了数万个符号。 其次，每个工具调用都是一个圆通：LLM调用一个工具，结果通过上下文窗口返回，LLM对此的原因，调用另一个工具等等。 仅用于喂养下一步的中间结果仍然在燃烧流经模型的标志物。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standard MCP tool usage has two scaling problems. First, every tool in the catalog is loaded into the LLM's context upfront — with hundreds of tools, that's tens of thousands of tokens spent before the LLM even reads the user's request. Second, every tool call is a round-trip: the LLM calls a tool, the result passes back through the context window, the LLM reasons about it, calls another tool, and so on. Intermediate results that only exist to feed the next step still burn tokens flowing through the model.</p></details>

<p v-pre>代码模块解决了这两个问题。 LLM 与其看到整个工具目录，不如获得元工具，用于发现可用的，以及用于写写和执行代码，将它所需要的工具称为工具。 它根据要求发现，写一个脚本，用链子工具在沙盒中调用，只得到最后的答案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CodeMode solves both problems. Instead of seeing your entire tool catalog, the LLM gets meta-tools for discovering what's available and for writing and executing code that calls the tools it needs. It discovers on demand, writes a script that chains tool calls in a sandbox, and gets back only the final answer.</p></details>

<p v-pre>这种方法由 Cloudflare 在代码模式中引入，并由Anthropic在代码执行中与 MCP 进一步探讨。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The approach was introduced by Cloudflare in Code Mode and explored further by Anthropic in Code Execution with MCP.</p></details>

[Code Mode](https://blog.cloudflare.com/code-mode/) · [Code Execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)

## 快速上手

**提示**

<p v-pre>CodeMode 需要额外的 <code>code-mode</code> 沙盒支持。 与 <code>pip install "fastmcp[code-mode]"</code> 一起安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CodeMode requires the <code>code-mode</code> extra for sandbox support. Install it with <code>pip install "fastmcp[code-mode]"</code>.</p></details>

<p v-pre>您使用正常注册工具的普通服务器，并添加一个 <code>CodeMode</code> 变换。 变换将您现有的工具包在代码模式机械中——您的工具功能完全没有改变：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You take a normal server with normally registered tools and add a <code>CodeMode</code> transform. The transform wraps your existing tools in the code mode machinery — your tool functions don't change at all:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.experimental.transforms.code_mode import CodeMode&#10;&#10;mcp = FastMCP("Server", transforms=[CodeMode()])&#10;&#10;@mcp.tool&#10;def add(x: int, y: int) -&gt; int:&#10;    """Add two numbers."""&#10;    return x + y&#10;&#10;@mcp.tool&#10;def multiply(x: int, y: int) -&gt; int:&#10;    """Multiply two numbers."""&#10;    return x * y</code></pre>

<p v-pre>连接到此服务器的客户端不再直接看到 <code>add</code> 和 <code>multiply</code> . 相反，他们看到了CodeMode提供的元工具——用于发现可用的，并针对它执行代码的工具。 原始工具还在那里，但通过CodeMode层访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients connecting to this server no longer see <code>add</code> and <code>multiply</code> directly. Instead, they see the meta-tools that CodeMode provides — tools for discovering what's available and executing code against it. The original tools are still there, but they're accessed through the CodeMode layer.</p></details>

## 服务发现

<p v-pre>在LLM能够写出唤作你工具的代码之前，它需要知道哪些工具存在以及如何叫它们。 这就是发现过程——LLM使用元工具来学习你的工具目录，然后写出与它发现的东西相对的代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before the LLM can write code that calls your tools, it needs to know what tools exist and how to call them. This is the discovery process — the LLM uses meta-tools to learn about your tool catalog, then writes code against what it finds.</p></details>

<p v-pre>根本的权衡是象征与圆通。 每个发现步骤都是LLM 圆形的：模型叫工具，等待反应，原因，然后决定下一步要做什么。 更多的步骤意味着更少浪费上下文(每个步骤都是目标)，但更耐久和API的调用。 少步意味着LLM会事先得到信息，但会支付它可能不需要的细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The fundamental tradeoff is tokens vs. round-trips. Each discovery step is an LLM round-trip: the model calls a tool, waits for the response, reasons about it, then decides what to do next. More steps mean less wasted context (each step is targeted) but more latency and API calls. Fewer steps mean the LLM gets information upfront but pays for detail it might not need.</p></details>

<p v-pre>默认情况下，CodeMode给出LLM三个工具—— <code>search</code> , <code>get_schema</code> , <code>execute</code> ——创建三阶段发现流：.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, CodeMode gives the LLM three tools — <code>search</code>, <code>get_schema</code>, and <code>execute</code> — creating a three-stage discovery flow:</p></details>

#### 查找工具

<p v-pre>首先，LLM使用 <code>search</code> 元工具通过关键词来寻找工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>First, the LLM uses the <code>search</code> meta-tool to find tools by keyword.</p></details>

<p v-pre>例如，它可能这样做 <code>search(query="math numbers")</code> ，并收到以下答复：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, it might do <code>search(query="math numbers")</code> and receive the following response:</p></details>

`text`

<pre v-pre><code>- add: Add two numbers.&#10;- multiply: Multiply two numbers.</code></pre>

<p v-pre>这使LLM知道有哪些工具可用，它们做什么，从而大大减少它需要考虑的表面积。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This lets the LLM know which tools are available and what they do, significantly reducing the surface area it needs to consider.</p></details>

#### 获取工具的参数细节

<p v-pre>接下来，LLM调用 <code>get_schema</code> ，以获得它在前一步中发现的工具的参数细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Next, the LLM calls <code>get_schema</code> to get parameter details for the tools it found in the previous step.</p></details>

<p v-pre>例如，它可能这样做 <code>get_schema(tools=["add", "multiply"])</code> ，并收到以下答复：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, it might do <code>get_schema(tools=["add", "multiply"])</code> and receive the following response:</p></details>

`text`

<pre v-pre><code>### add&#10;&#10;Add two numbers.&#10;&#10;**Parameters**&#10;- `x` (integer, required)&#10;- `y` (integer, required)&#10;&#10;**Returns**&#10;- `result` (integer, required)&#10;&#10;### multiply&#10;&#10;Multiply two numbers.&#10;&#10;**Parameters**&#10;- `x` (integer, required)&#10;- `y` (integer, required)&#10;&#10;**Returns**&#10;- `result` (integer, required)</code></pre>

<p v-pre>现在LLM知道它找到的工具的参数，并且可以写出工具调用的链条代码。 如果需要更多细节，它可以用 <code>detail="full"</code> 调用 <code>get_schema</code> 来获得完整的JSON schema.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Now the LLM knows the parameters for the tools it found, and can write code that chains the tool calls. If it needed more detail, it could have called <code>get_schema</code> with <code>detail="full"</code> to get the complete JSON schema.</p></details>

#### 写入并执行工具调用的链条代码

<p v-pre>最后，LLM写和执行了将工具调用在一个 Python 沙盒中的链条代码。 沙盒内部 <code>call_tool(name, params)</code> 是唯一可用的功能。 LLM使用这个来将工具编译成工作流程并返回最终结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Finally, the LLM writes and executes code that chains the tool calls in a Python sandbox. Inside the sandbox, <code>call_tool(name, params)</code> is the only function available. The LLM uses this to compose tools into a workflow and return a final result.</p></details>

<p v-pre>例如，它可能写下以下代码，并用它调用 <code>execute</code> 工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, it might write the following code and call the <code>execute</code> tool with it:</p></details>

`python`

<pre v-pre><code>a = await call_tool("add", {"x": 3, "y": 4})&#10;b = await call_tool("multiply", {"x": a["result"], "y": 2})&#10;return b["result"]</code></pre>

<p v-pre><code>call_tool</code> 当工具有输出计划时返回工具的结构化内容，否则返回其文本。 一个返回赤值的工具，如 <code>int</code> 的输出被包为 <code>&#123;"result": ...&#125;</code> ，这就是为什么代码读作 <code>a["result"]</code> ;来自 <code>get_schema</code> 的返回部分显示了这个形状。 块的值 <code>return</code> 被还给LLM.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>call_tool</code> returns the tool's structured content when the tool has an output schema, and its text otherwise. A tool that returns a bare value such as an <code>int</code> has its output wrapped as <code>&#123;"result": ...&#125;</code>, which is why the code reads <code>a["result"]</code>; the Returns section from <code>get_schema</code> shows that shape. The value of the block's <code>return</code> is returned to the LLM.</p></details>

<p v-pre>这种三阶段流对大多数服务器都非常有效——每一步骤只拉入下一个阶段所需的信息，保持上下文使用量的最小度。 但CodeMode的发现表面完全可以配置。 以下各节解释每个内置的发现工具以及如何将它们组合成不同的模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This three-stage flow works well for most servers — each step pulls in only the information needed for the next one, keeping context usage minimal. But CodeMode's discovery surface is fully configurable. The sections below explain each built-in discovery tool and how to combine them into different patterns.</p></details>

## 发现工具

<p v-pre>具有4个内置发现工具的CodeMode舰： <code>Search</code> , <code>GetSchemas</code> , <code>GetTags</code> ，以及 <code>ListTools</code> . 默认情况下，只启用 <code>Search</code> 和 <code>GetSchemas</code> . 每个工具都支持一个 <code>default_detail</code> 参数，设定默认的动词级别，LLM可以在任何单个调用上覆盖细节级别。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CodeMode ships with four built-in discovery tools: <code>Search</code>, <code>GetSchemas</code>, <code>GetTags</code>, and <code>ListTools</code>. By default, only <code>Search</code> and <code>GetSchemas</code> are enabled. Each tool supports a <code>default_detail</code> parameter that sets the default verbosity level, and the LLM can override the detail level on any individual call.</p></details>

### 详细级别

<p v-pre><code>Search</code> 和 <code>GetSchemas</code> 共享相同的三个细节级别，所以无论LLM调用哪一个工具，相同的 <code>detail</code> 值都产生相同的输出格式：.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Search</code> and <code>GetSchemas</code> share the same three detail levels, so the same <code>detail</code> value produces the same output format regardless of which tool the LLM calls:</p></details>

<table v-pre><tbody><tr><th>职等</th><th>产出</th><th>托肯成本</th></tr><tr><td><code>"brief"</code></td><td>工具名称和单行描述</td><td>最便宜的，对扫描很有帮助</td></tr><tr><td><code>"detailed"</code></td><td>压缩下标出参数名称、类型、字面值、默认值、所需标记，以及任何对象值参数或返回中的字段名称</td><td>中度——经常足以写入代码</td></tr><tr><td><code>"full"</code></td><td>JSON 完整计划</td><td>最贵的——一切</td></tr></tbody></table>

<p v-pre><code>Search</code> 默认为 <code>"brief"</code> , <code>GetSchemas</code> 默认为 <code>"detailed"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Search</code> defaults to <code>"brief"</code> and <code>GetSchemas</code> defaults to <code>"detailed"</code>.</p></details>

### 搜索

<p v-pre><code>Search</code> 利用BM25排名通过自然语查询找到工具。 在其默认 <code>"brief"</code> 细节中，结果包括了简单的工具名称和描述——足以决定哪些工具值得进一步检查。 LLM可以请求 <code>"detailed"</code> 获得参数的chemas inline，或 <code>"full"</code> 为完整的JSON.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Search</code> finds tools by natural-language query using BM25 ranking. At its default <code>"brief"</code> detail, results include just tool names and descriptions — enough to decide which tools are worth inspecting further. The LLM can request <code>"detailed"</code> to get parameter schemas inline, or <code>"full"</code> for the complete JSON.</p></details>

<p v-pre>搜索结果包括一个类似 <code>"2 of 10 tools:"</code> 的注释，当结果集比完整的目录小，所以LLM知道有更多的工具可以用不同的查询来发现。 成绩在 <code>"full"</code> 细节上是普通JSON，并省略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search results include an annotation like <code>"2 of 10 tools:"</code> when the result set is smaller than the full catalog, so the LLM knows there are more tools to discover with different queries. Results at <code>"full"</code> detail are plain JSON and omit it.</p></details>

<p v-pre>默认情况下， <code>Search</code> 返回所有匹配工具 ( <code>default_limit=None</code> ). 您可以用 <code>default_limit</code> 来封顶结果计数，以保持大型目录的焦点。 LLM可以超越每个调用的这个限制，包括请求更多的结果或通过 <code>limit=None</code> 以返回所有匹配：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, <code>Search</code> returns all matching tools (<code>default_limit=None</code>). You can cap the result count with <code>default_limit</code> to keep large catalogs focused. The LLM can override this limit per call, including requesting more results or passing <code>limit=None</code> to return all matches:</p></details>

`python`

<pre v-pre><code>Search(default_limit=5)  # return at most 5 results per search</code></pre>

<p v-pre>如果工具使用标记，搜索也接受一个 <code>tags</code> 参数，因此LLM可以在搜索前将结果缩小到特定类别。 标签 <code>"untagged"</code> 与没有标签的工具匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your tools use tags, Search also accepts a <code>tags</code> parameter so the LLM can narrow results to specific categories before searching. The tag <code>"untagged"</code> matches tools with no tags.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

<p v-pre>为了取代BM25排名，通过 <code>search_fn</code> ，一个Aync调用器，它取用候选工具和查询字符串，并按排名顺序返回匹配工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To replace BM25 ranking, pass <code>search_fn</code>, an async callable that takes the candidate tools and the query string and returns the matching tools in ranked order.</p></details>

### GetSchemas

<p v-pre><code>GetSchemas</code> 返回特定工具的参数细节名称。 在其默认 <code>"detailed"</code> 级别上，它使压缩标记降级，包含参数名称，类型，字面值，默认值，以及需要的标记。 对于对象参数和返回值，还会沿 <code>$ref</code> 查找 <code>$defs</code> 中的定义，向下展开一级字段名。例如返回 <code>list[Card]</code> 时，除了 <code>items</code> 的 <code>object[]</code> 类型，还会列出 <code>id</code>、<code>url</code>、<code>title</code> 等字段。 在 <code>"full"</code> ，它返回完整的JSON schema——当工具已经深深地嵌入了紧凑格式所不能捕捉的参数时有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>GetSchemas</code> returns parameter details for specific tools by name. At its default <code>"detailed"</code> level, it renders compact markdown with parameter names, types, literal values, defaults, and required markers. Object-valued parameters and return values also list their own field names one level down, following <code>$ref</code>s into <code>$defs</code>, so a tool returning <code>list[Card]</code> renders as <code>- </code>items<code> (object[]): </code>id<code>, </code>url<code>, </code>title<code>, …</code> rather than an opaque <code>object[]</code>. At <code>"full"</code>, it returns the complete JSON schema — useful when tools have deeply nested parameters that the compact format doesn't capture.</p></details>

<p v-pre>例如，一个被宣布为 <code>sort: Literal["top", "recent"] = "recent"</code> 的参数出现如下：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, a parameter declared as <code>sort: Literal["top", "recent"] = "recent"</code> appears as:</p></details>

`text`

<pre v-pre><code>- `sort` (string, one of "top"/"recent", default "recent")</code></pre>

<p v-pre>单值字面也显示其允许值。 字值列表包含最多8个值;参数描述和完整的约束仍然可用 <code>"full"</code> 细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Single-value literals also show their allowed value. Literal value lists are included up to eight values; parameter descriptions and complete constraints remain available at <code>"full"</code> detail.</p></details>

### GetTags

<p v-pre><code>GetTags</code> 让LLM浏览工具按类别使用标签元数据。 它只支持 <code>"brief"</code> 和 <code>"full"</code> 细节。 LLM 简单详细地看到标签名称带有计数;在详细细节上，它看到每个标签下列出的工具。 无标签的工具归在 <code>untagged</code> 下：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>GetTags</code> lets the LLM browse tools by category using tag metadata. It supports only <code>"brief"</code> and <code>"full"</code> detail. At brief detail, the LLM sees tag names with counts; at full detail, it sees tools listed under each tag. Tools without tags are grouped under <code>untagged</code>:</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

`text`

<pre v-pre><code>- math (3 tools)&#10;- text (2 tools)&#10;- untagged (1 tool)</code></pre>

<p v-pre><code>GetTags</code> 没有包括在默认中——当按类别浏览会帮助LLM orient本身在一个大目录中时加入。 LLM可以先浏览标记，然后将特定的标记传入Search以缩小结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>GetTags</code> isn't included in the defaults — add it when browsing by category would help the LLM orient itself in a large catalog. The LLM can browse tags first, then pass specific tags into Search to narrow results.</p></details>

### ListTools

<p v-pre><code>ListTools</code> 将整个目录逐一丢弃，不管LLM要求的什么细节级别。 它支持与 <code>Search</code> 和 <code>GetSchemas</code> 相同的三个细节级别，默认为 <code>"brief"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ListTools</code> dumps the entire catalog at whatever detail level the LLM requests. It supports the same three detail levels as <code>Search</code> and <code>GetSchemas</code>, defaulting to <code>"brief"</code>.</p></details>

<p v-pre><code>ListTools</code> 默认中不包括——对于大型目录，基于搜索的发现更具有象征性效率。 但是对于较小的目录(在~20工具下)，让LLM看到前方的一切可以比多次搜索的圆路更快：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ListTools</code> isn't included in the defaults — for large catalogs, search-based discovery is more token-efficient. But for smaller catalogs (under ~20 tools), letting the LLM see everything upfront can be faster than multiple search round-trips:</p></details>

`python`

<pre v-pre><code>from fastmcp.experimental.transforms.code_mode import CodeMode, ListTools, GetSchemas&#10;&#10;code_mode = CodeMode(&#10;    discovery_tools=[ListTools(), GetSchemas()],&#10;)</code></pre>

## 发现模式

<p v-pre>正确的发现配置取决于您的服务器——你有多少工具，以及它们的参数有多复杂。 将一切倒塌为更少的台阶，可能诱人将往返速度降到最小，但是对于从CodeMode受益最大的复杂服务器来说，我们的经验是，分阶段的发现会导致更好的结果。 将LLM用详细的计划来充充其量，用于不使用的工具，其伤害可能大于额外的往返费用。 下面的每个图案都是完整的，可复制的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The right discovery configuration depends on your server — how many tools you have and how complex their parameters are. It may be tempting to minimize round-trips by collapsing everything into fewer steps, but for the complex servers that benefit most from CodeMode, our experience is that staged discovery leads to better results. Flooding the LLM with detailed schemas for tools it doesn't end up using can hurt more than the extra round-trip costs. Each pattern below is a complete, copyable configuration.</p></details>

### 三进制

<p v-pre>默认的。 进行LLM搜索检查其想要的计划然后写代码 最适合用于您想要最小化上下文使用的大工具或复杂工具集—— LLM 仅支付它实际需要的计费。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default. The LLM searches for candidates, inspects schemas for the ones it wants, then writes code. Best for large or complex tool sets where you want to minimize context usage — the LLM only pays for schemas it actually needs.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.experimental.transforms.code_mode import CodeMode&#10;&#10;mcp = FastMCP("Server", transforms=[CodeMode()])</code></pre>

<p v-pre>如果工具使用标记，请添加 <code>GetTags</code> ，所以LLM可以在搜索前按类别浏览——给出四个阶段的渐进披露：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your tools use tags, add <code>GetTags</code> so the LLM can browse by category before searching — giving it four stages of progressive disclosure:</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.experimental.transforms.code_mode import CodeMode&#10;from fastmcp.experimental.transforms.code_mode import GetTags, Search, GetSchemas&#10;&#10;code_mode = CodeMode(&#10;    discovery_tools=[GetTags(), Search(), GetSchemas()],&#10;)&#10;&#10;mcp = FastMCP("Server", transforms=[code_mode])</code></pre>

### 双层

<p v-pre>搜索返回参数的图案内置，因此LLM可以从搜索直接到执行。 比较适合小目录，每一次搜索结果额外标语是合理价格，每次减少一次往返。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search returns parameter schemas inline, so the LLM can go straight from search to execute. Best for smaller catalogs where the extra tokens per search result are a reasonable price for one fewer round-trip.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.experimental.transforms.code_mode import CodeMode&#10;from fastmcp.experimental.transforms.code_mode import Search, GetSchemas&#10;&#10;code_mode = CodeMode(&#10;    discovery_tools=[Search(default_detail="detailed"), GetSchemas()],&#10;)&#10;&#10;mcp = FastMCP("Server", transforms=[code_mode])</code></pre>

<p v-pre><code>GetSchemas</code> 仍然作为倒置的可使用——LLM如果遇到一个带有复杂嵌入参数的工具，而压缩标记不够的话，可以用 <code>detail="full"</code> 来称呼它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>GetSchemas</code> is still available as a fallback — the LLM can call it with <code>detail="full"</code> if it encounters a tool with complex nested parameters where the compact markdown isn't enough.</p></details>

### 单层

<p v-pre>跳过发现全部，并将工具指令烤入执行工具的描述中。 最好的是LLM已经知道什么是可用的工具的非常简单的服务器——也许只有几个，或者在系统即时描述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Skip discovery entirely and bake tool instructions into the execute tool's description. Best for very simple servers where the LLM already knows what tools are available — maybe there are only a few, or they're described in the system prompt.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.experimental.transforms.code_mode import CodeMode&#10;&#10;code_mode = CodeMode(&#10;    discovery_tools=[],&#10;    execute_description=(&#10;        "Available tools:\n"&#10;        "- add(x: int, y: int) -&gt; int: Add two numbers\n"&#10;        "- multiply(x: int, y: int) -&gt; int: Multiply two numbers\n\n"&#10;        "Write Python using `await call_tool(name, params)` and `return` the result."&#10;    ),&#10;)&#10;&#10;mcp = FastMCP("Server", transforms=[code_mode])</code></pre>

## 自定义发现工具

<p v-pre>发现工具是可调和的——你可以将内置与你自己的混合。 每个发现工具都是一个可调用，接收目录访问并返回一个 <code>Tool</code> . 目录访问器是一个函数(不是目录本身)，因为目录是请求-范围——不同的用户可能会看到基于auth的不同工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovery tools are composable — you can mix the built-ins with your own. Each discovery tool is a callable that receives catalog access and returns a <code>Tool</code>. The catalog accessor is a function (not the catalog itself) because the catalog is request-scoped — different users may see different tools based on auth.</p></details>

<p v-pre>举一个小例子：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here's a minimal example:</p></details>

`python`

<pre v-pre><code>from fastmcp.experimental.transforms.code_mode import CodeMode&#10;from fastmcp.experimental.transforms.code_mode import GetToolCatalog, GetSchemas&#10;from fastmcp.server.context import Context&#10;from fastmcp.tools import Tool&#10;&#10;def list_all_tools(get_catalog: GetToolCatalog) -&gt; Tool:&#10;    async def list_tools(ctx: Context) -&gt; str:&#10;        """List all available tool names."""&#10;        tools = await get_catalog(ctx)&#10;        return ", ".join(t.name for t in tools)&#10;&#10;    return Tool.from_function(fn=list_tools, name="list_tools")&#10;&#10;code_mode = CodeMode(discovery_tools=[list_all_tools, GetSchemas()])</code></pre>

<p v-pre>LLM将每个发现工具的内在功能的docstring视为它的描述——这就是它如何学习每个工具的功用和何时使用。 写 Docstrings，解释工具返回什么，以及LLM应该何时称呼它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM sees the docstring of each discovery tool's inner function as its description — that's how it learns what each tool does and when to use it. Write docstrings that explain what the tool returns and when the LLM should call it.</p></details>

<p v-pre>发现工具和执行工具也可以有自定义名称：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovery tools and the execute tool can also have custom names:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.experimental.transforms.code_mode import CodeMode, GetSchemas, Search&#10;&#10;code_mode = CodeMode(&#10;    discovery_tools=[&#10;        Search(name="find_tools"),&#10;        GetSchemas(name="describe"),&#10;    ],&#10;    execute_tool_name="run_workflow",&#10;)&#10;&#10;mcp = FastMCP("Server", transforms=[code_mode])</code></pre>

<p v-pre>当您自己的工具之一与 CodeMode 工具共享名称时，自定义名称很重要。 一个名为 <code>search</code> , <code>get_schema</code> ，或 <code>execute</code> 的后端工具仍然出现在发现中，但CodeMode的工具拥有这个名称，因此 <code>call_tool("search", ...)</code> 内部 <code>execute</code> 提出了一个给冲突命名的错误。 重命名您的工具，或者给 CodeMode 的工具上一个名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Custom names matter when one of your own tools shares a name with a CodeMode tool. A backend tool named <code>search</code>, <code>get_schema</code>, or <code>execute</code> still appears in discovery, but CodeMode's tool owns that name, so <code>call_tool("search", ...)</code> inside <code>execute</code> raises an error that names the clash. Rename your tool, or give CodeMode's tool another name as shown above.</p></details>

## 沙盒配置

<p v-pre>沙盒控制了 Python 提交 <code>execute</code> 的代码所使用的环境。 调用 <code>call_tool()</code> 在当前请求语境下通过 FastMCP 发送注册工具，其授权检查与普通工具调用相同。 这些工具功能在服务器环境中运行，并保留其配置的文件、网络和其他资源访问权限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The sandbox controls the Python environment used by the code submitted to <code>execute</code>. Calls to <code>call_tool()</code> dispatch registered tools through FastMCP in the current request context, with the same authorization checks as a normal tool call. Those tool functions run in the server environment and retain their configured access to files, networks, and other resources.</p></details>

### 资源限制

<p v-pre>默认 <code>MontySandboxProvider</code> 执行限制——超时，内存封盖，复发深度，等等。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default <code>MontySandboxProvider</code> enforces execution limits — timeouts, memory caps, recursion depth, and more.</p></details>

<p v-pre>构造时没有参数，它采用了保守的基准，所以出框配置不会无限制： <code>max_feed_duration_secs=30</code> 和 <code>max_memory=100_000_000</code> (100 MB). 传递一个明文 <code>limits</code> 命令以覆盖它，或者 <code>limits=None</code> 以禁用可配置的时间，内存，和GC限制。 蒙蒂的标准复发限制仍然适用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Constructed with no arguments, it applies a conservative baseline so the out-of-box configuration is not unbounded: <code>max_feed_duration_secs=30</code> and <code>max_memory=100_000_000</code> (100 MB). Pass an explicit <code>limits</code> dict to override it, or <code>limits=None</code> to disable the configurable time, memory, and GC limits. Monty's standard recursion limit still applies:</p></details>

`python`

<pre v-pre><code>from fastmcp.experimental.transforms.code_mode import MontySandboxProvider&#10;&#10;MontySandboxProvider()                  # baseline: 30s, 100 MB&#10;MontySandboxProvider(limits={...})      # your own limits&#10;MontySandboxProvider(limits=None)       # no time, memory, or GC limits</code></pre>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.experimental.transforms.code_mode import CodeMode&#10;from fastmcp.experimental.transforms.code_mode import MontySandboxProvider&#10;&#10;sandbox = MontySandboxProvider(&#10;    limits={"max_feed_duration_secs": 10, "max_memory": 50_000_000},&#10;)&#10;&#10;mcp = FastMCP("Server", transforms=[CodeMode(sandbox_provider=sandbox)])</code></pre>

<p v-pre>时间、内存和GC限制是可选的;省略一个键以禁用该限制。 折返深度默认为 Monty 标准上限为 1000:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Time, memory, and GC limits are optional; omit a key to disable that limit. Recursion depth defaults to Monty's standard maximum of 1,000:</p></details>

<table v-pre><tbody><tr><th>密钥</th><th>类型</th><th>描述</th></tr><tr><td><code>max_feed_duration_secs</code></td><td><code>float</code></td><td>整个代码块的最大沙盒执行时间</td></tr><tr><td><code>max_turn_duration_secs</code></td><td><code>float</code></td><td>最大执行时间间隔为主机往返</td></tr><tr><td><code>max_memory</code></td><td><code>int</code></td><td>内存上限，以字节计</td></tr><tr><td><code>max_recursion_depth</code></td><td><code>int</code></td><td>最大复发深度</td></tr><tr><td><code>gc_interval</code></td><td><code>int</code></td><td>垃圾收集频率</td></tr></tbody></table>

<p v-pre>期限限制不包括等待主机工具的时间。 饲料限制覆盖整个代码块;每次主机往返后转弯限制重排。 要绑定一个 <code>execute</code> 调用所需的全部时间，包括工具调用，使用一个墙钟限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Duration limits exclude time spent waiting for host tools. The feed limit covers the entire code block; the turn limit resets after each host round trip. To bound the total time an <code>execute</code> call takes, including tool calls, use a wall-clock limit.</p></details>

<p v-pre>不支持的键提高 <code>ValueError</code> 而不是被默默忽略。 在现有配置中将 <code>max_duration_secs</code> 替换为 <code>max_feed_duration_secs</code> . Monty不再支持 <code>max_allocations</code> ;使用 <code>max_memory</code> 来封顶内存使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unsupported keys raise <code>ValueError</code> rather than being silently ignored. Replace <code>max_duration_secs</code> with <code>max_feed_duration_secs</code> in existing configurations. Monty no longer supports <code>max_allocations</code>; use <code>max_memory</code> to cap memory usage.</p></details>

### 工具调用限制

<p v-pre>一个单 <code>execute</code> 块可以发布许多 <code>call_tool()</code> 引用——LLM生成代码的循环可以从一个请求中向大量后端操作扇出。 <code>CodeMode</code> 盖此值为 <code>max_tool_calls</code> (默认 <code>50</code> );超过时加高 <code>ToolError</code> . 传 <code>None</code> 无盖：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A single <code>execute</code> block can issue many <code>call_tool()</code> invocations — a loop in LLM-generated code can fan out into a large number of backend operations from one request. <code>CodeMode</code> caps this at <code>max_tool_calls</code> (default <code>50</code>); exceeding it raises a <code>ToolError</code>. Pass <code>None</code> for no cap:</p></details>

`python`

<pre v-pre><code>from fastmcp.experimental.transforms.code_mode import CodeMode&#10;&#10;CodeMode()                      # default: 50 call_tool() calls per execute()&#10;CodeMode(max_tool_calls=200)    # raise the cap&#10;CodeMode(max_tool_calls=None)   # no cap</code></pre>

### 墙时钟限制

<p v-pre>沙盒持续时间限制在代码等待 <code>call_tool()</code> 时停止计数，因此慢速或悬浮的后端工具可以无限期地保持一个 <code>execute</code> 调用。 设定 <code>wall_clock_timeout_secs</code> 以限制每次 <code>execute</code> 调用、沙盒和工具调用的总通过时间。 当达到极限时，沙盒和任何飞行工具的调用都会被取消， <code>execute</code> 提高一个 <code>ToolError</code> . 它适用于任何沙盒提供商，默认为 <code>None</code> (无限制):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sandbox duration limits stop counting while the code waits on <code>call_tool()</code>, so a slow or hanging backend tool can keep an <code>execute</code> call open indefinitely. Set <code>wall_clock_timeout_secs</code> to cap the total elapsed time of each <code>execute</code> call, sandbox and tool calls together. When the limit is reached, the sandbox and any in-flight tool calls are cancelled and <code>execute</code> raises a <code>ToolError</code>. It applies to any sandbox provider and defaults to <code>None</code> (no limit):</p></details>

`python`

<pre v-pre><code>from fastmcp.experimental.transforms.code_mode import CodeMode&#10;&#10;CodeMode(wall_clock_timeout_secs=60)</code></pre>

### 自定义沙盒提供者

<p v-pre>您可以用任何执行 <code>SandboxProvider</code> 协议的对象替换默认的沙盒。 它收到的 <code>code</code> 是不可信的，LLM生成 Python :运行在一个孤立的沙盒中，从不与平原 <code>exec()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can replace the default sandbox with any object implementing the <code>SandboxProvider</code> protocol. The <code>code</code> it receives is untrusted, LLM-generated Python: run it in an isolated sandbox, never with plain <code>exec()</code>.</p></details>

`python`

<pre v-pre><code>from collections.abc import Callable&#10;from typing import Any&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.experimental.transforms.code_mode import CodeMode&#10;&#10;class RemoteSandboxProvider:&#10;    async def run(&#10;        self,&#10;        code: str,&#10;        *,&#10;        inputs: dict[str, Any] | None = None,&#10;        external_functions: dict[str, Callable[..., Any]] | None = None,&#10;    ) -&gt; Any:&#10;        # Send code to your remote sandbox runtime&#10;        ...&#10;&#10;mcp = FastMCP(&#10;    "Server",&#10;    transforms=[CodeMode(sandbox_provider=RemoteSandboxProvider())],&#10;)</code></pre>

<p v-pre><code>external_functions</code> dict中包含注入沙盒范围中的Aync callables—— <code>execute</code> 使用此提供 <code>call_tool</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>external_functions</code> dict contains async callables injected into the sandbox scope — <code>execute</code> uses this to provide <code>call_tool</code>.</p></details>

## 客户端编码模式

<p v-pre>你无法控制你经纪人所接触的每一个服务器，并且大多数服务器都不运行代码模式。 <code>CodeModeClient</code> 代之以在客户端应用CodeMode. 它包了一个 <code>Client</code> ，并呈现同样的发现和 <code>execute</code> 工具，因此你的代理员会获得点播发现，并连锁调用对任何 MCP 服务器，服务器上没有变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You don't control every server your agent talks to, and most servers don't run CodeMode. <code>CodeModeClient</code> applies CodeMode on the client side instead. It wraps a <code>Client</code> and presents the same discovery and <code>execute</code> tools, so your agent gets on-demand discovery and chained calls against any MCP server, with no change on the server.</p></details>

<p v-pre>沙盒在你们身上运行 里面的每个 <code>call_tool()</code> 都变成了包客户端上的普通 <code>tools/call</code> ，因此服务器从未看到生成的代码：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The sandbox runs in your process. Each <code>call_tool()</code> inside it becomes an ordinary <code>tools/call</code> on the wrapped client, so the server never sees the generated code:</p></details>

`python`

<pre v-pre><code>import asyncio&#10;&#10;from fastmcp import Client&#10;from fastmcp.experimental.client.code_mode import CodeModeClient&#10;&#10;code_mode = CodeModeClient(Client("https://example.com/mcp"))&#10;&#10;code = """&#10;forecast = await call_tool("get_forecast", {"city": "Chicago"})&#10;return forecast["summary"]&#10;"""&#10;&#10;&#10;async def main() -&gt; None:&#10;    async with code_mode:&#10;        tools = await code_mode.list_tools()  # search, get_schema, execute&#10;        result = await code_mode.call_tool("execute", {"code": code})&#10;        print(result.data)&#10;&#10;&#10;asyncio.run(main())</code></pre>

<p v-pre>将 <code>list_tools()</code> 交给你的模型，以代替客户端自己的工具列表，并将模型的工具调用发送到 <code>call_tool()</code> . 发现工具在运行时会读取包客户端的工具列表，因此服务器在连接后添加的工具会在搜索结果中出现。 输入 <code>CodeModeClient</code> 作为上下文管理器连接包的客户端;您也可以自己管理该连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Give <code>list_tools()</code> to your model in place of the client's own tool list, and send the model's tool calls to <code>call_tool()</code>. Discovery tools read the wrapped client's tool list when they run, so tools the server adds after you connect show up in search results. Entering <code>CodeModeClient</code> as a context manager connects the wrapped client; you can also manage that connection yourself.</p></details>

### 跨越多个服务器

<p v-pre>包 a <code>ClientGroup</code> ，让一个 <code>execute</code> 块链工具从几个服务器中被放出来。 代码使用组名空间工具名称，每个调用都会被路由到该工具的广告服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap a <code>ClientGroup</code> to let one <code>execute</code> block chain tools from several servers. Code uses the group's namespaced tool names, and each call is routed to the server that advertised the tool:</p></details>

[客户端组](/mcp/fastmcp/clients/client-groups)

`python`

<pre v-pre><code>from fastmcp import Client, ClientGroup&#10;from fastmcp.experimental.client.code_mode import CodeModeClient&#10;&#10;group = ClientGroup(&#10;    {&#10;        "weather": Client("https://weather.example.com/mcp"),&#10;        "chat": Client("https://chat.example.com/mcp"),&#10;    }&#10;)&#10;code_mode = CodeModeClient(group)&#10;&#10;code = """&#10;forecast = await call_tool("weather_get_forecast", {"city": "Chicago"})&#10;return await call_tool("chat_post_message", {"text": forecast["summary"]})&#10;"""</code></pre>

### 配置

<p v-pre><code>CodeModeClient</code> 接受与 <code>CodeMode</code> 变换相同的选项： <code>discovery_tools</code> , <code>sandbox_provider</code> , <code>execute_tool_name</code> , <code>execute_description</code> , <code>max_tool_calls</code> . 上面的发现模式、自定义的发现工具和沙盒配置没有改变：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>CodeModeClient</code> accepts the same options as the <code>CodeMode</code> transform: <code>discovery_tools</code>, <code>sandbox_provider</code>, <code>execute_tool_name</code>, <code>execute_description</code>, and <code>max_tool_calls</code>. The discovery patterns, custom discovery tools, and sandbox configuration above apply unchanged:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.experimental.client.code_mode import CodeModeClient&#10;from fastmcp.experimental.transforms.code_mode import GetSchemas, Search&#10;&#10;code_mode = CodeModeClient(&#10;    Client("https://example.com/mcp"),&#10;    discovery_tools=[Search(default_detail="detailed"), GetSchemas()],&#10;    max_tool_calls=20,&#10;)</code></pre>

<p v-pre>A失败 <code>call_tool()</code> 在沙盒内升起，因此生成的代码可以捕捉到。 未发现失败使 <code>call_tool("execute", ...)</code> 提高一个 <code>ToolError</code> ;通过 <code>raise_on_error=False</code> 来取回错误结果，或者用 <code>call_tool_mcp()</code> 来取原 MCP 结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A failed <code>call_tool()</code> raises inside the sandbox, so the generated code can catch it. An uncaught failure makes <code>call_tool("execute", ...)</code> raise a <code>ToolError</code>; pass <code>raise_on_error=False</code> to get the error result back instead, or use <code>call_tool_mcp()</code> for the raw MCP result.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
