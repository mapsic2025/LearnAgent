---
title: "客户端最佳实践"
outline: 2
prev: false
next: false
editLink: false
---

# 客户端最佳实践

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/develop/clients/client-best-practices.mdx)

> Client Best Practices
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

规模化 MCP 的规律，主机应用跨越许多服务器和工具。

<details class="mcp-en"><summary>英文对照</summary><p>Patterns for scaling MCP host applications across many servers and tools.</p></details>

由于 MCP 宿主应用，如代理机，连接到更多的 MCP 服务器，并积累对上百或上千个工具的访问，工具管理的天真方法崩溃。 将每个工具定义装入模型上下文窗口前置的废物符号，增加耐久性，并降解模型性能。 通过顺序工具之间的模型传递大中间结果，使问题更加复杂。

<details class="mcp-en"><summary>英文对照</summary><p>As MCP host applications, such as agents, connect to more MCP servers and accumulate access to hundreds or thousands of tools, naive approaches to tool management break down. Loading every tool definition into the model's context window upfront wastes tokens, increases latency, and degrades model performance. Passing large intermediate results through the model between sequential tool calls compounds the problem.</p></details>

两种模式解决了这些挑战：渐进发现，当\_工具定义输入上下文时控制，程序工具调用，程序工具调用，控制\_如何\_工具被引用。

<details class="mcp-en"><summary>英文对照</summary><p>Two patterns address these challenges: progressive discovery, which controls _when_ tool definitions enter context, and programmatic tool calling, which controls _how_ tools are invoked.</p></details>

## 渐进工具发现

Naive MCP 主机执行器在每次对话开始时将每个连接服务器的工具定义直接传递到模型。 对于少数工具来说，这完全合理。 但是当一个主机能够访问数十个服务器，暴露出数百种工具时，这些定义单是这些定义就可以在模型甚至读取用户信息之前消耗大部分上下文窗口。

<details class="mcp-en"><summary>英文对照</summary><p>Naive MCP host implementations pass the tool definitions of every connected server directly to the model at the start of each conversation. For a handful of tools, this is perfectly reasonable. But when a host has access to dozens of servers exposing hundreds of tools, those definitions alone can consume the majority of the context window before the model has even read the user's message.</p></details>

![示意图](/mcp-images/progressive-discovery.svg)

逐渐发现避免了这样的情况：

<details class="mcp-en"><summary>英文对照</summary><p>Progressive discovery avoids this:</p></details>

-主机通过 `tools/list` 作为正常方式获取工具定义，但推迟将其注入模型的上下文。

<details class="mcp-en"><summary>英文对照</summary><p>- The host fetches tool definitions via &#96;tools/list&#96; as normal, but defers injecting them into the model's context.</p></details>

-主机为模型提供轻量级 `search_tools` 元工具。

<details class="mcp-en"><summary>英文对照</summary><p>- The host provides a lightweight &#96;search_tools&#96; meta-tool to the model.</p></details>

-主机只根据需要将完整的定义加载到上下文中。

<details class="mcp-en"><summary>英文对照</summary><p>- The host loads full definitions into context only as needed.</p></details>

### 何时使用渐进发现

当工具定义占据了上下文窗口的大部分时，最能使用渐进发现。 对于一小组工具，其中工具定义占据了上下文窗口的一小部分，加载所有工具都很好。 一旦工具定义占据了可用上下文窗口的很大一部分，客户端就应该转向渐进发现。 我们建议客户执行阈值，以确定何时可进行切换：

<details class="mcp-en"><summary>英文对照</summary><p>Progressive discovery is best used when tool definitions take large parts of the context window. For a small set of tools with tool definitions taking up a small part of the context window, loading all tools is fine. Once the tool definitions take up a significant part of the available context window, clients should switch to progressive discovery. We recommend that clients implement thresholds to determine when to switch:</p></details>

- 执行一个阈值，作为上下文窗口的百分比。 例如，1%-5%.

<details class="mcp-en"><summary>英文对照</summary><p>- Implement a threshold as a percentage of the context window. For example, 1%-5%.</p></details>

- 装入工具定义。 一旦达到门槛，就转而进行渐进式发现。

