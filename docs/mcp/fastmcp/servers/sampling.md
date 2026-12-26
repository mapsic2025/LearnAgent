---
title: "采样"
editLink: false
prev: false
next: false
outline: 2
---

# 采样

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/sampling.mdx) · [中文站对照](https://fastmcp.cn/servers/sampling)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从一个 FastMCP 服务器生成文本——直接调用LLM，或要求客户端进行采样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate text from a FastMCP server — by calling an LLM directly, or by asking the client to sample.</p></details>

**引入版本**　2.0.0

**警告**

<p v-pre><code>ctx.sample()</code> 和 <code>ctx.sample_step()</code> 在 FastMCP 4. 中被删除。 现代 MCP 协议给予服务器没有频道来向客户端推送请求，所以这些方法已经没有了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ctx.sample()</code> and <code>ctx.sample_step()</code> were removed in FastMCP 4. The modern MCP protocol gives a server no channel to push a request to its client, so there is nothing left for those methods to do.</p></details>

<p v-pre>要构建一个使用采样的服务器，请保持在 FastMCP 3.x. FastMCP 4，通过直接调用LLM生成，或者在借用其模型时询问调用者的模型就是点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To build a server that uses sampling, stay on FastMCP 3.x. On FastMCP 4, generate by calling an LLM directly, or ask the caller's model when borrowing their model is the point.</p></details>

[FastMCP 3.x](https://gofastmcp.com/v3/servers/sampling)

<p v-pre>一个需要文本生成的工具调用一个模型才能得到，在 FastMCP 4中，调用是普通的 Python :你的服务器持有API密钥，创建一个提供者客户端，等待工具内部完成。 不涉及协议，因此工具对每个客户端的行为都是一样的——包括从未实施过抽样的众多客户。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool that needs text generated calls a model to get it, and in FastMCP 4 that call is ordinary Python: your server holds an API key, creates a provider client, and awaits a completion inside the tool. No protocol is involved, so the tool behaves the same for every client — including the many that never implemented sampling at all.</p></details>

<p v-pre>彼等即问召者。 抽样借到* 打调用者* 模式——他们的提供者，他们的证书，他们的帐单—— 退回客户完成的完成请求，然后交回。 每一次问询都要花一整趟往返费，所以在使用调用者模型时，它就赚取了自己的积蓄，很少有其他的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The alternative is to ask the caller. Sampling borrows *the caller's* model — their provider, their credentials, their bill — by returning a request for a completion that the client fulfils and hands back. Every ask costs a full round trip, so it earns its keep when using the caller's model is the point, and rarely otherwise.</p></details>

## 直接调用 LLM

<p v-pre>在您的服务器环境中持有一个提供者 API 密钥，在模块范围创建客户端后，连接被重复到调用中，并在工具内部生成。 您选择模型，控制提示，看到符号使用，并且可以测试工具，没有附带客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hold a provider API key in your server's environment, create the client once at module scope so connections are reused across calls, and generate inside the tool. You choose the model, control the prompt, see the token usage, and can test the tool with no client attached.</p></details>

`python`

<pre v-pre><code>import anthropic&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Summarizer")&#10;llm = anthropic.AsyncAnthropic()&#10;&#10;&#10;@mcp.tool&#10;async def summarize(text: str) -&gt; str:&#10;    """Summarize a document in two sentences."""&#10;    response = await llm.messages.create(&#10;        model="claude-sonnet-4-5",&#10;        max_tokens=512,&#10;        system="Summarize the user's text in exactly two sentences.",&#10;        messages=[{"role": "user", "content": text}],&#10;    )&#10;    return response.content[0].text</code></pre>

<p v-pre>任何提供者SDK都一样工作——交换客户端和调用，工具签名不变。 因为生成是普通的应用代码，所以围绕它的关注也是普通的：重复，超时，缓存，成本核算都随你所欲，而不是通过协议边界谈判。 连锁几代人的工具连锁不付任何额外第二和第三，在那里询问打调用者将支付每一个全程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Any provider SDK works the same way — swap the client and the call, and the tool signature is unchanged. Because generation is ordinary application code, the concerns around it are ordinary too: retries, timeouts, caching, and cost accounting go wherever you want them rather than being negotiated across a protocol boundary. A tool that chains several generations pays nothing extra for the second and third, where asking the caller would pay a full round trip for each.</p></details>

## 问打来电的模特儿

<p v-pre>一个工具要求通过返回一个 <code>InputRequiredResult</code> 来完成，其 <code>input_requests</code> 地图在您选择的密钥下持有一个 <code>CreateMessageRequest</code> . 结果是正常地完成这一轮。 客户端运行完成，然后重新发布相同的 <code>call_tool</code> ，并附上答案，你的工具从同一密钥下读 <code>ctx.input_responses</code> ——a <code>CreateMessageResult</code> . 由于工具从每轮的顶部运行，因此存在 <code>ctx.input_responses</code> 是两个回合分开的提示： <code>None</code> 在第一调用中，在续作中被居住。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool asks for a completion by returning an <code>InputRequiredResult</code> whose <code>input_requests</code> map holds a <code>CreateMessageRequest</code> under a key you choose. That result completes the round normally. The client runs the completion, then re-issues the same <code>call_tool</code> with the answer attached, and your tool reads it from <code>ctx.input_responses</code> under the same key — a <code>CreateMessageResult</code>. Because the tool runs from the top on every round, the presence of <code>ctx.input_responses</code> is what tells the two rounds apart: <code>None</code> on the first call, populated on the continuation.</p></details>

<p v-pre><code>fastmcp.Client</code> 为你驱动该循环，并从它已经拥有的 <code>sampling_handler</code> 答案，因此一个为握手时代服务器写的客户端不需要额外的线程来满足一个现代工具这样问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp.Client</code> drives that loop for you and answers from the <code>sampling_handler</code> it already has, so a client written for a handshake-era server needs no extra wiring to satisfy a modern tool that asks this way.</p></details>

[大模型采样](/mcp/fastmcp/clients/sampling)

`python`

<pre v-pre><code>from fastmcp import Context, FastMCP&#10;from mcp.types import (&#10;    CreateMessageRequest,&#10;    CreateMessageRequestParams,&#10;    CreateMessageResult,&#10;    InputRequiredResult,&#10;    SamplingMessage,&#10;    TextContent,&#10;)&#10;&#10;mcp = FastMCP("Research")&#10;&#10;&#10;@mcp.tool&#10;async def ask_the_caller(question: str, ctx: Context) -&gt; str | InputRequiredResult:&#10;    """Put a question to the caller's model and report what it answered."""&#10;    responses = ctx.input_responses&#10;    if responses is None:&#10;        return InputRequiredResult(&#10;            result_type="input_required",&#10;            input_requests={&#10;                "answer": CreateMessageRequest(&#10;                    method="sampling/createMessage",&#10;                    params=CreateMessageRequestParams(&#10;                        messages=[&#10;                            SamplingMessage(&#10;                                role="user",&#10;                                content=TextContent(type="text", text=question),&#10;                            )&#10;                        ],&#10;                        max_tokens=100,&#10;                    ),&#10;                )&#10;            },&#10;        )&#10;&#10;    answer = responses["answer"]&#10;    if isinstance(answer, CreateMessageResult) and isinstance(&#10;        answer.content, TextContent&#10;    ):&#10;        return answer.content.text&#10;    return "The client returned no completion."</code></pre>

<p v-pre>返回一个 <code>InputRequiredResult</code> 需要一个 <code>2026-07-28</code> 连接， FastMCP 如果一个老客户端到达工具，则命名时代不匹配;兼容套件在该版本上练习这个路径。 地图可以同时提出若干请求，并混合各种类型——一个抽样请求，一个引申请求或一个根请求，每个答案都归到自己的钥匙下。 以利琴系全程覆盖图案的力学，包括如何将状态带过轮回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returning an <code>InputRequiredResult</code> needs a <code>2026-07-28</code> connection, and FastMCP names the era mismatch if an older client reaches the tool; the conformance suite exercises this route on that version. The map can carry several requests at once and mix kinds — a sampling request beside an elicitation or a roots request — with each answer coming back under its own key. Elicitation covers the mechanics of the pattern in full, including how to carry state across rounds.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

## 被移除的方法

<p v-pre><code>Context</code> 没有 <code>sample()</code> 和 <code>sample_step()</code> ;触摸或者在每个协议时代提高 <code>AttributeError</code> ，而不是只在运行时间对现代客户失败。 <code>FastMCP()</code> 既不接受 <code>sampling_handler=</code> ，也不接受 <code>sampling_handler_behavior=</code> ，命名一个则会引起一个 <code>TypeError</code> ，在迁移时点点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Context</code> has no <code>sample()</code> and no <code>sample_step()</code>; touching either raises <code>AttributeError</code> on every protocol era, rather than failing at runtime only against modern clients. <code>FastMCP()</code> accepts neither <code>sampling_handler=</code> nor <code>sampling_handler_behavior=</code>, and naming one raises a <code>TypeError</code> that points at the migration.</p></details>

<p v-pre>原因是区分 MCP 区分说和问。 一个通知是火与遗忘：服务器发出它并移动，它沿着调用器已经打开的响应流行走，所以任何信息都不必代表服务器进行公开。 这就是为什么日志记录不受任何这种现象的影响—— <code>ctx.info()</code> 其兄弟姐妹在每个时代的中途到达客户。 采样是另一种。 <code>sampling/createMessage</code> 出局，在工具能够继续使用之前，调用者必须回答，这需要服务器能够达到的活的，可地址的连接， <code>2026-07-28</code> 修正删除了服务器启动的请求( SEP - 2322)，因为无状态协议没有这样的内容， 并且单独被贬损的采样作为特征( SEP - 2577].</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The reason is the distinction MCP draws between telling and asking. A notification is fire-and-forget: the server emits it and moves on, and it travels down the response stream the caller already opened, so nothing has to be held open on the server's behalf. That is why logging is untouched by any of this — <code>ctx.info()</code> and its siblings reach the client mid-call on every era. Sampling is the other kind. <code>sampling/createMessage</code> goes out and the caller must answer before the tool can continue, which needs a live, addressable connection the server can reach into, and the <code>2026-07-28</code> revision removed server-initiated requests (SEP-2322) because a stateless protocol has no such thing, and separately deprecated sampling as a feature (SEP-2577).</p></details>

[向客户端发送日志](/mcp/fastmcp/servers/logging) · [SEP-2322](https://modelcontextprotocol.io/specification/2026-07-28/changelog)

<p v-pre>协议被删除的是推力，而不是要求，所以能力以上述形状生存。 保持 <code>ctx.sample()</code> 并存意味着传输一种方法，它的结果是针对一个默认客户——一个谈判现代时代——的——是运行时间的失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>What the protocol removed is the pushing, not the asking, so the capability survives in the shape described above. Keeping <code>ctx.sample()</code> alongside it would mean shipping a method whose outcome against a default client — one that negotiates the modern era — is a runtime failure.</p></details>

**说明**

<p v-pre>FastMCP 3上的服务器仍然有 <code>ctx.sample()</code> 和 <code>ctx.sample_step()</code> ，记录在 FastMCP 3采样指南中。 直到升级，他们不会改变的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Servers on FastMCP 3 still have <code>ctx.sample()</code> and <code>ctx.sample_step()</code>, documented in the FastMCP 3 sampling guide. Nothing changes for them until they upgrade.</p></details>

[FastMCP 3 sampling guide](https://gofastmcp.com/v3/servers/sampling)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
