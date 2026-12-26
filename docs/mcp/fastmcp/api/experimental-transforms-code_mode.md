---
title: "fastmcp.experimental.transforms.code_mode"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.experimental.transforms.code_mode

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-experimental-transforms-code_mode.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-experimental-transforms-code_mode)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.eximental.transforms.code_mode模块的参考文献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.experimental.transforms.code_mode module.</p></details>

## 类

### `SandboxProvider`

<p v-pre>用于执行LLM生成的 Python 代码的接口在一个沙盒中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Interface for executing LLM-generated Python code in a sandbox.</p></details>

<p v-pre>警告： <code>code</code> 参数传递给 <code>run</code> 包含不可信，LLM-生成的 Python . 执行 MUST 在孤立的沙盒中执行——永远不与平原 <code>exec()</code> . 使用 <code>MontySandboxProvider</code> (由 <code>pydantic-monty</code> 支持)用于生产工作量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WARNING: The <code>code</code> parameter passed to <code>run</code> contains untrusted, LLM-generated Python. Implementations MUST execute it in an isolated sandbox — never with plain <code>exec()</code>. Use <code>MontySandboxProvider</code> (backed by <code>pydantic-monty</code>) for production workloads.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `run`

`python`

<pre v-pre><code>run(self, code: str) -&gt; Any</code></pre>

### `MontySandboxProvider`

<p v-pre>沙盒供应商支持 <code>pydantic-monty</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sandbox provider backed by <code>pydantic-monty</code>.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>limits</code> :沙盒执行的资源限制。 支持的密钥\: <code>max_feed_duration_secs</code> (浮), <code>max_turn_duration_secs</code> (浮), <code>max_memory</code> (int), <code>max_recursion_depth</code> (int)，和 <code>gc_interval</code> (int). 时间，内存，和GC限制是可选的;省略一个键来禁用它。 反光深度默认为蒙蒂标准最高1000. 期限限制测量沙盒执行时间，不包括等待主机调用的时间。 饲料限制覆盖整个执行;每次主机往返后转弯限制重排。 不支持的键提高 <code>ValueError</code> 而不是被默默忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>limits</code>: Resource limits for sandbox execution. Supported keys\: <code>max_feed_duration_secs</code> (float), <code>max_turn_duration_secs</code> (float), <code>max_memory</code> (int), <code>max_recursion_depth</code> (int), and <code>gc_interval</code> (int). Time, memory, and GC limits are optional; omit a key to disable it. Recursion depth defaults to Monty's standard maximum of 1,000. Duration limits measure sandbox execution time, excluding time waiting on host callbacks. The feed limit covers the whole execution; the turn limit resets after each host round trip. Unsupported keys raise <code>ValueError</code> rather than being silently ignored.</p></details>

<p v-pre>当该论点被完全省略时，会采用保守的基准( <code>max_feed_duration_secs=30</code> , <code>max_memory=100 MB</code> )，所以出框配置不会被无约束。 传 <code>limits=None</code> 以禁用可配置的时间，内存，和GC限制，或命令设置自己的。 蒙蒂的标准复赛限制仍然有效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the argument is omitted entirely, a conservative baseline is applied (<code>max_feed_duration_secs=30</code>, <code>max_memory=100 MB</code>) so the out-of-box configuration is not unbounded. Pass <code>limits=None</code> to disable configurable time, memory, and GC limits, or a dict to set your own. Monty's standard recursion limit still applies.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `run`

`python`

<pre v-pre><code>run(self, code: str) -&gt; Any</code></pre>

### `Search`

<p v-pre>发现工具厂通过查询搜索目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovery tool factory that searches the catalog by query.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>search_fn</code> : Async可调用 <code>(tools, query) -&gt; matching_tools</code> . 默认为BM25排名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>search_fn</code>: Async callable <code>(tools, query) -&gt; matching_tools</code>. Defaults to BM25 ranking.</p></details>

<p v-pre>- <code>name</code> :暴露在LLM上的合成工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name of the synthetic tool exposed to the LLM.</p></details>