<details class="mcp-en"><summary>英文对照</summary><p>- Load tool definitions. Once the threshold is reached, switch to progressive discovery.</p></details>

### 选择发现战略

一旦模型引用了 `search_tools` 工具，我们需要选择一个搜索策略：

<details class="mcp-en"><summary>英文对照</summary><p>Once the model invokes the &#96;search_tools&#96; tool, we need to choose a search strategy:</p></details>

- 关键词：关键词匹配(BM25, regex). 简单而有效，特别是用于描述性工具名称和说明。

<details class="mcp-en"><summary>英文对照</summary><p>- Keyword-based: Keyword matching (BM25, regex). Simple and effective, particularly for descriptive tool names and descriptions.</p></details>

-基于嵌入：在工具描述上进行矢量-同位素检索。 处理同义词和语义匹配更好。

<details class="mcp-en"><summary>英文对照</summary><p>- Embedding-based: Vector-similarity retrieval over tool descriptions. Handles synonyms and semantic matching better.</p></details>

- 子剂基：二级模型，常为Claude·海库或双子座闪电等小型快速模型，为任务选择工具。 这通常效果很好，但比嵌入式或关键词式解决方案成本更高。

<details class="mcp-en"><summary>英文对照</summary><p>- Subagent-based: A secondary model, often a small and fast model such as Claude Haiku or Gemini Flash, selects tools for the task. This usually works very well but can be more costly than embedding-based or keyword-based solutions.</p></details>

- 混合：混合方法。 例如，通过交叉关键词的评分和嵌入排名，或者根据使用大小写或查询选择不同的策略。

<details class="mcp-en"><summary>英文对照</summary><p>- Hybrid: Combine approaches. For example, by scoring across keyword and embedding rankings, or choosing different strategies depending on use-case or query.</p></details>

一些模型提供者已经提供内置工具搜索。 例如，OpenAI 和 Anthropic 支持此本地文件; 检查您的提供者的文档是否具有等效性。 可用时，您可能更喜欢平台的工具搜索而不是自定义执行。 当提供者不提供一种或需要专门的检索逻辑(如域特定排序或访问控制过滤)时，构建自己的功能。

