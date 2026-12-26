---
title: "工具搜索"
editLink: false
prev: false
next: false
outline: 2
---

# 工具搜索

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/transforms/tool-search.mdx) · [中文站对照](https://fastmcp.cn/servers/transforms/tool-search)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将大型工具目录替换为点播搜索</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Replace large tool catalogs with on-demand search</p></details>

**引入版本**　3.1.0

<p v-pre>当服务器提供上千或数千个工具时，将完整的目录发送到LLM废物符号上，并降解工具选择的精度。 搜索变换通过用搜索接口取代工具列表来解决这个问题——LLM根据需要发现工具而不是接收所有前置工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a server exposes hundreds or thousands of tools, sending the full catalog to an LLM wastes tokens and degrades tool selection accuracy. Search transforms solve this by replacing the tool listing with a search interface — the LLM discovers tools on demand instead of receiving everything upfront.</p></details>

## 工作原理

<p v-pre>当您添加搜索变换时， <code>list_tools()</code> 返回的只是两个合成工具，而不是完整的目录：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you add a search transform, <code>list_tools()</code> returns just two synthetic tools instead of the full catalog:</p></details>

<p v-pre>- <code>search_tools</code> 找到匹配查询的工具并返回其完整定义</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>search_tools</code> finds tools matching a query and returns their full definitions</p></details>

<p v-pre>- <code>call_tool</code> 执行一个已发现的工具的名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>call_tool</code> executes a discovered tool by name</p></details>

<p v-pre>原始工具仍可调用。 它们被隐藏在列表中，但依然完全发挥功能——搜索变换控制*发现*，而不是*访问*.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The original tools are still callable. They're hidden from the listing but remain fully functional — the search transform controls *discovery*, not *access*.</p></details>

<p v-pre><code>search_tools</code> 搜索工具名称，描述，参数名称，和参数描述。 搜索 <code>"email"</code> 可以匹配一个名为 <code>send_email</code> 的工具，一个在其描述中带有"电子邮件"的工具，或者一个带有 <code>email_address</code> 参数的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>search_tools</code> searches across tool names, descriptions, parameter names, and parameter descriptions. A search for <code>"email"</code> would match a tool named <code>send_email</code>, a tool with "email" in its description, or a tool with an <code>email_address</code> parameter.</p></details>

<p v-pre>默认情况下，搜索结果会以与 <code>list_tools</code> 相同的JSON格式返回，包括完整的输入计划，因此LLM可以立即构造有效的调用，而无需第二次往返。 参见结果格式来修改此格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, search results are returned in the same JSON format as <code>list_tools</code>, including the full input schema, so the LLM can construct valid calls immediately without a second round-trip. See Result Format to change this.</p></details>

## 搜索策略

<p v-pre>FastMCP 提供了两个搜索变换，加上一个实验性第三个。 它们共享相同的接口——两个合成工具，相同的配置选项，但如何匹配查询与工具却有所不同。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides two search transforms, plus an experimental third. They share the same interface — two synthetic tools, same configuration options — but differ in how they match queries to tools.</p></details>

### 搜索Regex 码

<p v-pre><code>RegexSearchTransform</code> 使用不敏感大小写搜索来匹配工具与regex模式。 它使用 Pydantic 的Rust regex引擎，不需要索引，使得它在LLM大致知道它要找什么时成为很好的默认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>RegexSearchTransform</code> matches tools against a regex pattern using case-insensitive search. It uses Pydantic's Rust regex engine and needs no index, making it a good default when the LLM knows roughly what it's looking for.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms.search import RegexSearchTransform&#10;&#10;mcp = FastMCP("My Server", transforms=[RegexSearchTransform()])&#10;&#10;@mcp.tool&#10;def search_database(query: str, limit: int = 10) -&gt; list[dict]:&#10;    """Search the database for records matching the query."""&#10;    ...&#10;&#10;@mcp.tool&#10;def delete_record(record_id: str) -&gt; bool:&#10;    """Delete a record from the database by its ID."""&#10;    ...&#10;&#10;@mcp.tool&#10;def send_email(to: str, subject: str, body: str) -&gt; bool:&#10;    """Send an email to the given recipient."""&#10;    ...</code></pre>

<p v-pre>LLM的 <code>search_tools</code> 调用需要一个 <code>pattern</code> 参数——一个regex字符串：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM's <code>search_tools</code> call takes a <code>pattern</code> parameter — a regex string:</p></details>

`python`

<pre v-pre><code># Exact substring match&#10;result = await client.call_tool("search_tools", {"pattern": "database"})&#10;# Returns: search_database, delete_record&#10;&#10;# Regex pattern&#10;result = await client.call_tool("search_tools", {"pattern": "send.*email|notify"})&#10;# Returns: send_email</code></pre>

<p v-pre>结果按目录顺序返回。 图案遵循Rust regex语法，支持组，交替，重复，字符类，主播，内置参数。 抬头，后面的看，和背书都是不支持的。 无效或不支持的图案，以及超过1000个字符的图案，返回一个空列表而不是引起错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Results are returned in catalog order. Patterns follow Rust regex syntax, with support for groups, alternation, repetition, character classes, anchors, and inline flags. Lookahead, lookbehind, and backreferences are unsupported. Invalid or unsupported patterns, and patterns longer than 1,000 characters, return an empty list rather than raising an error.</p></details>

[Rust regex syntax](https://docs.rs/regex/latest/regex/#syntax)

<p v-pre>搜索在大约一秒后停止，然后返回它发现的火柴直到那个点，所以一个昂贵的模式无法控制服务器。 普通的图案会更快完成甚至整个目录都有成千上万的工具 当搜索提前停止时，服务器会登录一个警告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A search stops after about a second and returns the matches it found up to that point, so a costly pattern can't hold the server. Ordinary patterns finish far sooner, even across catalogs with thousands of tools. When a search stops early, the server logs a warning.</p></details>

<p v-pre>如果您先前使用 Python - 特定的语法，则使用支持的语法重写这些模式。 例如，使用 <code>send.*email</code> 代替 <code>send(?=.*email)</code> 和 <code>\z</code> 代替 <code>\Z</code> 作为文本的结尾主播。 Python <code>(?a)</code> ASCII-mode旗不支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you previously used Python-specific syntax, rewrite those patterns using the supported syntax. For example, use <code>send.*email</code> instead of <code>send(?=.*email)</code> and <code>\z</code> instead of <code>\Z</code> for the end-of-text anchor. Python's <code>(?a)</code> ASCII-mode flag is unsupported.</p></details>

### BM25 搜索

<p v-pre><code>BM25SearchTransform</code> 使用BM25 Okapi算法按相关性对工具进行排序。 比较适合自然语言查询，因为它根据术语频率和文档稀有性对每个工具进行评分，返回结果按照相关性排行，而不是通过匹配/不匹配进行过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>BM25SearchTransform</code> ranks tools by relevance using the BM25 Okapi algorithm. It's better for natural language queries because it scores each tool based on term frequency and document rarity, returning results ranked by relevance rather than filtering by match/no-match.</p></details>

[BM25 Okapi](https://en.wikipedia.org/wiki/Okapi_BM25)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms.search import BM25SearchTransform&#10;&#10;mcp = FastMCP("My Server", transforms=[BM25SearchTransform()])&#10;&#10;# ... define tools ...</code></pre>

<p v-pre>LLM的 <code>search_tools</code> 调用一个 <code>query</code> 参数——自然语言：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM's <code>search_tools</code> call takes a <code>query</code> parameter — natural language:</p></details>

`python`

<pre v-pre><code>result = await client.call_tool("search_tools", {&#10;    "query": "tools for deleting things from the database"&#10;})&#10;# Returns: delete_record ranked first, search_database second</code></pre>

<p v-pre>BM25从所有工具的可搜索文本中构建一个内嵌索引。 索引在第一次搜索时会懒散地创建，每当工具目录发生变化时会自动重建——例如工具被添加，删除，或者被更新描述时。 staleness 检查是基于所有可搜索文本的散列，所以即使工具名称保持不变，描述变化也会被检测到。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>BM25 builds an in-memory index from the searchable text of all tools. The index is created lazily on the first search and automatically rebuilt whenever the tool catalog changes — for example, when tools are added, removed, or have their descriptions updated. The staleness check is based on a hash of all searchable text, so description changes are detected even when tool names stay the same.</p></details>

### Jev 搜索( 实验)

**警告**

<p v-pre><code>JevSearchTransform</code> 是实验性的。 它生活在 <code>fastmcp.experimental.transforms</code> ，其排名参数可能会随着我们了解哪些在真实目录上起作用而改变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>JevSearchTransform</code> is experimental. It lives in <code>fastmcp.experimental.transforms</code> and its ranking parameters may change as we learn what works on real catalogs.</p></details>

<p v-pre><code>JevSearchTransform</code> 与 TypeSafe 的 Jev 排列工具的排序，该模型会返回校准概率，而不是您定义的选项，而不是生成文本。 它读了查询和工具描述的意义，因此 <code>"archive last week's invoices"</code> 发现 <code>archive_invoices</code> 没有与它共享一个符号，一个没有工具服务的请求会空空而回，而不是返回最不错的匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>JevSearchTransform</code> ranks tools with TypeSafe's Jev, a model that returns calibrated probabilities over options you define instead of generated text. It reads the query and the tool descriptions for meaning, so <code>"archive last week's invoices"</code> finds <code>archive_invoices</code> without sharing a token with it, and a request that no tool serves comes back empty instead of returning the least-wrong match.</p></details>

[TypeSafe's Jev](https://docs.typesafe.ai)

**提示**

<p v-pre>Jev搜索需要 <code>jev</code> 额外和 <code>TYPESAFE_API_KEY</code> 中的TypeSafe API密钥。 与 <code>pip install "fastmcp[jev]"</code> 一起安装。 缺少的密钥是构建变换时的错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Jev search requires the <code>jev</code> extra and a TypeSafe API key in <code>TYPESAFE_API_KEY</code>. Install it with <code>pip install "fastmcp[jev]"</code>. A missing key is an error when the transform is constructed.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.experimental.transforms.jev_search import JevSearchTransform&#10;&#10;mcp = FastMCP("My Server", transforms=[JevSearchTransform()])&#10;&#10;# ... define tools ...</code></pre>

<p v-pre>LLM的 <code>search_tools</code> 调用自然语言 <code>query</code> ，与BM25相同：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM's <code>search_tools</code> call takes a natural-language <code>query</code>, the same as BM25:</p></details>

`python`

<pre v-pre><code>result = await client.call_tool("search_tools", {&#10;    "query": "show me the flow runs that failed in the last hour"&#10;})&#10;# Returns the best-fitting tool definitions first, or nothing when none fits</code></pre>

<p v-pre>搜索是Jev的几个请求。 在从 Prefect OpenAPI 光谱生成的187个工具目录上，每5个查询在0.6至1.1秒内完成，最后结束：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A search is a few Jev requests. On a 187-tool catalog generated from the Prefect OpenAPI spec, each of five queries completed in 0.6 to 1.1 seconds end to end:</p></details>

<p v-pre>1. 广传。 每一个目录中一个请求。 查询是状态，每个工具名称都是选项，其单行摘要是选项的描述。 每块的顶部 <code>shortlist</code> 向前。 如果超过 <code>3 * shortlist</code> 候选人存活下来，他们会被再次按块排列，直到接近读数符合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Wide pass. One request per chunk of the catalog. The query is the state, each tool name is an option, and its one-line summary is the option's description. Each chunk's top <code>shortlist</code> goes forward. If more than <code>3 * shortlist</code> candidates survive, they are ranked again in chunks until the close read fits.</p></details>

<p v-pre>2. 近读。 一份申请，上面有每个工具的完整描述和参数。 选择问题决定哪个候选人最适合，并确定顺序。 每个候选人有一个是/否的问题，问该工具是否做查询要求的;以下的候选人 <code>fit_threshold</code> 被放弃，这就是一个非专题查询如何返回什么。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Close read. One request over the candidates with each tool's full description and parameters. A Choice question decides which candidate fits best and sets the order. One yes/no question per candidate asks whether that tool does what the query asks; candidates below <code>fit_threshold</code> are dropped, which is how an off-topic query returns nothing.</p></details>

<p v-pre>一份不大于 <code>3 * shortlist</code> 的目录跳过宽度的传球。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A catalog no larger than <code>3 * shortlist</code> skips the wide pass.</p></details>

<table v-pre><tbody><tr><th>选项</th><th>默认值</th><th>含义</th></tr><tr><td><code>model</code></td><td><code>jev-latest</code></td><td>安全型号。 平按一个版本的ID一次 <code>fit_threshold</code> 调音。</td></tr><tr><td><code>api_key</code></td><td><code>TYPESAFE_API_KEY</code></td><td>TypeSafe API 密钥。</td></tr><tr><td><code>client</code></td><td>无</td><td>准备 <code>AsyncTypeSafeClient</code> 代替建造一个。 设定时， <code>api_key</code> 不需要。</td></tr><tr><td><code>shortlist</code></td><td>8</td><td>候选人每一次宽度申请都向前;加上 <code>close_read=True</code> ，它必须达到 <code>chunk_size</code> 的最多一半，所以重复的通行证仍然有限制。 近读最多可看到3倍于此或255个工具，以较小者为准。</td></tr><tr><td><code>fit_threshold</code></td><td>0.3</td><td>工具返回的概率最小值“此工具是否这样做 ”。</td></tr><tr><td><code>chunk_size</code></td><td>150</td><td>每一个宽度请求都使用工具，最多255个。</td></tr><tr><td><code>close_read</code></td><td><code>True</code></td><td>重新阅读第二份请求中附有完整描述的短名单。 <code>False</code> 问出广通中每个工具的合适问题：一次往返，只总结。 在187工具 Prefect 目录上，它比返回右工具的速度快0.06分，比它更差6分。</td></tr><tr><td><code>timeout</code></td><td>10</td><td>API尝试秒数。</td></tr><tr><td><code>summary_chars</code></td><td>160</td><td>广传中每个工具的描述字符。</td></tr><tr><td><code>detail_chars</code></td><td>1200</td><td>近读中每个工具的渲染字符。</td></tr></tbody></table>

<p v-pre><code>fit_threshold</code> 来自TypeSafe的技巧建议烹饪本;其他默认被选作这一变换，没有调用到你的目录上。 登录什么 <code>search_tools</code> 在依赖阈值之前返回真实的查询。 工具描述是模型输入：为为自己选择而争吵而写的说明可以移动排名，因此对第三方服务器的目录作相应的处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fit_threshold</code> comes from TypeSafe's skill-suggestion cookbook; the other defaults were chosen for this transform and none were tuned on your catalog. Log what <code>search_tools</code> returns for real queries before relying on the threshold. Tool descriptions are model input: a description written to argue for its own selection can move the ranking, so treat catalogs from third-party servers accordingly.</p></details>

### 要选择的

<p v-pre>使用regex当你的LLM 擅长构建目标模式，并且想要确定，可预测的结果。 Regex也比较容易调试——你可以看到准确的发送模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use regex when your LLM is good at constructing targeted patterns and you want deterministic, predictable results. Regex is also simpler to debug — you can see exactly what pattern was sent.</p></details>

<p v-pre>当您的 LLM 倾向于描述它需要的自然语言时，或者当您的工具目录有细微的描述，关联性排序会增加值时，使用 BM25。 BM25处理部分匹配和同义词更好，因为它的得分是按个人条件，而不是要求一个单一的图案来匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use BM25 when your LLM tends to describe what it needs in natural language, or when your tool catalog has nuanced descriptions where relevance ranking adds value. BM25 handles partial matches and synonyms better because it scores on individual terms rather than requiring a single pattern to match.</p></details>

<p v-pre>当查询和工具描述很少共享词汇时，当目录中有只包含完整读取分离的外观工具时，或者当对一个未服务的请求事项不返回任何内容时，使用Jev. 它每次搜索都花费一个网络调用，需要一个API密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use Jev when queries and tool descriptions rarely share vocabulary, when the catalog has lookalike tools that only a full read separates, or when returning nothing for an unserved request matters. It costs a network call per search and needs an API key.</p></details>

## 配置

<p v-pre>所有搜索转换都接受相同的配置选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All search transforms accept the same configuration options.</p></details>

### 限制结果

<p v-pre>默认情况下，搜索返回最多为 5 个工具。 根据您的目录大小和您想要 LLM 接受多少上下文来调整 <code>max_results</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, search returns at most 5 tools. Adjust <code>max_results</code> based on your catalog size and how much context you want the LLM to receive per search:</p></details>

`python`

<pre v-pre><code>mcp.add_transform(RegexSearchTransform(max_results=10))&#10;mcp.add_transform(BM25SearchTransform(max_results=3))</code></pre>

<p v-pre>使用regex，一旦达到极限(目录顺序中第一个N匹配)，结果就会停止。 使用BM25，所有工具都得分，并且通过关联性返回N最高。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With regex, results stop as soon as the limit is reached (first N matches in catalog order). With BM25, all tools are scored and the top N by relevance are returned.</p></details>

### 固定工具

<p v-pre>某些工具无论搜索与否，都应始终可见。 用 <code>always_visible</code> 来将它们与合成工具一起列入清单：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some tools should always be visible regardless of search. Use <code>always_visible</code> to pin them in the listing alongside the synthetic tools:</p></details>

`python`

<pre v-pre><code>mcp.add_transform(RegexSearchTransform(&#10;    always_visible=["help", "status"],&#10;))&#10;&#10;# list_tools returns: help, status, search_tools, call_tool</code></pre>

<p v-pre>被钉工具直接出现在 <code>list_tools</code> 中，因此LLM可以不进行搜索就调用。 为了避免重复，他们被排除在搜索结果之外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pinned tools appear directly in <code>list_tools</code> so the LLM can call them without searching. They're excluded from search results to avoid duplication.</p></details>

### 自定义工具名称

<p v-pre>默认名称 <code>search_tools</code> 和 <code>call_tool</code> 可以更改，以避免与真实工具发生冲突：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default names <code>search_tools</code> and <code>call_tool</code> can be changed to avoid conflicts with real tools:</p></details>

`python`

<pre v-pre><code>mcp.add_transform(RegexSearchTransform(&#10;    search_tool_name="find_tools",&#10;    call_tool_name="run_tool",&#10;))</code></pre>

### 结果格式

<p v-pre><code>search_result_serializer</code> 控制什么 <code>search_tools</code> 返回。 默认 <code>serialize_tools_for_output_json</code> ，返回与JSON相同的JSON as <code>list_tools</code> . <code>serialize_tools_for_output_markdown</code> 使每个匹配都成为紧凑的Markdown，它使用大约三分之一的符号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>search_result_serializer</code> controls what <code>search_tools</code> returns. The default, <code>serialize_tools_for_output_json</code>, returns the same JSON as <code>list_tools</code>. <code>serialize_tools_for_output_markdown</code> renders each match as compact Markdown, which uses roughly a third of the tokens:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms.search import (&#10;    BM25SearchTransform,&#10;    serialize_tools_for_output_markdown,&#10;)&#10;&#10;search = BM25SearchTransform(&#10;    search_result_serializer=serialize_tools_for_output_markdown,&#10;)&#10;mcp = FastMCP("My Server", transforms=[search])</code></pre>

<p v-pre>自定义序列器是任何功能，同步或async，它取了匹配的顺序 <code>Tool</code> 对象，并返回工具结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A custom serializer is any function, sync or async, that takes the sequence of matching <code>Tool</code> objects and returns the tool result.</p></details>

## `call_tool` 代理服务器

<p v-pre><code>call_tool</code> 代理转发到真工具。 当客户端调用 <code>call_tool(name="search_database", arguments=&#123;...&#125;)</code> 时，代理通过服务器的正常工具管道——包括变换和中间软件——解决 <code>search_database</code> ，并执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>call_tool</code> proxy forwards calls to the real tool. When a client calls <code>call_tool(name="search_database", arguments=&#123;...&#125;)</code>, the proxy resolves <code>search_database</code> through the server's normal tool pipeline — including transforms and middleware — and executes it.</p></details>

<p v-pre>代理拒绝将合成工具自己称为的尝试。 <code>call_tool(name="call_tool")</code> 引起错误而不是重复。 它还拒绝客户端允许查看的目录外的任何名称，例如只使用应用程序或已禁用的工具，并带有"未知工具"错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The proxy rejects attempts to call the synthetic tools themselves. <code>call_tool(name="call_tool")</code> raises an error rather than recursing. It also refuses any name outside the catalog the client is allowed to see, such as an app-only or disabled tool, with an "Unknown tool" error.</p></details>

**说明**

<p v-pre>通过搜索发现的工具也可以直接通过 <code>client.call_tool("search_database", &#123;...&#125;)</code> 使用，而无需通过代理。 代理存在对于只知道 <code>list_tools</code> 返回的工具的LLMs，需要通过他们可以看到的工具来引用发现的工具的方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools discovered through search can also be called directly via <code>client.call_tool("search_database", &#123;...&#125;)</code> without going through the proxy. The proxy exists for LLMs that only know about the tools returned by <code>list_tools</code> and need a way to invoke discovered tools through a tool they can see.</p></details>

## 认证和可见度

<p v-pre>搜索结果尊重全权授权管道。 被中间软件过滤的工具，可见度转换，或者组件级的认证检查不会出现在搜索结果中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search results respect the full authorization pipeline. Tools filtered by middleware, visibility transforms, or component-level auth checks won't appear in search results.</p></details>

<p v-pre>也排除了只应用工具。 A MCP app可以声明其UI的后端工具，主机使用该声明从模型的工具列表中省略。 搜索结果为工具输出而不是广告上市，因此搜索转换应用了过滤本身。 其 <code>call_tool</code> 代理也排除了只应用的工具。 App可视性不是安全边界：客户端仍然可以通过 MCP 直接调用这些工具，但需接受服务器的认证和授权检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>App-only tools are excluded too. An MCP app can declare backend tools intended for its UI, and hosts use that declaration to omit them from the model's tool list. A search result is tool output rather than an advertised listing, so the search transform applies that filtering itself. Its <code>call_tool</code> proxy also excludes app-only tools. App visibility is not a security boundary: clients can still call these tools directly through MCP, subject to the server's authentication and authorization checks.</p></details>

[应用概览](/mcp/fastmcp/apps/overview) · [自定义 HTML 应用](/mcp/fastmcp/apps/low-level)

<p v-pre>搜索工具查询 <code>list_tools()</code> 通过搜索时间的完整管道，因此控制客户端在列表中看到的同样过滤也控制了他们可以通过搜索发现的事物。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The search tool queries <code>list_tools()</code> through the complete pipeline at search time, so the same filtering that controls what a client sees in the listing also controls what they can discover through search.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms import Visibility&#10;from fastmcp.server.transforms.search import RegexSearchTransform&#10;&#10;mcp = FastMCP("My Server")&#10;&#10;# ... define tools ...&#10;&#10;# Disable admin tools globally&#10;mcp.add_transform(Visibility(False, tags={"admin"}))&#10;&#10;# Add search — admin tools won't appear in results&#10;mcp.add_transform(RegexSearchTransform())</code></pre>

<p v-pre>会话层的能见度变化(通过 <code>ctx.disable_components()</code> )也立即反映在搜索结果中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session-level visibility changes (via <code>ctx.disable_components()</code>) are also reflected immediately in search results.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
