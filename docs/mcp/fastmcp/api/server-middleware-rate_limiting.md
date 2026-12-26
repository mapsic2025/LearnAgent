---
title: "fastmcp.server.middleware.rate_limiting"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.rate_limiting

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-rate_limiting.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-rate_limiting)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>保护 FastMCP 服务器免受滥用的速率限制中端软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Rate limiting middleware for protecting FastMCP servers from abuse.</p></details>

## 类

### `RateLimitError`

<p v-pre>超过利率限制时出现错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Error raised when rate limit is exceeded.</p></details>

### `TokenBucketRateLimiter`

<p v-pre>执行控制收费的桶</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token bucket implementation for rate limiting.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `consume`

`python`

<pre v-pre><code>consume(self, tokens: int = 1) -&gt; bool</code></pre>

<p v-pre>试着从桶里消耗一些代币</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Try to consume tokens from the bucket.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>tokens</code> :要消费的符号数量</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tokens</code>: Number of tokens to consume</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果有和消耗的纪念品，则属实，否则是虚假的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if tokens were available and consumed, False otherwise</p></details>

### `SlidingWindowRateLimiter`

<p v-pre>滑动窗口速率限制器执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sliding window rate limiter implementation.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `is_allowed`

`python`

<pre v-pre><code>is_allowed(self) -&gt; bool</code></pre>

<p v-pre>检查是否允许请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a request is allowed.</p></details>

### `RateLimitingMiddleware`

<p v-pre>执行速率限制以防止服务器滥用的中件软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that implements rate limiting to prevent server abuse.</p></details>

<p v-pre>默认使用符号桶算法，允许流量暴涨，同时保持可持续的长期速率。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses a token bucket algorithm by default, allowing for burst traffic while maintaining a sustainable long-term rate.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_request`

`python`

<pre v-pre><code>on_request(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>应用限制请求的费率。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Apply rate limiting to requests.</p></details>

### `SlidingWindowRateLimitingMiddleware`

<p v-pre>执行滑动窗口速率限制的中件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that implements sliding window rate limiting.</p></details>

<p v-pre>使用滑动窗口方法，提供更精确的速率限制，但使用更多的内存来跟踪单个请求的时间戳。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses a sliding window approach which provides more precise rate limiting but uses more memory to track individual request timestamps.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_request`

`python`

<pre v-pre><code>on_request(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>应用限制请求的滑动窗口速率。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Apply sliding window rate limiting to requests.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