<p v-pre>- <code>default_detail</code> :搜索结果的默认细节级别。 <code>"brief"</code> 仅返回工具名称和描述。 <code>"detailed"</code> 返回带有参数计数的压缩标记。 <code>"full"</code> 返回完整的JSON工具定义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>default_detail</code>: Default detail level for search results. <code>"brief"</code> returns tool names and descriptions only. <code>"detailed"</code> returns compact markdown with parameter schemas. <code>"full"</code> returns complete JSON tool definitions.</p></details>

<p v-pre>- <code>default_limit</code> :最多结果返回。 LLM可以覆盖这个每个调用。 <code>None</code> 表示无限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>default_limit</code>: Maximum number of results to return. The LLM can override this per call. <code>None</code> means no limit.</p></details>

### `GetSchemas`

<p v-pre>发现工具厂，以名称返回工具的图案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovery tool factory that returns schemas for tools by name.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :暴露在LLM上的合成工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name of the synthetic tool exposed to the LLM.</p></details>

<p v-pre>- <code>default_detail</code> :用于计程结果的默认细节级别。 <code>"brief"</code> 仅返回工具名称和描述。 <code>"detailed"</code> 使压缩标记下带有参数名称，类型，和所需的标记。 <code>"full"</code> 返回完整的JSON schema.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>default_detail</code>: Default detail level for schema results. <code>"brief"</code> returns tool names and descriptions only. <code>"detailed"</code> renders compact markdown with parameter names, types, and required markers. <code>"full"</code> returns the complete JSON schema.</p></details>

### `GetTags`

<p v-pre>发现工具厂，从目录中列出工具标记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovery tool factory that lists tool tags from the catalog.</p></details>

<p v-pre>从目录中读取 <code>tool.tags</code> ，并通过标签来分组工具。 无标签的工具出现在 <code>"untagged"</code> 之下。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reads <code>tool.tags</code> from the catalog and groups tools by tag. Tools without tags appear under <code>"untagged"</code>.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :暴露在LLM上的合成工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name of the synthetic tool exposed to the LLM.</p></details>

<p v-pre>- <code>default_detail</code> :默认细节级别。 <code>"brief"</code> 返回带有工具计数的标签名称。 <code>"full"</code> 列出每个标签下的所有工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>default_detail</code>: Default detail level. <code>"brief"</code> returns tag names with tool counts. <code>"full"</code> lists all tools under each tag.</p></details>

### `ListTools`

<p v-pre>发现工具厂在目录中列出所有工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovery tool factory that lists all tools in the catalog.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :暴露在LLM上的合成工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name of the synthetic tool exposed to the LLM.</p></details>

<p v-pre>- <code>default_detail</code> :默认细节级别。 <code>"brief"</code> 返回工具名称和单行描述。 <code>"detailed"</code> 返回带有参数计数的压缩标记。 <code>"full"</code> 返回完整的JSON schema.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>default_detail</code>: Default detail level. <code>"brief"</code> returns tool names and one-line descriptions. <code>"detailed"</code> returns compact markdown with parameter schemas. <code>"full"</code> returns the complete JSON schema.</p></details>

### `CodeMode`

<p v-pre>将崩溃的所有工具转换成发现 + 执行元工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform that collapses all tools into discovery + execute meta-tools.</p></details>

<p v-pre>发现工具通过 <code>discovery_tools</code> 参数可以堆肥。 每个都是一种可调用，接收目录访问并返回 a <code>Tool</code> 。 默认情况下， <code>Search</code> 和 <code>GetSchemas</code> 被包含在渐进披露中：搜索找到候选人，get_schema检索参数细节，执行运行代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovery tools are composable via the <code>discovery_tools</code> parameter. Each is a callable that receives catalog access and returns a <code>Tool</code>. By default, <code>Search</code> and <code>GetSchemas</code> are included for progressive disclosure: search finds candidates, get_schema retrieves parameter details, and execute runs code.</p></details>

<p v-pre><code>execute</code> 工具始终存在，并提供了一个沙盒 Python 环境，其范围为 <code>call_tool(name, params)</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>execute</code> tool is always present and provides a sandboxed Python environment with <code>call_tool(name, params)</code> in scope.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `transform_tools`

`python`

<pre v-pre><code>transform_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, call_next: GetToolNext) -&gt; Tool | None</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
