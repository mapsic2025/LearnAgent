---
title: "fastmcp.server.middleware.timing"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.timing

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-timing.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-timing)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>测量和记录的中线软件的时机要求性能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Timing middleware for measuring and logging request performance.</p></details>

## 类

### `TimingMiddleware`

<p v-pre>记录请求执行时间的中端软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that logs the execution time of requests.</p></details>

<p v-pre>仅记录请求信息(而不是通知)的措施和时间。 提供对您 MCP 服务器性能特性的洞察。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Only measures and logs timing for request messages (not notifications). Provides insights into performance characteristics of your MCP server.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_request`

`python`

<pre v-pre><code>on_request(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>时间要求执行并记录结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Time request execution and log the results.</p></details>

### `DetailedTimingMiddleware`

<p v-pre>强化计时中间器件，并有操作故障。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enhanced timing middleware with per-operation breakdowns.</p></details>

<p v-pre>为不同类型的 MCP 操作提供详细的时间安排信息，可以识别特定操作中的性能瓶颈。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provides detailed timing information for different types of MCP operations, allowing you to identify performance bottlenecks in specific operations.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_call_tool`

`python`

<pre v-pre><code>on_call_tool(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>时间工具执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Time tool execution.</p></details>

#### `on_read_resource`

`python`

<pre v-pre><code>on_read_resource(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>时间资源读取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Time resource reading.</p></details>

#### `on_get_prompt`

`python`

<pre v-pre><code>on_get_prompt(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>时间快速检索。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Time prompt retrieval.</p></details>

#### `on_list_tools`

`python`

<pre v-pre><code>on_list_tools(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>时间工具列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Time tool listing.</p></details>

#### `on_list_resources`

`python`

<pre v-pre><code>on_list_resources(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>时间资源列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Time resource listing.</p></details>

#### `on_list_resource_templates`

`python`

<pre v-pre><code>on_list_resource_templates(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>时间资源模板列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Time resource template listing.</p></details>

#### `on_list_prompts`

`python`

<pre v-pre><code>on_list_prompts(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>时间提示列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Time prompt listing.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
