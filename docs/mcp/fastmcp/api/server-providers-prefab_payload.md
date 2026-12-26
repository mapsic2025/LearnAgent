---
title: "fastmcp.server.providers.prefab_payload"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.prefab_payload

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-prefab_payload.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-prefab_payload)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Prefab UI载荷中晚期输入的工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Late-bound tool names in Prefab UI payloads.</p></details>

<p v-pre>输入工具的调用中，将一个预发UI序列化，深度为服务器的构成。 此时，没有人知道后端工具将是什么*在载荷到达主机时称为*:上面的每一个层都可能重新命名它们，最外层的名字是客户端唯一可以实际引用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Prefab UI is serialized during the entry tool's call, deep inside whatever composition the server happens to have. At that moment nothing knows what the backend tools will be *called* by the time the payload reaches a host: every layer above may rename them, and the outermost layer's names are the only ones a client can actually invoke.</p></details>

<p v-pre>因此载荷留下了以身份为对象的应用程序—— <code>__&lt;hash&gt;_&lt;local_name&gt;</code> ，在各地都稳定——每个 FastMCP 服务器在离开时将这些引用重写到它列出的工具为的任意。 服务器重写内在最先，所以边缘写得最后，获胜。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>So the payload leaves the app addressed by identity — <code>__&lt;hash&gt;_&lt;local_name&gt;</code>, stable everywhere — and every FastMCP server rewrites those references on the way out to whatever it lists that tool as. Servers rewrite innermost-first, so the edge writes last and wins.</p></details>

<p v-pre>重写一个已设置的名称会破坏下层上方的标识，因此载荷在 <code>_meta.fastmcp.toolNames</code> 下携带一个名对名地图。 每层通过地图解析并更新。 动作对象保持精确的形状 <code>prefab_ui</code> 定义——只有 <code>tool</code> 的值改变，并且只到另一个有效的工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Rewriting a name in place would destroy the identity for the next layer up, so the payload carries a name-to-identity map under <code>_meta.fastmcp.toolNames</code>. Each layer resolves through the map and updates it. The action objects keep the exact shape <code>prefab_ui</code> defines — only the value of <code>tool</code> changes, and only ever to another valid tool name.</p></details>

<p v-pre>渲染器已经读了 <code>_meta</code> ，并忽略了他们不认识的密钥，因此这不需要渲染器更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Renderers read <code>_meta</code> already and ignore keys they don't recognize, so this needs no renderer change.</p></details>

## 函数

### `payload_has_identities`

`python`

<pre v-pre><code>payload_has_identities(payload: Any) -&gt; bool</code></pre>

<p v-pre>廉价的安全：这个载荷是否携带工具参考值值得改写?.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cheap guard: does this payload carry tool references worth rewriting?</p></details>

<p v-pre>运行在每一个工具结果上，所以它不能走树。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Runs on every tool result, so it must not walk the tree.</p></details>

### `annotate_payload_identities`

`python`

<pre v-pre><code>annotate_payload_identities(payload: dict[str, Any]) -&gt; dict[str, Any]</code></pre>

<p v-pre>将每个参考物的身份证形式记录在序列中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Record the identity-addressed form of each reference, at serialization.</p></details>

<p v-pre>参考文献起自 <code>__&lt;hash&gt;_&lt;local_name&gt;</code> ，因此地图开始作为自我的身份地图。 一旦一个后层重写一个名称，这是唯一剩下的路由返回：它既携带任何服务器可以返回的参考点和地址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>References start out as <code>__&lt;hash&gt;_&lt;local_name&gt;</code>, so the map begins as an identity map to itself. Once a later layer rewrites a name, this is the only remaining route back: it carries both what the reference points at and the address any server can fall back to.</p></details>

### `rewrite_payload_tool_names`

`python`

<pre v-pre><code>rewrite_payload_tool_names(payload: Any, resolve: IdentityResolver) -&gt; Any</code></pre>

<p v-pre>重写载荷工具的参考文献以显示服务器的本名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Re-address a payload's tool references to this server's own names.</p></details>

<p v-pre>变换就位并返回载荷。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mutates in place and returns the payload.</p></details>

<p v-pre>此服务器无法解决的引用会被恢复到其身份地址形式，而不是原样保留。 留下它会拖住一个内置服务器选择的任何名称——这个名称是正确的，在这里毫无意义——而与身份表不同，一个被困的名字没有回路。 恢复使参考物可以由调度器或任何服务器以更好的视图进一步解决。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A reference this server cannot resolve is restored to its identity-addressed form rather than left as-is. Leaving it would strand whatever name an inner server chose — a name that is correct there and meaningless here — and, unlike the identity form, a stranded name has no route back. Restoring keeps the reference resolvable by the dispatcher, or by any server further out with a better view.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
