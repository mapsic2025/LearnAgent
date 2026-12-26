---
title: "fastmcp.utilities.pagination"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.pagination

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-pagination.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-pagination)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于 MCP 列表操作的加固公用设施。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pagination utilities for MCP list operations.</p></details>

## 函数

### `paginate_sequence`

`python`

<pre v-pre><code>paginate_sequence(items: Sequence[T], cursor: str | None, page_size: int) -&gt; tuple[list[T], str | None]</code></pre>

<p v-pre>放置一系列物品</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Paginate a sequence of items.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>items</code> : 用于扑灭的全序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>items</code>: The full sequence to paginate.</p></details>

<p v-pre>- <code>cursor</code> :来自之前请求的可选光标。 首页无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cursor</code>: Optional cursor from a previous request. None for first page.</p></details>

<p v-pre>- <code>page_size</code> :每页项目的最大数量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>page_size</code>: Maximum number of items per page.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- tuple (page_items, next_cursor).如果不再有页面，下一个_cursor就是无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tuple of (page_items, next_cursor). next_cursor is None if no more pages.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果光标无效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If the cursor is invalid.</p></details>

### `paginate_request`

`python`

<pre v-pre><code>paginate_request(items: Sequence[T], cursor: str | None, page_size: int | None) -&gt; tuple[list[T], str | None]</code></pre>

<p v-pre><code>items</code> 一页用于列表请求，或者当 <code>page_size</code> 是无时全部。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One page of <code>items</code> for a list request, or all of them when <code>page_size</code> is None.</p></details>

<p v-pre>无效光标以 <code>INVALID_PARAMS</code> 提出 <code>MCPError</code> ，因此处理器可以按现在这样让它到达客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An invalid cursor raises an <code>MCPError</code> with <code>INVALID_PARAMS</code>, so a handler can let it reach the client as is.</p></details>

## 类

### `CursorState`

<p v-pre>帕吉尼恩光标状态的内部代表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Internal representation of pagination cursor state.</p></details>

<p v-pre>光标将偏移编码到结果集中。 客户端对每个 MCP spec -他们不应该分析或修改光标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The cursor encodes the offset into the result set. This is opaque to clients per the MCP spec - they should not parse or modify cursors.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `encode`

`python`

<pre v-pre><code>encode(self) -&gt; str</code></pre>

<p v-pre>编码光标状态为不透明字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Encode cursor state to an opaque string.</p></details>

#### `decode`

`python`

<pre v-pre><code>decode(cls, cursor: str) -&gt; CursorState</code></pre>

<p v-pre>从不透明字符串解码光标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decode cursor from an opaque string.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果光标无效或形状不全。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If the cursor is invalid or malformed.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
