---
title: "fastmcp.server.providers.addressing"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.addressing

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-addressing.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-addressing)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>确定工具散列后端工具的路由和每个工具的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deterministic tool hashing for backend-tool routing and per-tool resources.</p></details>

<p v-pre>每个 FastMCPApp 后端工具都从它的应用名称+工具名称中获得一个确定性的散列。 散列有两个目的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each FastMCPApp backend tool gets a deterministic hash computed from its app name + tool name. The hash serves two purposes:</p></details>

<p v-pre>1. 后端工具路由图。 具有 <code>"app"</code> 可见度的工具可以通过 <code>__&lt;hash&gt;_&lt;local_name&gt;</code> 调用。 调度员解析前缀并拨打 <code>get_tool_by_hash</code> ，该工具查找其存储的散列匹配并应用相同的变换，可见度，以及由工具上市名称作为查询的认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Backend-tool routing. Tools with <code>"app"</code> in their visibility are callable via <code>__&lt;hash&gt;_&lt;local_name&gt;</code>. The dispatcher parses the prefix and calls <code>get_tool_by_hash</code>, which finds the tool whose stored hash matches and applies the same transforms, visibility, and auth as a lookup by the tool's listed name.</p></details>

<p v-pre>2. 遗产 Prefab 渲染器别名。 先前的每台工具的URI <code>ui://prefab/tool/&lt;hash&gt;/renderer.html</code> 仍然可以读取。 新的渲染器资源通过有效配置共享 <code>prefab_synthesis</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Legacy Prefab renderer aliases. Previously advertised per-tool URIs at <code>ui://prefab/tool/&lt;hash&gt;/renderer.html</code> remain readable. New renderer resources are shared by effective configuration in <code>prefab_synthesis</code>.</p></details>

<p v-pre>散列在注册时间从 <code>(app_name, tool_name)</code> 计算——两者都当时知道——并储存在 <code>meta["fastmcp"]["tool_hash"]</code> 中。 确定复制品(同码)和散列物，不需要登记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The hash is computed at registration time from <code>(app_name, tool_name)</code> — both known at that moment — and stored in <code>meta["fastmcp"]["tool_hash"]</code>. Deterministic across replicas (same code → same hash), no registry walk needed.</p></details>

<p v-pre>钥匙是故意公开的 <code>fastmcp</code> 元命名空间内加 <code>_</code> 的前缀键在每个序列边界上被剥离(参见 <code>FastMCPComponent.get_meta</code> )，因为它们具有进程-局部状态，如启用/失效标记。 散列正好相反：中介人为了识别他们正在转发的工具而需要的稳定身份，所以它必须活过电线。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The key is deliberately public. Keys prefixed with <code>_</code> inside the <code>fastmcp</code> meta namespace are stripped at every serialization boundary (see <code>FastMCPComponent.get_meta</code>) because they hold process-local state such as enabled/disabled marks. The hash is the opposite: a stable identity that intermediaries need in order to recognize a tool they are forwarding, so it must survive the wire.</p></details>

## 函数

### `hash_tool`

`python`

<pre v-pre><code>hash_tool(app_name: str, tool_name: str) -&gt; str</code></pre>

<p v-pre>用于应用程序工具的定型六份散列。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deterministic hex hash for a tool in an app.</p></details>

<p v-pre>每份复制品上输入的相同内容都产生相同的输出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Same inputs on every replica produce the same output.</p></details>

### `tool_identity`

`python`

<pre v-pre><code>tool_identity(tool: Tool) -&gt; str | None</code></pre>

<p v-pre>读取工具存储的散列，如果它携带一个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read a tool's stored identity hash, if it carries one.</p></details>

### `is_app_tool_with_identity`

`python`

<pre v-pre><code>is_app_tool_with_identity(tool: Tool, tool_hash: str) -&gt; bool</code></pre>

<p v-pre>一个工具是否带有此身份散列，并且可以通过应用程序调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether a tool carries this identity hash and is callable by apps.</p></details>

### `hashed_backend_name`

`python`

<pre v-pre><code>hashed_backend_name(app_name: str, tool_name: str) -&gt; str</code></pre>

<p v-pre>格式化后端工具的通用名称： <code>__&lt;hash&gt;_&lt;local_name&gt;</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Format the universal name for a backend tool: <code>__&lt;hash&gt;_&lt;local_name&gt;</code>.</p></details>

### `parse_hashed_backend_name`

`python`

<pre v-pre><code>parse_hashed_backend_name(name: str) -&gt; tuple[str, str] | None</code></pre>

<p v-pre>剖析 <code>__&lt;HASH_LENGTH hex&gt;_&lt;rest&gt;</code> ~ <code>(hash, local_tool_name)</code> 或无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse <code>__&lt;HASH_LENGTH hex&gt;_&lt;rest&gt;</code> → <code>(hash, local_tool_name)</code> or None.</p></details>

### `hashed_resource_uri`

`python`

<pre v-pre><code>hashed_resource_uri(app_name: str, tool_name: str) -&gt; str</code></pre>

<p v-pre>人造工具 Prefab 渲染器资源 URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Per-tool Prefab renderer resource URI.</p></details>

### `parse_hashed_resource_uri`

`python`

<pre v-pre><code>parse_hashed_resource_uri(uri: str) -&gt; str | None</code></pre>

<p v-pre>从 Prefab 渲染器 URI 提取散列，或无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract the hash from a Prefab renderer URI, or None.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
