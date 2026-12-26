---
title: "参数补全"
editLink: false
prev: false
next: false
outline: 2
---

# 参数补全

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/completions.mdx) · [中文站对照](https://fastmcp.cn/servers/completions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>作为用户类型，建议快速参数和资源模板参数的值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Suggest values for prompt arguments and resource template parameters as the user types.</p></details>

**引入版本**　4.0.0

<p v-pre>参数补全让服务器在用户填写一个即时参数或资源模板参数时提出值。 随着用户的打字，客户端发送一个 <code>completion/complete</code> 请求，命名了即时或模板，参数正在完成，以及到目前为止的部分值。 服务器以候选字符串进行回答，客户端作为自动完成建议提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Argument completion lets a server suggest values while a user fills in a prompt argument or a resource template parameter. As the user types, the client sends a <code>completion/complete</code> request naming the prompt or template, the argument being completed, and the partial value so far. The server answers with candidate strings, which the client offers as autocomplete suggestions.</p></details>

<p v-pre>这是功能的服务器侧面。 一个客户端请求用 <code>Client.complete()</code> 完成;此页面涵盖服务器如何回答。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the server side of the feature. A client requests completions with <code>Client.complete()</code>; this page covers how a server answers.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

## 注册一个完成处理器

<p v-pre>服务器有一个单完成处理器，注册在 <code>@mcp.completion</code> 的装饰器上。 处理器接收每一个完成请求，并交换正在完成的参考和论证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A server has a single completion handler, registered with the <code>@mcp.completion</code> decorator. The handler receives every completion request and switches on which reference and argument is being completed.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp.types import PromptReference&#10;&#10;mcp = FastMCP("Completion Server")&#10;&#10;&#10;@mcp.prompt&#10;def write_poem(theme: str) -&gt; str:&#10;    return f"Write a poem about {theme}"&#10;&#10;&#10;@mcp.completion&#10;def complete(ref, argument, context):&#10;    if isinstance(ref, PromptReference) and ref.name == "write_poem":&#10;        if argument.name == "theme":&#10;            options = ["nature", "love", "adventure"]&#10;            return [o for o in options if o.startswith(argument.value)]&#10;    return None</code></pre>

<p v-pre>处理器有三种值：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The handler is called with three values:</p></details>

<p v-pre>- <code>ref</code> :正在完成的哪个组件——一个 <code>PromptReference</code> (携带快件 <code>name</code> )或一个 <code>ResourceTemplateReference</code> (携带模板 <code>uri</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ref</code>: which component is being completed — a <code>PromptReference</code> (carrying the prompt <code>name</code>) or a <code>ResourceTemplateReference</code> (carrying the template <code>uri</code>).</p></details>

<p v-pre>- <code>argument</code> :a <code>CompletionArgument</code> 带有论证 <code>name</code> 和部分 <code>value</code> 键入至今。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>argument</code>: a <code>CompletionArgument</code> with the argument <code>name</code> and the partial <code>value</code> typed so far.</p></details>

<p v-pre>- <code>context</code> :一个带有用户已经提供的参数值的可选 <code>CompletionContext</code> (参见使用已经提供的参数).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>context</code>: an optional <code>CompletionContext</code> carrying the values of arguments the user has already supplied (see Using already-supplied arguments).</p></details>

<p v-pre>过滤您的候选人反对 <code>argument.value</code> ，所以建议与用户类型一样缩小。 返回 <code>None</code> 意味着"我对这个引用和论证没有建议"——客户端收到一个空列表，这是服务器所不承认的引用的正确答案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Filter your candidates against <code>argument.value</code> so the suggestions narrow as the user types. Returning <code>None</code> means "I have no suggestions for this reference and argument" — the client receives an empty list, which is the correct answer for a reference the server does not recognize.</p></details>

**提示**

<p v-pre>注册完成处理器，宣布服务器在握手时完成的能力。 没有处理器的服务器不会发布该能力广告，在调用前检查能力的客户端会完全跳过完成请求。 这在握手和现代协议时代都一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Registering a completion handler declares the server's completions capability during the handshake. A server with no handler does not advertise the capability, and a client that checks capabilities before calling will skip completion requests entirely. This works the same way on both the handshake and modern protocol eras.</p></details>

## 完成资源模板参数

<p v-pre>同一处理器对资源模板参数的完成进行回答。 A <code>ResourceTemplateReference</code> 以其URI模板识别模板， <code>argument.name</code> 是正在完成的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The same handler answers completion for resource template parameters. A <code>ResourceTemplateReference</code> identifies the template by its URI template, and <code>argument.name</code> is the parameter being completed.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp.types import ResourceTemplateReference&#10;&#10;mcp = FastMCP("Completion Server")&#10;&#10;REPOS = ["fastmcp", "prefect", "marvin"]&#10;&#10;&#10;@mcp.resource("github://{owner}/{repo}")&#10;def repo_readme(owner: str, repo: str) -&gt; str:&#10;    return f"README for {owner}/{repo}"&#10;&#10;&#10;@mcp.completion&#10;def complete(ref, argument, context):&#10;    if isinstance(ref, ResourceTemplateReference):&#10;        if ref.uri == "github://{owner}/{repo}" and argument.name == "repo":&#10;            return [r for r in REPOS if r.startswith(argument.value)]&#10;    return None</code></pre>

<p v-pre>因为每个即时和模板都有一个处理器回答，一个服务器首先在 <code>ref</code> 上完成几个组件分支，然后在 <code>argument.name</code> 上完成。 通过引用来分组分支，使处理器随着生长而保持可读性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because a single handler answers for every prompt and template, a server that completes several components branches on <code>ref</code> first, then on <code>argument.name</code>. Grouping the branches by reference keeps the handler readable as it grows.</p></details>

## 使用已提供参数

<p v-pre>补全往往取决于用户已经输入的值。 例如，寄存器建议取决于选择了哪一个所有者。 客户端在完成语境中发送那些解析的值，处理者从 <code>context.arguments</code> 读取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Completions often depend on values the user has already entered. A repository suggestion, for example, depends on which owner was chosen. The client sends those resolved values in the completion context, and the handler reads them from <code>context.arguments</code>.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp.types import ResourceTemplateReference&#10;&#10;mcp = FastMCP("Completion Server")&#10;&#10;REPOS_BY_OWNER = {&#10;    "prefecthq": ["fastmcp", "prefect", "marvin"],&#10;    "python": ["cpython", "mypy"],&#10;}&#10;&#10;&#10;@mcp.resource("github://{owner}/{repo}")&#10;def repo_readme(owner: str, repo: str) -&gt; str:&#10;    return f"README for {owner}/{repo}"&#10;&#10;&#10;@mcp.completion&#10;def complete(ref, argument, context):&#10;    if isinstance(ref, ResourceTemplateReference) and argument.name == "repo":&#10;        owner = context.arguments.get("owner") if context and context.arguments else None&#10;        repos = REPOS_BY_OWNER.get(owner or "", [])&#10;        return [r for r in repos if r.startswith(argument.value)]&#10;    return None</code></pre>

<p v-pre>在此， <code>repo</code> 的建议范围为已经选中的用户 <code>owner</code> . 上下文只存在至少一个论点得到解决后，所以警惕 <code>context</code> 是 <code>None</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here the suggestions for <code>repo</code> are scoped to the <code>owner</code> the user already selected. The context is only present once at least one argument has been resolved, so guard against <code>context</code> being <code>None</code>.</p></details>

## 返回结果

<p v-pre>处理者可以退回以下三样东西：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A handler may return any of three things:</p></details>

<p v-pre>- 字符串列表——最简单的形式，自动包在完成响应中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A list of strings — the simplest form, wrapped into a completion response automatically.</p></details>

<p v-pre>- <code>None</code> — 被作为空补全处理，对于处理者不承认的参考和论据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>None</code> — treated as an empty completion, for references and arguments the handler does not recognize.</p></details>

<p v-pre>- A <code>Completion</code> 对象——当您想要在数值的同时包含页标提示时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A <code>Completion</code> object — when you want to include pagination hints alongside the values.</p></details>

<p v-pre>返回赤弦升 <code>TypeError</code> ;将单项候选人包入名单。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returning a bare string raises <code>TypeError</code>; wrap a single candidate in a list.</p></details>

<p v-pre>MCP 协议封顶单个响应值100. FastMCP 将一个更长的列表切换到它的首个100个值，并设置 <code>total</code> 到满数和 <code>has_more</code> 到 <code>True</code> ，因此返回每场比赛都是安全的。 返回 a <code>Completion</code> 自己，当您只获取了结果集的一部分并知道真实的总数时，所以客户端仍然可以显示列表是部分的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP protocol caps a single response at 100 values. FastMCP truncates a longer list to its first 100 values and sets <code>total</code> to the full count and <code>has_more</code> to <code>True</code>, so returning every match is safe. Return a <code>Completion</code> yourself when you only fetched part of the result set and know the real total, so the client can still show that the list is partial.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp.types import Completion, PromptReference&#10;&#10;mcp = FastMCP("Completion Server")&#10;&#10;ALL_CITIES = ["Paris", "Prague", "Portland", "Phoenix", "Perth"]&#10;&#10;&#10;@mcp.prompt&#10;def pick_city(city: str) -&gt; str:&#10;    return f"Tell me about {city}"&#10;&#10;&#10;def search_cities(prefix: str, limit: int) -&gt; tuple[list[str], int]:&#10;    # A real lookup would query a database for one page and a count.&#10;    matches = [c for c in ALL_CITIES if c.startswith(prefix)]&#10;    return matches[:limit], len(matches)&#10;&#10;&#10;@mcp.completion&#10;def complete(ref, argument, context):&#10;    if isinstance(ref, PromptReference) and argument.name == "city":&#10;        page, total = search_cities(argument.value, limit=100)&#10;        return Completion(&#10;            values=page,&#10;            total=total,&#10;            has_more=total &gt; len(page),&#10;        )&#10;    return None</code></pre>

## 访问请求的上下文

<p v-pre>一个完成处理器可能同步或async，它可以通过 FastMCP 的依赖功能达到主动请求，就像任何处理器一样。 使用 <code>get_context()</code> 来访问会话信息，认证，或服务器状态，同时计算建议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A completion handler may be sync or async, and it can reach the active request through FastMCP's dependency functions the same way any handler does. Use <code>get_context()</code> to access session information, authentication, or server state while computing suggestions.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.dependencies import get_context&#10;from mcp.types import PromptReference&#10;&#10;mcp = FastMCP("Completion Server")&#10;&#10;&#10;@mcp.completion&#10;async def complete(ref, argument, context):&#10;    ctx = get_context()&#10;    await ctx.debug(f"Completing {argument.name!r} for {ref}")&#10;    ...</code></pre>

## 授权

<p v-pre>完成运行在服务器连接级认证之后：一个未经认证的客户端从未到达处理器。 但它独立于每个组件 <code>auth=</code> ，虽然。 FastMCP 无法解决引用的即时或资源模板，因此一个完成请求不会被该组件的可见度过滤，其方式是 <code>prompts/get</code> ，或者读取的资源是——任何引用客户名的单个处理器答案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Completion runs behind the server's connection-level authentication: an unauthenticated client never reaches the handler. It is independent of per-component <code>auth=</code>, though. FastMCP does not resolve the referenced prompt or resource template, so a completion request is not filtered by that component's visibility the way <code>prompts/get</code> or a resource read is — the single handler answers for whatever reference the client names.</p></details>

<p v-pre>一个完成响应只包含一个参数的候选字符串，从不包含组件内容或计划，因此这并不能单独暴露一个隐藏组件。 如果处理者计算出自己应该受限制的候选人——匹配隐藏在未经授权的来电者身上的提示，比如说——检查处理者内部的认证上下文(通过 <code>get_context()</code> )，并在不允许来电者时返回 <code>None</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A completion response carries only candidate strings for one argument, never component content or schema, so this exposes nothing about a hidden component on its own. If a handler computes candidates that should themselves be restricted — matching a prompt hidden from unauthorized callers, say — check the auth context inside the handler (via <code>get_context()</code>) and return <code>None</code> when the caller is not permitted.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
