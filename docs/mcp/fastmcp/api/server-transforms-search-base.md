---
title: "fastmcp.server.transforms.search.base"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.search.base

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-search-base.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-search-base)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>基础课搜索变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for search transforms.</p></details>

<p v-pre>搜索变换 <code>list_tools()</code> 输出时会使用一小组合成工具——搜索工具和调用工具代理——这样LLMs就可以根据需要发现工具，而不是接收完整的目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search transforms replace <code>list_tools()</code> output with a small set of synthetic tools — a search tool and a call-tool proxy — so LLMs can discover tools on demand instead of receiving the full catalog.</p></details>

<p v-pre>所有具体的搜索变换( <code>RegexSearchTransform</code> , <code>BM25SearchTransform</code> 等)都继承了 <code>BaseSearchTransform</code> ，并实施了 <code>_make_search_tool()</code> 和 <code>_search()</code> ，以提供他们的具体搜索策略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All concrete search transforms (<code>RegexSearchTransform</code>, <code>BM25SearchTransform</code>, etc.) inherit from <code>BaseSearchTransform</code> and implement <code>_make_search_tool()</code> and <code>_search()</code> to provide their specific search strategy.</p></details>

<p v-pre>示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example::</p></details>

<p v-pre>从 fastmcp 导入 FastMCP 从 fastmcp.server.transforms.search 导入 RegexSearchTransform</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP from fastmcp.server.transforms.search import RegexSearchTransform</p></details>

<p v-pre>mcp = FastMCP ("服务器").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("Server")</p></details>

<p v-pre>@mcp.tool def add(a: int, b: int) -&gt; int: ...</p>

<p v-pre>@mcp.tool def multiply(x: float, y: float) -&gt; float: ...</p>

<p v-pre>mcp.add_ transform( RegexSearch transform ()) 中共和党人，共和党人</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp.add_transform(RegexSearchTransform())</p></details>

## 函数

### `serialize_tools_for_output_json`

`python`

<pre v-pre><code>serialize_tools_for_output_json(tools: Sequence[Tool]) -&gt; list[dict[str, Any]]</code></pre>

<p v-pre>将工具序列化为与 <code>list_tools</code> 输出相同的dict格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Serialize tools to the same dict format as <code>list_tools</code> output.</p></details>

### `serialize_tools_for_output_markdown`

`python`

<pre v-pre><code>serialize_tools_for_output_markdown(tools: Sequence[Tool]) -&gt; str</code></pre>

<p v-pre>将工具序列化以压缩标记降级，使用~65-70%的代币比JSON少。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Serialize tools to compact markdown, using ~65-70% fewer tokens than JSON.</p></details>

## 类

### `BaseSearchTransform`

<p v-pre>将工具列表替换为搜索界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Replace the tool listing with a search interface.</p></details>

<p v-pre>当此变换活动时， <code>list_tools()</code> 仅返回：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When this transform is active, <code>list_tools()</code> returns only:</p></details>

<p v-pre>* <code>always_visible</code> 所列的任何工具(标定)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Any tools listed in <code>always_visible</code> (pinned).</p></details>

<p v-pre>* 查找匹配查询的工具的搜索工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* A search tool that finds tools matching a query.</p></details>

<p v-pre>*一个执行通过搜索发现的工具的调用工具代理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* A call_tool proxy that executes tools discovered via search.</p></details>

<p v-pre>隐藏工具仍然可以调用—— <code>get_tool()</code> 代表未知的名字下游，所以直接调用和调用工具代理都做了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hidden tools remain callable — <code>get_tool()</code> delegates unknown names downstream, so direct calls and the call-tool proxy both work.</p></details>

<p v-pre>搜索结果尊重全认证管道：中间软件，可见度转换，组件级认证检查都适用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search results respect the full auth pipeline: middleware, visibility transforms, and component-level auth checks all apply.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>max_results</code> :每次搜索返回工具的最大数量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_results</code>: Maximum number of tools returned per search.</p></details>

<p v-pre>- <code>always_visible</code> :与合成搜索/调用工具一起保留在 <code>list_tools</code> 输出中的工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>always_visible</code>: Tool names that stay in the <code>list_tools</code> output alongside the synthetic search/call tools.</p></details>

<p v-pre>- <code>search_tool_name</code> :生成的搜索工具的名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>search_tool_name</code>: Name of the generated search tool.</p></details>

<p v-pre>- <code>call_tool_name</code> :生成的调用工具代理的名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>call_tool_name</code>: Name of the generated call-tool proxy.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `transform_tools`

`python`

<pre v-pre><code>transform_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>将目录替换为绑定+合成搜索/调用工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Replace the catalog with pinned + synthetic search/call tools.</p></details>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, call_next: GetToolNext) -&gt; Tool | None</code></pre>

<p v-pre>截取合成工具名称; 将其他所有文件都委托给他人。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Intercept synthetic tool names; delegate everything else.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
