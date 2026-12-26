---
title: "fastmcp.client.mixins.skills"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.mixins.skills

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-mixins-skills.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 客户端的技能推广方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Skills-extension methods for the FastMCP client.</p></details>

## 类

### `ClientSkillsMixin`

<p v-pre>Mixin 提供 SEP -2640 技能方法为 <code>Client</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin providing SEP-2640 Skills methods for <code>Client</code>.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_skills_mcp`

`python`

<pre v-pre><code>list_skills_mcp(self: Client) -&gt; ListSkillsResult</code></pre>

<p v-pre>发送一个 <code>skills/list</code> 请求并返回其协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send one <code>skills/list</code> request and return its protocol result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>cursor</code> :从上一个结果中可选的页标光标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cursor</code>: Optional pagination cursor from a previous result.</p></details>

<p v-pre>- <code>cache_mode</code> :为这个调用的反应-缓冲行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior for this call.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 完整的协议结果，包括缓存和页码字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The complete protocol result, including cache and pagination fields.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果客户端断开或技能没有经过商谈。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the client is disconnected or Skills was not negotiated.</p></details>

<p v-pre>- <code>MCPError</code> :如果服务器拒绝请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the server rejects the request.</p></details>

#### `list_skills`

`python`

<pre v-pre><code>list_skills(self: Client, max_pages: int = AUTO_PAGINATION_MAX_PAGES) -&gt; list[MCPSkill]</code></pre>

<p v-pre>检索每页回 <code>skills/list</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retrieve every page returned by <code>skills/list</code>.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>max_pages</code> :在提升前获取的最大页数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_pages</code>: Maximum number of pages to fetch before raising.</p></details>

<p v-pre>- <code>cache_mode</code> :首页反应-缓存行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior for the first page.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 每一个技能条目都通过服务器的页面返回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Every skill entry returned across the server's pages.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果技能没有经过谈判或者达到页数限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If Skills was not negotiated or the page limit is reached.</p></details>

<p v-pre>- <code>MCPError</code> :如果服务器拒绝一个请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the server rejects a request.</p></details>

#### `get_skill_mcp`

`python`

<pre v-pre><code>get_skill_mcp(self: Client, uri: str) -&gt; GetSkillResult</code></pre>

<p v-pre>发送一个 <code>skills/get</code> 请求并返回其协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a <code>skills/get</code> request and return its protocol result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :该技能的URI <code>SKILL.md</code> 资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: URI of the skill's <code>SKILL.md</code> resource.</p></details>

<p v-pre>- <code>cache_mode</code> :为这个调用的反应-缓冲行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior for this call.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 完整的协议结果，包括缓存字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The complete protocol result, including cache fields.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果客户端断开或技能没有经过商谈。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the client is disconnected or Skills was not negotiated.</p></details>

<p v-pre>- <code>MCPError</code> :如果服务器拒绝请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the server rejects the request.</p></details>

#### `list_skill_resources`

`python`

<pre v-pre><code>list_skill_resources(self: Client) -&gt; list[mcp_types.Resource]</code></pre>

<p v-pre>列出服务器发布的技能为 <code>skill://.../SKILL.md</code> 资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List the skills a server publishes as <code>skill://.../SKILL.md</code> resources.</p></details>

<p v-pre>用于服务于技能作为资源但不能通过技能扩展的服务器，如 FastMCP 4.1 及更早。 将返回资源中的 <code>uri</code> 传递到 <code>read_skill()</code> 以获取全部技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this for servers that serve skills as resources but not through the Skills extension, such as FastMCP 4.1 and earlier. Pass a returned resource's <code>uri</code> to <code>read_skill()</code> to fetch the whole skill.</p></details>

<p v-pre>当技能路径重叠时，广告的表单会区分支持 <code>SKILL.md</code> 文件与独立技能。 如果包含的技能清单不存在或无效，则保留条目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When skill paths overlap, advertised manifests distinguish supporting <code>SKILL.md</code> files from independent skills. Entries are kept if their containing skill's manifest is unavailable or invalid.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- <code>SKILL.md</code> 每种技能的资源，按服务器的顺序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The <code>SKILL.md</code> resource of each skill, in the server's order.</p></details>

#### `get_skill`

`python`

<pre v-pre><code>get_skill(self: Client, uri: str) -&gt; MCPSkill</code></pre>

<p v-pre>由它 <code>SKILL.md</code> 资源URI获取一个技能条目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retrieve one skill entry by its <code>SKILL.md</code> resource URI.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :该技能的URI <code>SKILL.md</code> 资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: URI of the skill's <code>SKILL.md</code> resource.</p></details>

<p v-pre>- <code>cache_mode</code> :为这个调用的反应-缓冲行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior for this call.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 服务器回的技巧条目</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The skill entry returned by the server.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果客户端断开或技能没有经过商谈。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the client is disconnected or Skills was not negotiated.</p></details>

<p v-pre>- <code>MCPError</code> :如果服务器拒绝请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the server rejects the request.</p></details>

#### `read_skill`

`python`

<pre v-pre><code>read_skill(self: Client, uri: str) -&gt; Skill</code></pre>

<p v-pre>获取每个技能文件，验证每个文件，并返回一个 <code>Skill</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch every file of a skill, verify each one, and return a <code>Skill</code>.</p></details>

<p v-pre>名单来自 <code>skills/get</code> 技能展期谈判时，或 <code>_manifest</code> 资源 FastMCP 技能提供者在文件旁边服务。 每个文件都必须符合大小，SHA-256则将承诺的列表进行消化。 当扩展项可用时，解析的前题也必须与该项相符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The manifest comes from <code>skills/get</code> when the Skills extension was negotiated, and otherwise from the <code>_manifest</code> resource that FastMCP skill providers serve next to the files. Every file must match the size and SHA-256 digest the manifest promised. When an extension entry is available, the parsed frontmatter must also match that entry.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :该技能的URI <code>SKILL.md</code> 资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: URI of the skill's <code>SKILL.md</code> resource.</p></details>

<p v-pre>- <code>cache_mode</code> :为 <code>skills/get</code> 请求的响应-缓存行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior for the <code>skills/get</code> request.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 技巧，每个文件的字节</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The skill, with the exact bytes of every file.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果客户端断开。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the client is disconnected.</p></details>

<p v-pre>- <code>ValueError</code> :如果该清单无法使用，则文件与它不符，或者文件不能形成有效的技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If the manifest is unusable, a file does not match it, or the files do not form a valid skill.</p></details>

<p v-pre>- <code>MCPError</code> :如果服务器拒绝一个请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the server rejects a request.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
