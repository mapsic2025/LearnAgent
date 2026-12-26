---
title: "fastmcp.experimental.transforms.jev_search"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.experimental.transforms.jev_search

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-experimental-transforms-jev_search.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-experimental-transforms-jev_search)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>工具搜索由TypeSafe的Jev排名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool search ranked by TypeSafe's Jev.</p></details>

<p v-pre>Jev是一个系统一号模型：它不会生成文本。 一个请求携带一个 <code>state</code> 和一个打字问题地图，每个问题都以相同的状态平行判断，每个答案都是相对于调用者定义的选项的概率分布。 这使得它成为工具目录的自然排名：查询是状态，工具名称是选项，概率是排名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Jev is a System One model: it does not generate text. A request carries a <code>state</code> and a map of typed questions, every question is judged against the same state in parallel, and each answer is a probability distribution over options the caller defined. That makes it a natural ranker for a tool catalog: the query is the state, the tool names are the options, and the probabilities are the ranking.</p></details>

<p v-pre>变形沿袭TypeSafe技能-建议烹饪本的形状( https://docs.typesafe.ai/cookbooks/skill_suggestion ):在单行摘要上，一个廉价的宽度过整个目录，然后是一份短名单的近读，其中包含每个工具的完整描述和参数。 近念问二种。 选择决定候选人的合适性，并按顺序排列结果。 每个候选人一个努尔决定*它是否做查询要求的事情，所以查询没有服务是空的，而不会返回最不错的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The transform follows the shape of TypeSafe's skill-suggestion cookbook (https://docs.typesafe.ai/cookbooks/skill_suggestion): a cheap wide pass over the whole catalog on one-line summaries, then a close read of a shortlist with each tool's full description and parameters. The close read asks two kinds of question. A Choice decides *which* candidate fits best and orders the results. One Noul per candidate decides *whether* it does what the query asks at all, so a query nothing serves comes back empty instead of returning the least-wrong tool.</p></details>

## 类

### `SystemOneClient`

<p v-pre><code>typesafe_sdk.AsyncTypeSafeClient</code> 的切片变换使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The slice of <code>typesafe_sdk.AsyncTypeSafeClient</code> the transform uses.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `system_one`

`python`

<pre v-pre><code>system_one(self, state: Any, questions: Any) -&gt; Any</code></pre>

### `JevSearchTransform`

<p v-pre>搜索转换，以TypeSafe的Jev来排序工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search transform that ranks tools with TypeSafe's Jev.</p></details>

<p v-pre>实验：排名参数可能改变。 需要 <code>jev</code> 额外 ( <code>pip install "fastmcp[jev]"</code> ) 和一个 TypeSafe API 密钥，从 <code>TYPESAFE_API_KEY</code> 读取，除非给定 <code>api_key</code> 或 <code>client</code> 。 缺少的密钥是构造错误，而不是第一次搜索时的错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Experimental: the ranking parameters may change. Requires the <code>jev</code> extra (<code>pip install "fastmcp[jev]"</code>) and a TypeSafe API key, read from <code>TYPESAFE_API_KEY</code> unless <code>api_key</code> or <code>client</code> is given. A missing key is an error at construction, not at the first search.</p></details>

<p v-pre>工具描述是模型输入。 写作为自身选择而争吵的描述可以移动排名;变换时只有调用者可以列出的工具排位，这样公开就被目录所持有的所限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool descriptions are model input. A description written to argue for its own selection can move the ranking; the transform only ranks tools the caller could already list, so that exposure is bounded by what the catalog holds.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>model</code> :TypeSafe型号名称。 <code>jev-latest</code> 随发布;调制完毕后，将一个版本的id标注在 <code>fit_threshold</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>model</code>: The TypeSafe model name. <code>jev-latest</code> follows releases; pin a versioned id once you have tuned <code>fit_threshold</code>.</p></details>

<p v-pre>- <code>api_key</code> :TypeSafe API键。 默认为 <code>TYPESAFE_API_KEY</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>api_key</code>: TypeSafe API key. Defaults to <code>TYPESAFE_API_KEY</code>.</p></details>

<p v-pre>- <code>client</code> :一个准备 <code>AsyncTypeSafeClient</code> (或任何带有一个Aync <code>system_one</code> )，用来代替一个建造。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client</code>: A ready <code>AsyncTypeSafeClient</code> (or anything with an async <code>system_one</code>) to use instead of building one.</p></details>

<p v-pre>- <code>timeout</code> :变换建立自己的客户端时，每API尝试秒数。 搜索是一到几个请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout</code>: Seconds per API attempt when the transform builds its own client. A search is one to a few requests.</p></details>

<p v-pre>- <code>shortlist</code> :每个宽通道请求有多少候选人进行前行。 与 <code>close_read=True</code> ，这必须达到 <code>chunk_size</code> 的最多一半，所以每一次宽度的通过都会将所设定的候选人减少有意义的数量。 近读最多可看到 <code>min(3 * shortlist, 255)</code> 候选人。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>shortlist</code>: How many candidates each wide-pass request carries forward. With <code>close_read=True</code>, this must be at most half of <code>chunk_size</code> so every wide pass reduces the candidate set by a meaningful amount. The close read sees at most <code>min(3 * shortlist, 255)</code> candidates.</p></details>

<p v-pre>- <code>fit_threshold</code> :一名候选人的"是否这个工具按请求行事"概率低于这个概率，从结果中被放弃。 拒绝用户的询问</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fit_threshold</code>: A candidate whose "does this tool do what the request asks" probability falls below this is dropped from the results. Tune it against queries from your own users.</p></details>

<p v-pre>- <code>close_read</code> :是否在第二次请求中重新阅读带有完整描述和参数的短名单。 <code>False</code> 问出一个合适的问题，就是在宽的通行证里每个工具，只用摘要，所以一个搜索就是一次往返。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>close_read</code>: Whether to re-read the shortlist with full descriptions and parameters in a second request. <code>False</code> asks the fit question of every tool in the wide pass instead, on summaries only, so a search is a single round trip.</p></details>

<p v-pre>- <code>chunk_size</code> :每个宽度请求的工具。 超过此大小的目录按同时块排列。 最多255，选择限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>chunk_size</code>: Tools per wide-pass request. Catalogs above this size are ranked in concurrent chunks. At most 255, the Choice limit.</p></details>

<p v-pre>- <code>summary_chars</code> :广传中每个工具的描述字符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>summary_chars</code>: Characters of description per tool in the wide pass.</p></details>

<p v-pre>- <code>detail_chars</code> : 近读中每个工具的渲染描述和参数的字符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>detail_chars</code>: Characters of rendered description and parameters per tool in the close read.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
