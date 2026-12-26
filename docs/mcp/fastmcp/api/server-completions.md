---
title: "fastmcp.server.completions"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.completions

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-completions.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-completions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>服务器侧参数补全 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-side argument completion for FastMCP.</p></details>

<p v-pre>完成请求指定一个参考物——一个具体的即时或资源模板——和正在完成的参数，加上已经提供的参数值的上下文。 服务器以候选字符串值进行回答。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A completion request names a reference — a specific prompt or resource template — and the argument being completed, plus a context of the argument values already supplied. The server answers with candidate string values.</p></details>

<p v-pre>FastMCP 将这作为注册在 <code>@mcp.completion</code> 的单一服务器级处理器表面，镜像 MCP SDK自身 <code>completion/complete</code> 形状和 FastMCP 客户端 <code>Client.complete()</code> . 处理器接收到引用，论证，以及可选上下文，并返回其识别的任意引用/辩证对子的候选对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP surfaces this as a single server-level handler registered with <code>@mcp.completion</code>, mirroring the MCP SDK's own <code>completion/complete</code> shape and FastMCP's client-side <code>Client.complete()</code>. The handler receives the reference, the argument, and the optional context, and returns candidates for whichever reference/argument pair it recognizes.</p></details>

## 函数

### `normalize_completion`

`python`

<pre v-pre><code>normalize_completion(result: CompletionValues) -&gt; mcp_types.Completion</code></pre>

<p v-pre>强迫操作器的返回值为电线 <code>Completion</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Coerce a handler's return value into a wire <code>Completion</code>.</p></details>

<p v-pre>返回的 <code>str</code> 被否决：它几乎总是一个错误(其价值会形成一个特征的候选人)，因此它会提高而不是默默地产生令人惊讶的产出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A returned <code>str</code> is rejected: it is almost always a mistake (the value would iterate into one-character candidates), so it raises rather than silently producing surprising output.</p></details>

<p v-pre>MCP 合同封装完成值为100，因此更长的结果会被切换到前100个，并配有 <code>has_more</code> 套——一个返回数千个匹配的处理器发出符合的响应，而不是一个大小过高的，严格的客户拒绝的响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP contract caps a completion at 100 values, so a longer result is truncated to the first 100 with <code>has_more</code> set — a handler that returns thousands of matches emits a conforming response rather than an oversized one that strict clients reject.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
