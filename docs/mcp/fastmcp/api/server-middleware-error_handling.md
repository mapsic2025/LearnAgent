---
title: "fastmcp.server.middleware.error_handling"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.error_handling

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-error_handling.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-error_handling)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>处理中端软件以获取一致错误响应和跟踪时出错。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Error handling middleware for consistent error responses and tracking.</p></details>

## 类

### `ErrorHandlingMiddleware`

<p v-pre>提供一致错误处理和记录的中端软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that provides consistent error handling and logging.</p></details>

<p v-pre>抓取例外，适当登录，并转换为正 MCP 错误响应。 并跟踪用于监测的错误模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Catches exceptions, logs them appropriately, and converts them to proper MCP error responses. Also tracks error patterns for monitoring.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_message`

`python`

<pre v-pre><code>on_message(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>处理所有消息的错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handle errors for all messages.</p></details>

#### `get_error_stats`

`python`

<pre v-pre><code>get_error_stats(self) -&gt; dict[str, int]</code></pre>

<p v-pre>获取错误统计以进行监控。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get error statistics for monitoring.</p></details>

<p v-pre>地图封顶为1000条。 超过上限的错误在 <code>&lt;other&gt;</code> 下一并计算。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The map is capped at 1000 entries. Errors that would exceed the cap are counted together under <code>&lt;other&gt;</code>.</p></details>

### `RetryMiddleware`

<p v-pre>执行失败请求自动重试逻辑的中端软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that implements automatic retry logic for failed requests.</p></details>

<p v-pre>重复请求以瞬态错误失败，使用指数反转来避免压倒服务器或外部依赖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retries requests that fail with transient errors, using exponential backoff to avoid overwhelming the server or external dependencies.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_request`

`python`

<pre v-pre><code>on_request(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>执行请求的重试逻辑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Implement retry logic for requests.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
