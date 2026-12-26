---
title: "fastmcp.utilities.async_utils"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.async_utils

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-async_utils.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-async_utils)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Async通用功能公司 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Async utilities for FastMCP.</p></details>

## 函数

### `is_coroutine_function`

`python`

<pre v-pre><code>is_coroutine_function(fn: Any) -&gt; bool</code></pre>

<p v-pre>检查调用是否是曲霉素函数，解开真菌工具。 部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a callable is a coroutine function, unwrapping functools.partial.</p></details>

<p v-pre><code>inspect.iscoroutinefunction</code> 返回 <code>False</code> 对于 <code>functools.partial</code> 对象，在 Python &lt; 3.12 上包一个星团函数。 此帮助者在检查前会解开任何一层 <code>partial</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>inspect.iscoroutinefunction</code> returns <code>False</code> for <code>functools.partial</code> objects wrapping an async function on Python &lt; 3.12. This helper unwraps any layers of <code>partial</code> before checking.</p></details>

### `call_sync_fn_in_threadpool`

`python`

<pre v-pre><code>call_sync_fn_in_threadpool(fn: Callable[..., Any], *args: Any, **kwargs: Any) -&gt; Any</code></pre>

<p v-pre>在线程池中调用同步函数，以避免阻碍事件循环。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call a sync function in a threadpool to avoid blocking the event loop.</p></details>

<p v-pre>使用 nyio.to_thread.run_sync，正确传播上下文vars，使此功能对依赖上下文的函数安全(如依赖性注射)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses anyio.to_thread.run_sync which properly propagates contextvars, making this safe for functions that depend on context (like dependency injection).</p></details>

### `gather`

`python`

<pre v-pre><code>gather(awaitables: Iterable[Awaitable[T]]) -&gt; list[T] | list[T | BaseException]</code></pre>

<p v-pre>运行等待器并返回结果顺序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run awaitables concurrently and return results in order.</p></details>

<p v-pre>使用任意任务组来进行结构化的货币化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses anyio TaskGroup for structured concurrency.</p></details>

<p v-pre><code>awaitables</code> 消耗的懒惰，一次一个，在每件交给任务组之前就已经正确。 拥有动态可等待数的调用者应当通过生成器表达式(例如。 <code>gather(f(x) for x in xs)</code> )而不是列表或列表理解：列表理解在前面每 <code>f(x)</code> 个调用一个 <code>f(x)</code> 个，在此函数甚至开始前创建一批coroutine对象，而生成器表达式只创建每个coroutine，只根据此函数自己的调度循环要求。 这很重要，因为Coroutine的创建和调度可以通过同步信号处理器在任意两个字节码指令之间中断(例如pytest-timeout的SIGALRM基于每一次测试的超时). 如果这发生在一整批皮层的坐落时间不时，它们被默默地抛弃，最终触发了"在垃圾收集者找到它们时，无论什么无关的代码，都从未等待过"的警告。 懒惰消费保留着一个窗口，其中可以存在一个创建但无排程的皮质，尽可能小。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>awaitables</code> is consumed lazily, one item at a time, right before each is handed to the task group. Callers with a dynamic number of awaitables should pass a generator expression (e.g. <code>gather(f(x) for x in xs)</code>) rather than a list or list comprehension: a list comprehension calls every <code>f(x)</code> up front, creating a batch of coroutine objects before this function even starts, whereas a generator expression creates each coroutine only as this function's own scheduling loop asks for it. That matters because coroutine creation and scheduling can be interrupted between any two bytecode instructions by a synchronous signal handler (for example pytest-timeout's SIGALRM-based per-test timeout). If that happens while a whole batch of coroutines is sitting unscheduled, they are silently abandoned and eventually trigger a "coroutine was never awaited" warning attributed to whatever unrelated code happens to be running when the garbage collector gets to them. Lazy consumption keeps the window in which a created-but-unscheduled coroutine can exist as small as possible.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>awaitables</code> :可同时运行的等待者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>awaitables</code>: Iterable of awaitables to run concurrently.</p></details>

<p v-pre>- <code>return_exceptions</code> :如果真，则例外在结果中返回。 如果假，则第一个例外取消所有并加高。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>return_exceptions</code>: If True, exceptions are returned in results. If False, first exception cancels all and raises.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 与可等待输入的顺序相同的结果清单。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of results in the same order as input awaitables.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
