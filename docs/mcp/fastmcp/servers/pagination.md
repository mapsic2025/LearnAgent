---
title: "分页"
editLink: false
prev: false
next: false
outline: 2
---

# 分页

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/pagination.mdx) · [中文站对照](https://fastmcp.cn/servers/pagination)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>控制服务器如何将大量组件列表返回客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Control how servers return large lists of components to clients.</p></details>

**引入版本**　3.0.0

<p v-pre>当服务器暴露出许多工具，资源，或提示时，在单一响应中返回全部可能不切实际。 MCP 支持列表操作的 pagination，允许服务器返回可控块的结果，客户端可以递增获取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a server exposes many tools, resources, or prompts, returning them all in a single response can be impractical. MCP supports pagination for list operations, allowing servers to return results in manageable chunks that clients can fetch incrementally.</p></details>

## 服务器配置

<p v-pre>默认情况下， FastMCP 服务器在一次响应中返回所有组件，以进行向后兼容。 要启用 pagination，在创建您的服务器时设置 <code>list_page_size</code> 参数。 此值必须是正整数，并确定所有列表操作中每页返回项目的最大数量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP servers return all components in a single response for backward compatibility. To enable pagination, set the <code>list_page_size</code> parameter when creating your server. This value must be a positive integer and determines the maximum number of items returned per page across all list operations.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;# Enable pagination with 50 items per page&#10;server = FastMCP("ComponentRegistry", list_page_size=50)&#10;&#10;# Register tools (in practice, these might come from a database or config)&#10;@server.tool&#10;def search(query: str) -&gt; str:&#10;    return f"Results for: {query}"&#10;&#10;@server.tool&#10;def analyze(data: str) -&gt; dict:&#10;    return {"status": "analyzed", "data": data}&#10;&#10;# ... many more tools, resources, prompts</code></pre>

<p v-pre><code>list_page_size</code> 配置时， <code>tools/list</code> , <code>resources/list</code> , <code>resources/templates/list</code> , <code>prompts/list</code> 的端点都标注了他们的响应。 每个响应都包含一个 <code>next_cursor</code> 字段，当存在更多结果时，客户端使用这个字段来获取后续的页面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>list_page_size</code> is configured, the <code>tools/list</code>, <code>resources/list</code>, <code>resources/templates/list</code>, and <code>prompts/list</code> endpoints all paginate their responses. Each response includes a <code>next_cursor</code> field when more results exist, which clients use to fetch subsequent pages.</p></details>

### 光标格式

<p v-pre>光标是每 MCP 规范不透明基底64-编码字符串。 客户应当将其作为黑匣子，在请求之间不改变传递方式。 光标将偏移编码为结果集，但这是执行细节，可能会改变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cursors are opaque base64-encoded strings per the MCP specification. Clients should treat them as black boxes, passing them unchanged between requests. The cursor encodes the offset into the result set, but this is an implementation detail that may change.</p></details>

## 客户行为

<p v-pre>FastMCP 客户端透明地处理pagination. 方便方法如 <code>list_tools()</code> , <code>list_resources()</code> , <code>list_resource_templates()</code> , <code>list_prompts()</code> 自动获取所有页面并返回完整列表。 现有的代码继续运作，没有修改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP Client handles pagination transparently. Convenience methods like <code>list_tools()</code>, <code>list_resources()</code>, <code>list_resource_templates()</code>, and <code>list_prompts()</code> automatically fetch all pages and return the complete list. Existing code continues to work without modification.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;async with Client(server) as client:&#10;    # Returns all 200 tools, fetching pages automatically&#10;    tools = await client.list_tools()&#10;    print(f"Total tools: {len(tools)}")  # 200</code></pre>

### 手动铺设

<p v-pre>对于您想要渐进处理结果的情景(记忆约束环境、进度报告或提前终止)，使用带有明确光标处理的 <code>_mcp</code> 变体。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For scenarios where you want to process results incrementally (memory-constrained environments, progress reporting, or early termination), use the <code>_mcp</code> variants with explicit cursor handling.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;async with Client(server) as client:&#10;    # Fetch first page&#10;    result = await client.list_tools_mcp()&#10;    print(f"Page 1: {len(result.tools)} tools")&#10;&#10;    # Continue fetching while more pages exist&#10;    while result.next_cursor:&#10;        result = await client.list_tools_mcp(cursor=result.next_cursor)&#10;        print(f"Next page: {len(result.tools)} tools")</code></pre>

<p v-pre><code>_mcp</code> 方法返回原始 MCP 协议对象，包括项目和下页的 <code>next_cursor</code> 两个对象。 当 <code>next_cursor</code> 是 <code>None</code> 时，你已经到达结果集的结尾。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>_mcp</code> methods return the raw MCP protocol objects, which include both the items and the <code>next_cursor</code> for the next page. When <code>next_cursor</code> is <code>None</code>, you've reached the end of the result set.</p></details>

<p v-pre>所有四个列表操作支持手册 pagination:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All four list operations support manual pagination:</p></details>

<table v-pre><tbody><tr><th>运行</th><th>方便方法</th><th>手动方法</th></tr><tr><td>工具</td><td><code>list_tools()</code></td><td><code>list_tools_mcp(cursor=...)</code></td></tr><tr><td>资源</td><td><code>list_resources()</code></td><td><code>list_resources_mcp(cursor=...)</code></td></tr><tr><td>资源模板</td><td><code>list_resource_templates()</code></td><td><code>list_resource_templates_mcp(cursor=...)</code></td></tr><tr><td>提示模板</td><td><code>list_prompts()</code></td><td><code>list_prompts_mcp(cursor=...)</code></td></tr></tbody></table>

## 何时使用 PGination

<p v-pre>当服务器暴露大量组件时，Pgination 变得很宝贵。 考虑在下列情况下使该议程生效：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pagination becomes valuable when your server exposes a large number of components. Consider enabling it when:</p></details>

<p v-pre>-您的服务器动态生成许多组件(例如，从数据库或文件系统)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Your server dynamically generates many components (e.g., from a database or file system)</p></details>

<p v-pre>- 记忆使用是客户关心的问题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Memory usage is a concern for clients</p></details>

<p v-pre>-你想降低初始反应的延迟</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You want to reduce initial response latency</p></details>

<p v-pre>对于组件数量固定且数量有限的服务器(温度大于100),pagination增加了复杂性，没有有意义的好处。 一个响应中返回所有东西的默认行为对于典型的使用案例来说是简单而高效的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For servers with a fixed, modest number of components (fewer than 100), pagination adds complexity without meaningful benefit. The default behavior of returning everything in one response is simpler and efficient for typical use cases.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
