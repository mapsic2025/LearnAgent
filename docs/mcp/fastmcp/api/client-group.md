---
title: "fastmcp.client.group"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.group

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-group.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-group)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>协调独立的 MCP 客户连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Coordination of independent MCP client connections.</p></details>

## 类

### `ToolRoute`

<p v-pre>公共团体工具名称背后的客户端和上游名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client and upstream name behind a public group tool name.</p></details>

### `ClientGroup`

<p v-pre>协调独立客户端而不引入代理服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Coordinate independent clients without introducing a proxy server.</p></details>

<p v-pre>每个客户端保留自己的传输，会话，能力和协议版本。 组只结合了工具和技能发现以及路线工具调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each client retains its own transport, session, capabilities, and protocol version. The group only combines tool and skill discovery and routes tool calls.</p></details>

<p v-pre>调用者可能自行管理客户端的连接，或者将组作为便利上下文管理器。 组的上下文以相同的方式重排客户端：条目被计算为引用，第一个条目连接每个客户端，最后一个退出则断开它们。 输入一个已经连接的 FastMCP 客户端同样安全，因为客户端上下文被计算在内。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Callers may manage the clients' connections themselves or use the group as a convenience context manager. The group's context is reentrant in the same way a client's is: entries are reference counted, the first entry connects every client, and the last exit disconnects them. Entering an already-connected FastMCP client is likewise safe because client contexts are reference counted.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `clients`

`python`

<pre v-pre><code>clients(self) -&gt; Mapping[str, Client[Any]]</code></pre>

<p v-pre>集团客户端，按服务器名键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The group's clients, keyed by server name.</p></details>

<p v-pre>只读：成员固定在建筑上，因为发现的路线让每个工具的广告客户持有，如果在地图下面互换，就会静静地沉闷。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read-only: membership is fixed at construction, since discovered routes hold the client that advertised each tool and would silently go stale if the mapping were swapped underneath them.</p></details>

#### `from_config`

`python`

<pre v-pre><code>from_config(cls, config: MCPConfig | dict[str, Any]) -&gt; ClientGroup</code></pre>

<p v-pre>为每个配置的服务器创建一个独立的客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create one independent client for each configured server.</p></details>

<p v-pre>服务器条目可能包括一个 FastMCP - 特定的 <code>mode</code> 字段。 它仅适用于该服务器;条目不使用一个 <code>default_mode</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A server entry may include a FastMCP-specific <code>mode</code> field. It applies only to that server; entries without one use <code>default_mode</code>.</p></details>

#### `protocol_versions`

`python`

<pre v-pre><code>protocol_versions(self) -&gt; dict[str, str | None]</code></pre>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self) -&gt; list[mcp_types.Tool]</code></pre>

<p v-pre>列出每个客户端中带有名称的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List tools from every client with namespaced names.</p></details>

<p v-pre>一个明确的调用是该组的目录-更新机制，因此默认为 <code>cache_mode="refresh"</code> :一个客户端响应缓存( SEP -2549)被重新流行而不是服务，路线反映了现在每个服务器广告的内容。 传 <code>cache_mode="use"</code> 允许在服务器提示内呆滞状态可接受时缓存命中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An explicit call is the group's catalog-refresh mechanism, so it defaults to <code>cache_mode="refresh"</code>: a client-side response cache (SEP-2549) is repopulated rather than served, and the routes reflect what every server advertises now. Pass <code>cache_mode="use"</code> to allow cache hits when staleness within the server's hint is acceptable.</p></details>

#### `list_skills`

`python`

<pre v-pre><code>list_skills(self) -&gt; dict[str, list[MCPSkill]]</code></pre>

<p v-pre>列出每个客户商谈技能扩展时的技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List skills from every client that negotiated the Skills extension.</p></details>

<p v-pre>结果由服务器名键入，因为技能URI只在一个服务器内独有。 没有扩展的客户，因为他们没有通过 <code>SkillsClientExtension()</code> 或者他们的服务器没有广告，所以被排除在外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Results are keyed by server name, since skill URIs are only unique within one server. Clients without the extension, because they didn't pass <code>SkillsClientExtension()</code> or their server doesn't advertise it, are left out.</p></details>

#### `get_skill`

`python`

<pre v-pre><code>get_skill(self, server_name: str, uri: str) -&gt; MCPSkill</code></pre>

<p v-pre>从命名的服务器获取一个技能条目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch one skill entry from the named server.</p></details>

#### `read_skill`

`python`

<pre v-pre><code>read_skill(self, server_name: str, uri: str) -&gt; Skill</code></pre>

<p v-pre>从命名服务器读取一个完整的技能;参见 <code>Client.read_skill</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read one whole skill from the named server; see <code>Client.read_skill</code>.</p></details>

#### `resolve_tool`

`python`

<pre v-pre><code>resolve_tool(self, name: str) -&gt; ToolRoute</code></pre>

<p v-pre>解决其客户端和上游身份的公共工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve a public tool name to its client and upstream identity.</p></details>

<p v-pre>已知的路由只需要连接自己的客户端;一个死服务器不会在路由到健康服务器的调用上出现失败。 装入目录(第一个解析度，或刷新后)仍然需要每个客户端，因为发现时会询问所有客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A known route only requires its own client to be connected; one dead server does not couple failures onto calls routed to healthy servers. Loading the catalog (the first resolution, or after a refresh) still requires every client, since discovery queries them all.</p></details>

#### `call_tool_mcp`

`python`

<pre v-pre><code>call_tool_mcp(self, name: str, arguments: dict[str, Any] | None = None) -&gt; mcp_types.CallToolResult</code></pre>

<p v-pre>调用一个命名空间工具并返回其原始 MCP 结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call a namespaced tool and return its raw MCP result.</p></details>

#### `call_tool`

`python`

<pre v-pre><code>call_tool(self, name: str, arguments: dict[str, Any] | None = None) -&gt; CallToolResult</code></pre>

<p v-pre>通过广告客户端调用一个命名空间工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call a namespaced tool through the client that advertised it.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