[OpenAI](https://developers.openai.com/api/docs/guides/tools-tool-search) · [Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)

<details class="mcp-en"><summary>英文对照</summary><p>Some model providers already offer built-in tool search. For example, OpenAI and Anthropic support this natively; check your provider's documentation for an equivalent. When available, you may prefer the platform's tool search over a custom implementation. Build your own when the provider doesn't offer one or when you need specialized retrieval logic (e.g., domain-specific ranking or access-control filtering).</p></details>

下面的三层图案详细显示了一种基于自定义搜索的方法，但无论检索机制如何，层层原则(目录，检查，执行)都适用。

<details class="mcp-en"><summary>英文对照</summary><p>The three-layer pattern below illustrates a custom search-based approach in detail, but the layered principle (catalog, inspect, execute) applies regardless of retrieval mechanism.</p></details>

### 使用渐进发现

逐步发现的共同实施方法采用基于搜索的三层方法：

<details class="mcp-en"><summary>英文对照</summary><p>One common implementation for progressive discovery uses a search-based three-layer approach:</p></details>

第1层：目录。 主机曝光了一套用于搜索可用能力的小型元工具。 A `search_tools` 工具接受自然语言查询，并返回匹配的工具名称，并附有简短描述。

<details class="mcp-en"><summary>英文对照</summary><p>Layer 1: Catalog. The host exposes a small set of meta-tools for searching available capabilities. A &#96;search_tools&#96; tool accepts a natural-language query and returns matching tool names with brief descriptions.</p></details>

*typescript*

<pre v-pre><code>// The model calls a lightweight search tool&#10;search_tools({ query: "update salesforce record" })&#10;&#10;// Returns concise matches: names and one-line descriptions only&#10;→ [&#10;    { name: "salesforce_updateRecord", description: "Update fields on a Salesforce object" },&#10;    { name: "salesforce_upsertRecord", description: "Insert or update based on external ID" }&#10;  ]</code></pre>

第二层：检查。 一旦模型确定了一个候选人，它只为该工具获取完整的定义(输入计划、输出计划、文件)。

<details class="mcp-en"><summary>英文对照</summary><p>Layer 2: Inspect. Once the model identifies a candidate, it fetches the full definition (input schema, output schema, documentation) for that tool only.</p></details>

*typescript*

<pre v-pre><code>// The model inspects only the tool it needs&#10;get_tool_details({ name: "salesforce_updateRecord" });</code></pre>

这返回一个单一工具的完整计划：

<details class="mcp-en"><summary>英文对照</summary><p>This returns the complete schema for a single tool:</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "salesforce_updateRecord",&#10;  "description": "Updates a record in Salesforce",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "objectType": {&#10;        "type": "string",&#10;        "description": "Salesforce object type"&#10;      },&#10;      "recordId": { "type": "string", "description": "Record ID to update" },&#10;      "data": { "type": "object", "description": "Fields to update" }&#10;    },&#10;    "required": ["objectType", "recordId", "data"]&#10;  }&#10;}</code></pre>

第3层：执行。 该模型称该工具完全了解其界面，只装入了它需要的定义。

<details class="mcp-en"><summary>英文对照</summary><p>Layer 3: Execute. The model calls the tool with full knowledge of its interface, having loaded only the definitions it needed.</p></details>

这种模式会大幅降低符号使用量，并能提高工具选择的准确性：该模式注重一些相关的工具，而不是扫描数百种无关的工具。 其他发现策略(嵌入物，亚剂等)遵循相同的层化原理，但在目录层中替代不同的检索机制。

<details class="mcp-en"><summary>英文对照</summary><p>This pattern reduces token usage dramatically and can improve tool selection accuracy: the model focuses on a few relevant tools rather than scanning hundreds of irrelevant ones. Other discovery strategies (embeddings, subagents, etc.) follow the same layered principle but substitute different retrieval mechanisms in the catalog layer.</p></details>

### 动态服务器管理

渐进发现超越了单个工具，扩展到整个服务器。 与启动时的每个配置服务器连接不同，主机可以：

<details class="mcp-en"><summary>英文对照</summary><p>Progressive discovery extends beyond individual tools to entire servers. Rather than connecting to every configured server at startup, a host can:</p></details>

1. 维持现有服务器及其高级说明的登记册。

<details class="mcp-en"><summary>英文对照</summary><p>1. Maintain a registry of available servers and their high-level descriptions.</p></details>

2. 只有在模型确定需要服务器的能力时，才能连接到服务器。

<details class="mcp-en"><summary>英文对照</summary><p>2. Connect to a server only when the model determines it needs that server's capabilities.</p></details>

3. 与当前任务不再相关的断开服务器，释放上下文。

<details class="mcp-en"><summary>英文对照</summary><p>3. Disconnect servers that are no longer relevant to the current task, freeing context.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Model&#10;    participant Host&#10;    participant Registry&#10;    participant Server&#10;&#10;    Model-&gt;&gt;Host: search_available_servers("CRM")&#10;    Host-&gt;&gt;Registry: Query available servers&#10;    Registry--&gt;&gt;Host: Salesforce server (not connected)&#10;    Host--&gt;&gt;Model: Salesforce server available&#10;&#10;    Model-&gt;&gt;Host: enable_server("salesforce")&#10;    Host-&gt;&gt;Server: server/discover&#10;    Server--&gt;&gt;Host: Supported versions + capabilities&#10;    Host-&gt;&gt;Server: tools/list&#10;    Server--&gt;&gt;Host: Tool definitions&#10;    Host--&gt;&gt;Model: Salesforce server connected&#10;&#10;    Note over Model: Task complete&#10;&#10;    Model-&gt;&gt;Host: disable_server("salesforce")&#10;    Host--&gt;&gt;Model: Server disconnected, context freed</code></pre>

这对通用代理特别有效，因为用户的意图并不为人所知。 代理机以最小的一组恒置服务器开始，并根据需要连接其他服务器。 结合代理技能，一个技能文件可以宣布它需要的哪些 MCP 服务器，主机只有在该技能被引用时才能连接它们。

[借助 Agent Skills 开发](/mcp/zh/docs/2026-07-28/develop/build-with-agent-skills)

<details class="mcp-en"><summary>英文对照</summary><p>This works especially well for general-purpose agents, where the user's intent isn't known upfront. The agent starts with a minimal set of always-on servers and connects others as needed. Combined with agent skills, a skill file can declare which MCP servers it needs, and the host connects them only when that skill is invoked.</p></details>

### 实现指南

在执行渐进发现时：

<details class="mcp-en"><summary>英文对照</summary><p>When implementing progressive discovery:</p></details>

| 准则<br><small>Guideline</small> | 设计依据<br><small>Rationale</small> |
| --- | --- |
| 提供多个详细级别<br><small>Offer multiple detail levels</small> | 让模型在只命名，名和描述，或者全程舍马响应之间选择。<br><small>Let the model choose between name-only, name-and-description, or full-schema responses.</small> |
| 缓存工具定义<br><small>Cache tool definitions</small> | 被从服务器中获取后，记忆定义主机侧，所以以后重新注入它不需要再 `tools/list` 往返。 这与模型目前的背景不同。<br><small>Once fetched from a server, memoize the definition host-side so re-injecting it later doesn&#x27;t need another tools/list round trip. This is separate from what&#x27;s currently in the model&#x27;s context.</small> |
| 刷新关于 `list_changed`<br><small>Refresh on list_changed</small> | 如果服务器声明 `listChanged: true` 为工具，则打开一个 `subscriptions/listen` 个流与 `toolsListChanged: true` ，当服务器发送 `notifications/tools/list_changed` 时，重新索引搜索目录。<br><small>If the server declares listChanged: true for tools, open a subscriptions/listen stream with toolsListChanged: true, and re-index the search catalog when the server sends notifications/tools/list_changed.</small><br>[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions) |
| 通过服务器分组工具<br><small>Group tools by server</small> | 现时由源服务器组织的工具，这样模型就可以对相关能力进行推理。<br><small>Present tools organized by their source server so the model can reason about related capabilities.</small> |

### 缓存

每个列表结果(如 `tools/list` )，以及每个 `server/discover` 和 `resources/read` 结果，都带有 `ttlMs` 和 `cacheScope` 提示。 遵循规范的缓存工具定义。 特别是，一旦 `list_changed` 通知到达，甚至在TTL过期之前，就将缓存清单视为stale.

[缓存](/mcp/zh/specification/2026-07-28/server/utilities/caching)

<details class="mcp-en"><summary>英文对照</summary><p>Each list result (such as &#96;tools/list&#96;), as well as each &#96;server/discover&#96; and &#96;resources/read&#96; result, carries &#96;ttlMs&#96; and &#96;cacheScope&#96; hints. Follow them as defined in the specification's caching utility. In particular, treat a cached list as stale once a &#96;list_changed&#96; notification arrives, even before its TTL expires.</p></details>

### 与快速缓存的交互

大多数提供者缓存了提示前缀，包括 `tools` 阵列。 添加或删除工具定义中和会让缓存无效，结果的错失会比您删除的定义花费更多的符号。 保存缓存：

<details class="mcp-en"><summary>英文对照</summary><p>Most providers cache the prompt prefix, including the &#96;tools&#96; array. Adding or removing tool definitions mid-conversation invalidates that cache, and the resulting miss can cost more tokens than the definitions you removed. To preserve caching:</p></details>

- 附加缓存断点后新发现的定义，而不是重置 `tools` 阵列，或者通过一个单一的稳定 `call_tool({name, args})` 元工具将每次调用都进行路由，这样阵列就永远不会改变。

<details class="mcp-en"><summary>英文对照</summary><p>- Append newly discovered definitions after the cache breakpoint rather than re-sorting the &#96;tools&#96; array, or route every call through a single stable &#96;call_tool(&#123;name, args&#125;)&#96; meta-tool so the array never changes.</p></details>

- 将服务器断开视为一种对话的边界操作，而不是每回合一次。

<details class="mcp-en"><summary>英文对照</summary><p>- Treat server disconnection as a conversation-boundary operation rather than a per-turn one.</p></details>

- 与上面的工具搜索链接一起查阅你提供商的缓存文件。

<details class="mcp-en"><summary>英文对照</summary><p>- Consult your provider's caching documentation alongside the tool-search links above.</p></details>

## 程序工具调用/ 代码模式

有了直接的工具调用，每个工具引用都是一次圆通：模型生成一个工具调用，客户端执行，结果全部流回模型的背景。 当任务需要连锁多个工具(读文档，转换，写到别处)时，每个中间结果都会通过模型，消耗符和增加耐用，即使与它们无关。

<details class="mcp-en"><summary>英文对照</summary><p>With direct tool calling, every tool invocation is a round trip: the model generates a tool call, the client executes it, and the full result flows back into the model's context. When a task requires chaining multiple tools (read a document, transform it, write it somewhere else), each intermediate result passes through the model, consuming tokens and adding latency even when it has nothing to do with them.</p></details>

程序工具调用(有时称为"代码模式")为客户提供了有效编写工具调用的方法。 模型不直接调用工具，而是写出调用工具的代码。 代码在沙盒环境中执行，只有最终结果返回模型。

<details class="mcp-en"><summary>英文对照</summary><p>Programmatic tool calling (sometimes called "code mode") provides a way for clients to compose tool calls effectively. Instead of calling tools directly, the model writes code that calls tools. The code executes in a sandboxed environment, and only the final result returns to the model.</p></details>

程序工具调用功能强大，可以更有效地使用 MCP 工具和资源，但需要客户端实施沙盒环境。

<details class="mcp-en"><summary>英文对照</summary><p>Programmatic tool calling is powerful and allows for more efficient use of MCP tools and resources, but requires clients to implement a sandbox environment.</p></details>

![示意图](/mcp-images/programmatic-tool-calling.svg)

### 工作原理

主机将 MCP 工具计转换为沙盒内可用的打字API. 当模型需要工具时，它会写一个脚本并执行。

<details class="mcp-en"><summary>英文对照</summary><p>The host converts MCP tool schemas into a typed API available inside a sandbox. When the model needs tools, it writes a script and executes it.</p></details>

步骤1:从 MCP 计划产生一个程序API. 主机读取每个服务器的工具定义，并根据每个工具的参数产生打字功能和 `outputSchema` :

<details class="mcp-en"><summary>英文对照</summary><p>Step 1: Generate a programmatic API from MCP schemas. The host reads each server's tool definitions and produces typed functions based on each tool's arguments and &#96;outputSchema&#96;:</p></details>

*typescript*

<pre v-pre><code>// Auto-generated from the Logging MCP server's tool schema&#10;interface LogEntry {&#10;  timestamp: string;&#10;  message: string;&#10;  level: string;&#10;}&#10;&#10;function logging_getLogs(input: {&#10;  level: "error" | "warn" | "info";&#10;  since: number;&#10;}): Promise&lt;{ entries: LogEntry[] }&gt; {&#10;  return mcp.callTool&lt;{ entries: LogEntry[] }&gt;("logging_getLogs", input);&#10;}&#10;&#10;// Auto-generated from the Ticketing MCP server's tool schema&#10;function ticketing_createIssue(input: {&#10;  title: string;&#10;  body?: string;&#10;  priority: "low" | "medium" | "high";&#10;}): Promise&lt;{ issueId: string }&gt; {&#10;  return mcp.callTool&lt;{ issueId: string }&gt;("ticketing_createIssue", input);&#10;}</code></pre>

MCP 服务器可以为每个工具提供可选的 `outputSchema` . 当输出计划存在时，主机可以产生精确的返回类型(如上 `LogEntry` ).

[工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Servers can provide an optional &#96;outputSchema&#96; for each tool. When an output schema is present, the host can produce precise return types (like &#96;LogEntry&#96; above).</p></details>

当输出计划不存在时，选择简单的路径：

<details class="mcp-en"><summary>英文对照</summary><p>When an output schema is absent, prefer the simple path:</p></details>

- 使用通用型，继续前进。 接受 `any` 或 `string` ，并处理下游无结构输出。 真正的修补是供服务器作者提供 `outputSchema` .

<details class="mcp-en"><summary>英文对照</summary><p>- Use a generic type and move on. Accept &#96;any&#96; or &#96;string&#96; and handle the unstructured output downstream. The real fix is for server authors to provide &#96;outputSchema&#96;.</p></details>

- 利用快速模型提取输入结果，用于循环外的单发调用。 曝光一个主机经纪人 `extract(value, ExpectedType)` 帮助者通过与 MCP 工具调用相同的stub-interception路径，因此沙盒本身从未打开一个网络连接。 帮助者将路径到一个小模型(例如Claude·海库或双子座闪电)，以强制值输入 `ExpectedType` . 这增加了每叫的延迟性，并且可以产生幻觉或掉球场，因此在使用前验证结果 `ExpectedType` .

<details class="mcp-en"><summary>英文对照</summary><p>- Extract a typed result using a fast model, for single-shot calls outside loops. Expose a host-brokered &#96;extract(value, ExpectedType)&#96; helper through the same stub-interception path as MCP tool calls so the sandbox itself never opens a network connection. The helper routes to a small model (for example, Claude Haiku or Gemini Flash) to coerce the value into &#96;ExpectedType&#96;. This adds per-call latency and can hallucinate or drop fields, so validate the result against &#96;ExpectedType&#96; before use.</p></details>

第二步：模型针对这些API写代码。 模型与其单独使用工具，在它们之间通过上下文流动产生全部结果，不如写一个单一的脚本。 考虑一个任务，比如"从过去一小时找到所有错误日志，并为每个独特的错误提交一张罚单". 有了直接的工具调用，成千上万的日志条目会流经模型的上下文。 带代码的，模型过滤器在沙盒中：

<details class="mcp-en"><summary>英文对照</summary><p>Step 2: The model writes code against these APIs. Rather than making separate tool calls with full results flowing through context between them, the model writes a single script. Consider a task like "find all error logs from the past hour and file a ticket for each unique error." With direct tool calling, thousands of log entries would flow through the model's context. With code, the model filters in the sandbox:</p></details>

*typescript*

<pre v-pre><code>// Model-generated code, executes in sandbox&#10;const logs = await logging_getLogs({&#10;  level: "error",&#10;  since: Date.now() - 3600000,&#10;});&#10;&#10;// Filter and deduplicate inside the sandbox, not in the model's context&#10;const uniqueErrors = new Map&lt;string, LogEntry&gt;();&#10;for (const log of logs.entries) {&#10;  if (!uniqueErrors.has(log.message)) {&#10;    uniqueErrors.set(log.message, log);&#10;  }&#10;}&#10;&#10;for (const [message, log] of uniqueErrors) {&#10;  await ticketing_createIssue({&#10;    title: `Error: ${message}`,&#10;    body: `First seen: ${log.timestamp}\nOccurrences: ${&#10;      logs.entries.filter((l) =&gt; l.message === message).length&#10;    }`,&#10;    priority: "high",&#10;  });&#10;}&#10;&#10;console.log(&#10;  `Filed ${uniqueErrors.size} tickets from ${logs.entries.length} error logs`,&#10;);</code></pre>

步骤3:沙盒执行代码。 沙盒内功能调用被拦截，通过主机经纪人返回到适当的服务器 MCP . 日志数据和票款创建在服务器之间直接流传，从未进入模型的上下文。 只有 `console.log` 输出，单条摘要行，返回模型。

<details class="mcp-en"><summary>英文对照</summary><p>Step 3: The sandbox executes the code. Function calls inside the sandbox are intercepted and routed back to the appropriate MCP server through the host broker. The log data and ticket creation flow directly between servers without ever entering the model's context. Only the &#96;console.log&#96; output, a single summary line, returns to the model.</p></details>

### 选择一个沙盒

正确的沙盒取决于您想要模型写的语言，您的宿主应用的语言，以及您需要多少隔离。 表格列出运行时间而非认可; 评估您的使用时间：

<details class="mcp-en"><summary>英文对照</summary><p>The right sandbox depends on the language you want the model to write, your host application's language, and how much isolation you need. The table lists example runtimes rather than endorsements; evaluate maturity for your use case:</p></details>

| 沙盒语言<br><small>Sandboxed language</small> | 运行时间/ 库<br><small>Runtime / Library</small> | 主机语言<br><small>Host language</small> | 方针<br><small>Approach</small> |
| --- | --- | --- | --- |
| JavaScript | 德诺， `isolated-vm`<br><small>Deno, isolated-vm</small><br>[Deno](https://github.com/denoland/deno) | 粗糙/节点/中央液化层<br><small>Rust / Node / CLI</small> | V8基于运行时间，并有精细的授權。 可以禁用全部锁定权限。<br><small>V8-based runtimes with fine-grained permissions. Can disable all permissions for full lockdown.</small> |
| Python | 蒙蒂\_(实验)\_(实验)\_<br><small>Monty _(experimental)_</small><br>[Monty](https://github.com/pydantic/monty) | Rust | 最小 Python 为AI 使用案例而建的翻译器。 默认情况下没有I/O.<br><small>Minimal Python interpreter built for AI use cases. No I/O by default.</small> |
| TypeScript | pctx\_(早期)\_ (中文(简体) ).<br><small>pctx _(early-stage)_</small><br>[pctx](https://github.com/portofcontext/pctx) | Python / 粗糙<br><small>Python / Rust</small> | 包含代码模式概念作为库，低级的Rust支持。<br><small>Incorporates code mode concepts as a library, with low-level Rust support.</small> |
| 任何(通过瓦斯姆)<br><small>Any (via Wasm)</small> | 时间<br><small>Wasmtime</small><br>[Wasmtime](https://github.com/bytecodealliance/wasmtime) | 粗糙 / C / 前进<br><small>Rust / C / Go</small> | 编译任何语言给瓦斯姆，并运行它与基于能力的安全。<br><small>Compile any language to Wasm and run it with capability-based security.</small> |

无论沙盒，集成模式都是一样的：主机向一个在进程或 stdio 通道上注入函数根，拦截调用(这样网络权限就可以保持完全的拒绝)，并将它们作为 `tools/call` 请求发送到 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Regardless of sandbox, the integration pattern is the same: the host injects function stubs, intercepts calls over an in-process or stdio channel (so network permissions can stay fully denied), and dispatches them as &#96;tools/call&#96; requests to MCP servers.</p></details>

### 执行架构

执行工作有三个组成部分：

<details class="mcp-en"><summary>英文对照</summary><p>The implementation has three components:</p></details>

*mermaid*

<pre v-pre><code>flowchart LR&#10;    subgraph Host["MCP Host"]&#10;        A[LLM] --&gt;|writes code| B[Sandbox]&#10;        B --&gt;|function call| C[MCP Client]&#10;        C --&gt;|return value| B&#10;        B --&gt;|console output| A&#10;    end&#10;    C --&gt;|tool call| D[MCP Server A]&#10;    C --&gt;|tool call| E[MCP Server B]&#10;    D --&gt;|result| C&#10;    E --&gt;|result| C</code></pre>

沙盒在孤立的环境中运行模型生成的代码，没有直接的网络访问。 它与外界的唯一接口是通过生成的函数根，路由回调主机。

<details class="mcp-en"><summary>英文对照</summary><p>The sandbox runs model-generated code in an isolated environment with no direct network access. Its only interface to the outside world is through the generated function stubs, which route calls back to the host.</p></details>

主持人充当经纪人。 它接收来自沙盒的函数调用，将其映射到正确的服务器 MCP ，执行工具调用，并将结果返回到沙盒。 授权符和证书由主机持有，从未接触到生成的代码。

<details class="mcp-en"><summary>英文对照</summary><p>The host acts as a broker. It receives function calls from the sandbox, maps them to the correct MCP server, executes the tool call, and returns the result to the sandbox. Authorization tokens and credentials are held by the host and never exposed to the generated code.</p></details>

该模型只看到沙盒返回的内容，一般是 `console.log` 语句的输出或最终的返回值。 这让模型(和客户端开发者)对进入上下文窗口的内容有精确的控制。

<details class="mcp-en"><summary>英文对照</summary><p>The model sees only what the sandbox returns, typically the output of &#96;console.log&#96; statements or a final return value. This gives the model (and the client developer) precise control over what enters the context window.</p></details>

### 安全注意事项

程序工具调用引入了需要小心的沙箱执行代码表：

<details class="mcp-en"><summary>英文对照</summary><p>Programmatic tool calling introduces a code execution surface that requires careful sandboxing:</p></details>

- 逐个授权：经纪人仍然是 MCP 主机，用于Spec目的。 对沙盒原生调用适用同样的人行即决确认政策，适用于直接调用(见工具：安全). 批准脚本不会给它运行时的每个调用工具以一揽子的批准;主机可能会给予绝对的批准(例如，"为这个脚本运行提供 `ticketing_createIssue` ")，而不是催促每个重复，但经纪人仍然必须对照该拨款来评价每个调用。

[工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools)

<details class="mcp-en"><summary>英文对照</summary><p>- Per-call authorization: The broker is still the MCP host for spec purposes. Apply the same human-in-the-loop confirmation policy to sandbox-originated calls that you apply to direct calls (see Tools: Security). Approving the script does not grant blanket approval for every tool call it makes at runtime; hosts may grant categorical approval (for example, "allow &#96;ticketing_createIssue&#96; for this script run") rather than prompting per iteration, but the broker must still evaluate each call against that grant.</p></details>

——跨服务器数据流：一个服务器的工具结果是不信任另一个服务器输入的。 经纪人对中介调用应采用与直接调用相同的投入审查政策;仅产出截断不能防止过滤。

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-server data flow: Tool results from one server are untrusted input to another. The broker should apply the same input-review policy to brokered calls as to direct ones; output truncation alone does not prevent exfiltration.</p></details>

——网络隔离：沙盒应无直接网络接入。 所有对外通信都通过主机经纪人进行，该经纪人执行授权和访问控制。

<details class="mcp-en"><summary>英文对照</summary><p>- Network isolation: The sandbox should have no direct network access. All external communication flows through the host broker, which enforces authorization and access control.</p></details>

-不证明暴露：API 密钥和信使由主机持有。 生成的代码调用打字功能;主机在转发到服务器时会添加认证。

<details class="mcp-en"><summary>英文对照</summary><p>- No credential exposure: API keys and tokens are held by the host. The generated code calls typed functions; the host adds authentication when forwarding to servers.</p></details>

- 资源限制：设置沙盒执行的超时和内存限制，以防止运行的脚本。

<details class="mcp-en"><summary>英文对照</summary><p>- Resource limits: Set timeouts and memory limits on sandbox execution to prevent runaway scripts.</p></details>

- 输出过滤：在将沙盒控制台输入模型之前，验证和切换其输出。

<details class="mcp-en"><summary>英文对照</summary><p>- Output filtering: Validate and truncate sandbox console output before feeding it back to the model.</p></details>

### 错误处理

MCP 工具错误作为成功响应而到达，与 `isError: true` 而不是传输失败。 生成的包装器应该将它转换成一个抛出例外，这样模型作者代码就可以使用 `try` / `catch` . 如果未发现错误终止脚本，则将其表面作为脚本的结果，以便模型可以自我修正;模型负责报告任何已经承诺的部分副作用。

[工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools)

<details class="mcp-en"><summary>英文对照</summary><p>MCP tool errors arrive as a successful response with &#96;isError: true&#96; rather than a transport failure. Generated wrappers should convert this into a thrown exception so model-authored code can use &#96;try&#96;/&#96;catch&#96;. If an uncaught error terminates the script, surface it as the script's result so the model can self-correct; the model is responsible for reporting any partial side effects already committed.</p></details>

## 组合两种模式

逐步发现和方案工具要求合作良好。 该模型使用发现工具来识别它需要哪些工具，加载他们的计划，然后写出一个单一的脚本，在一个执行传中调用多个工具。 这种组合将工具定义的象征性成本\_和\_工具结果的象征性成本都最小化，使模型的上下文始终注重推理而不是通过它传递数据。

<details class="mcp-en"><summary>英文对照</summary><p>Progressive discovery and programmatic tool calling work well together. The model uses discovery tools to identify which tools it needs, loads their schemas, and then writes a single script that calls multiple tools in one execution pass. This combination minimizes both the token cost of tool definitions _and_ the token cost of tool results, keeping the model's context focused on reasoning rather than passing data through it.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
