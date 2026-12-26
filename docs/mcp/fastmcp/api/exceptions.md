---
title: "fastmcp.exceptions"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.exceptions

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-exceptions.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-exceptions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 的自定义例外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Custom exceptions for FastMCP.</p></details>

## 函数

### `to_mcp_error`

`python`

<pre v-pre><code>to_mcp_error(exc: Exception) -&gt; MCPError</code></pre>

<p v-pre>将一个 FastMCP 例外译为线条格式 <code>MCPError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Translate a FastMCP exception into a wire-format <code>MCPError</code>.</p></details>

<p v-pre>集中维护从 FastMCP 公开异常类型到 MCP 规范定义的 JSON-RPC 错误码之间的映射，错误码从 <code>mcp_types</code> 导入。 请求处理器适配器称此为"手卷式" <code>MCPError(code=..., ...)</code> ，每个调用站点，因此线条代码保持光谱正确，并贯穿资源，提示，工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Central mapping from FastMCP's public exception types to the JSON-RPC error codes defined by the MCP spec (imported from <code>mcp_types</code>). Request-handler adapters call this instead of hand-rolling <code>MCPError(code=..., ...)</code> per call site, so the wire codes stay spec-correct and consistent across resources, prompts, and tools.</p></details>

<p v-pre><code>NotFoundError</code> 和 <code>DisabledError</code> 映射到 <code>INVALID_PARAMS</code> (-32602):每 SEP -2164个请求，命名一个不存在(或已禁用)的组件，是一个无效的参数错误，它与SDK在 <code>mcp.server.mcpserver</code> 中的自 <code>ResourceNotFoundError -&gt; INVALID_PARAMS</code> 映射相匹配。 <code>ValidationError</code> 也是无效的参数错误。 其他一切则会回到 <code>default_code</code> ( <code>INTERNAL_ERROR</code> 默认).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>NotFoundError</code> and <code>DisabledError</code> map to <code>INVALID_PARAMS</code> (-32602): per SEP-2164 a request naming a component that does not exist (or is disabled) is an invalid-params error, which matches the SDK's own <code>ResourceNotFoundError -&gt; INVALID_PARAMS</code> mapping in <code>mcp.server.mcpserver</code>. <code>ValidationError</code> is also an invalid-params error. Everything else falls back to <code>default_code</code> (<code>INTERNAL_ERROR</code> by default).</p></details>

<p v-pre>如果 <code>exc</code> 已经是一个 <code>MCPError</code> ，则返回时不变，所以选择的明确的代码上游存活翻译。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If <code>exc</code> is already an <code>MCPError</code>, it is returned unchanged so an explicit code chosen upstream survives translation.</p></details>

## 类

### `FastMCPError`

<p v-pre>基础错误 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base error for FastMCP.</p></details>

### `ValidationError`

<p v-pre>校验参数或返回值时出错。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Error in validating parameters or return values.</p></details>

### `ResourceError`

<p v-pre>资源操作出错。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Error in resource operations.</p></details>

### `ToolError`

<p v-pre>工具操作出错。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Error in tool operations.</p></details>

### `PromptError`

<p v-pre>快速操作出错。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Error in prompt operations.</p></details>

### `InvalidSignature`

<p v-pre>无效的签名，用于 FastMCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Invalid signature for use with FastMCP.</p></details>

### `ClientError`

<p v-pre>客户端操作出错。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Error in client operations.</p></details>

### `NotFoundError`

<p v-pre>未找到对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Object not found.</p></details>

### `DisabledError`

<p v-pre>对象已禁用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Object is disabled.</p></details>

### `ResourceSecurityError`

<p v-pre>模板化资源参数失败路径安全筛选。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A templated resource parameter failed path-security screening.</p></details>

<p v-pre>子类 <code>NotFoundError</code> ，因此读取的处理器向客户端表面显示一个非叶 <code>INVALID_PARAMS</code> (-32602)"资源未发现"错误——一个转录尝试与一个不存在的资源请求是无法区分的，并且从未透露哪个参数或政策绊倒。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclasses <code>NotFoundError</code> so the read handler surfaces a non-leaky <code>INVALID_PARAMS</code> (-32602) "resource not found" error to the client — a traversal attempt is indistinguishable from a request for a resource that does not exist, and never reveals which parameter or policy tripped.</p></details>

### `AuthorizationError`

<p v-pre>授权检查失败时出错。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Error when authorization check fails.</p></details>

### `InsufficientScopeError`

<p v-pre>授权失败，因为缺少了该符 OAuth 范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization failed because the token is missing required OAuth scopes.</p></details>

<p v-pre>与光线 <code>AuthorizationError</code> 不同，这搭载了调用者必须获得的特定瞄准镜。 然后，组件级范围不足可表示为光谱正确 <code>insufficient_scope</code> 级升级( SEP -2350 / RFC 6750 §3]，准确命名重授权的是什么而不是不透明拒绝。 命名的瞄准镜只是*未实现*的，所以，当调用者重新授权时，现有的一个赠款是累积的而不是替换的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unlike a bare <code>AuthorizationError</code>, this carries the specific scopes the caller must obtain. A component-level scope shortfall can then be signalled as a spec-correct <code>insufficient_scope</code> step-up (SEP-2350 / RFC 6750 §3), naming exactly what to re-authorize for instead of an opaque denial. The named scopes are only the *unmet* ones, so an existing grant is accumulated rather than replaced when the caller re-authorizes.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
