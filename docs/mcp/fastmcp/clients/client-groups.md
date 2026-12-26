---
title: "客户端组"
editLink: false
prev: false
next: false
outline: 2
---

# 客户端组

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/client-groups.mdx) · [中文站对照](https://fastmcp.cn/clients/client-groups)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用客户端组来协调几个客户端 FastMCP ，每个客户端各自在自己的连接上，路由命名空间工具回调拥有它们的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use ClientGroup to coordinate several FastMCP clients, each on its own connection, and route namespaced tool calls back to the server that owns them.</p></details>

**引入版本**　4.0.0

<p v-pre>A <code>ClientGroup</code> 协调几个独立的 FastMCP 客户端，而不将它们组合到代理服务器后面。 每个客户端都保持自己的连接，经谈判的协议版本，能力和处理器。 组员增加了命名空间工具发现，并分别给该工具广告的客户端回调路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>ClientGroup</code> coordinates several independent FastMCP clients without combining them behind a proxy server. Each client keeps its own connection, negotiated protocol version, capabilities, and handlers. The group adds namespaced tool discovery and routes each call back to the client that advertised the tool.</p></details>

<p v-pre>这与直接将多服务器配置传递到 <code>Client</code> 不同。 <code>Client(config)</code> 呈现一个聚合 MCP 端点，因此选择了一个由其代理链共同共享的协议时代。 A <code>ClientGroup</code> 每配置服务器保留一个 MCP 连接，因此遗留和现代服务器可以同时在原生时代运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This differs from passing a multi-server configuration directly to <code>Client</code>. <code>Client(config)</code> presents one aggregate MCP endpoint and therefore selects one protocol era shared by its proxy chain. A <code>ClientGroup</code> retains one MCP connection per configured server, so legacy and modern servers can operate in their native eras at the same time.</p></details>

## 从客户端创建组

<p v-pre>在每个服务器需要自己的处理器、认证或连接设置时，明确构建客户端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Construct the clients explicitly when each server needs its own handlers, authentication, or connection settings:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;import asyncio&#10;&#10;from fastmcp import Client, ClientGroup&#10;&#10;legacy_client = Client(Path("legacy_server.py"), mode="legacy")&#10;modern_client = Client("https://modern.example.com/mcp", mode="auto")&#10;&#10;group = ClientGroup(&#10;    {&#10;        "legacy": legacy_client,&#10;        "modern": modern_client,&#10;    }&#10;)&#10;&#10;&#10;async def main() -&gt; None:&#10;    async with group:&#10;        tools = await group.list_tools()&#10;        print([tool.name for tool in tools])&#10;&#10;        result = await group.call_tool(&#10;            "modern_get_weather",&#10;            {"city": "Chicago"},&#10;        )&#10;        print(result)&#10;&#10;&#10;asyncio.run(main())</code></pre>

<p v-pre>工具名前缀为配置客户端名称。 例如， <code>modern</code> 客户端公开的一个 <code>get_weather</code> 工具就变成了 <code>modern_get_weather</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool names are prefixed with the configured client name. For example, a <code>get_weather</code> tool exposed by the <code>modern</code> client becomes <code>modern_get_weather</code>.</p></details>

<p v-pre>一个拥有单一客户端的组是支持的单独实现命名间隔的方法：其中一个服务器的工具以它所配置的名称呈现，没有其它行为变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A group with a single client is a supported way to get namespacing alone: the one server's tools are presented under its configured name, with no other behavior change.</p></details>

<p v-pre>第一个路由调用将工具目录懒散地装入。 在成功加载后，未知的工具名称会在当地失败，而不是重复针对每个服务器的发现。 调用 <code>list_tools()</code> 明确在服务器动态添加或删除工具时刷新路径——明确调用刷新过任何客户端-侧响应缓存，因此目录反映了现在每个服务器的广告内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The first routed call loads the tool catalog lazily. After a successful load, unknown tool names fail locally rather than repeating discovery against every server. Call <code>list_tools()</code> explicitly to refresh the routes when servers add or remove tools dynamically — the explicit call refreshes past any client-side response cache, so the catalog reflects what every server advertises now.</p></details>

## 将工具绑定到自己的客户端

<p v-pre>工具适配器——将 MCP 工具变成代理框架的可调用器，通常需要的不只是路由调用：会话驱动的输入循环，处理器上下文，截取器必须在拥有工具的连接上运行。 <code>resolve_tool()</code> 返回该路由，因此适配器可以通过组发现，并且仍然将每个生成的工具绑定在它的真实客户端上：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool adapters — code that turns MCP tools into callables for an agent framework — often need more than routed calls: session-driven input loops, handler context, and interceptors must run on the connection that owns the tool. <code>resolve_tool()</code> returns that route, so an adapter can discover through the group and still bind each generated tool to its real client:</p></details>

`python`

<pre v-pre><code>async with group:&#10;    for tool in await group.list_tools():&#10;        route = await group.resolve_tool(tool.name)&#10;        # route.client is the connected FastMCP client for this tool;&#10;        # route.upstream_name is the name the server itself advertises&#10;        register_agent_tool(tool, client=route.client, name=route.upstream_name)</code></pre>

<p v-pre>组集名称，检测碰撞;它从不站在适配器和客户端之间，因此一个单 <code>Client</code> 支持的每件都保持每个工具的工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The group aggregates names and detects collisions; it never stands between the adapter and the client, so everything a single <code>Client</code> supports keeps working per tool.</p></details>

<p v-pre>发现的路线比集团的背景要长 在最后一个退出后， <code>resolve_tool()</code> 和 <code>call_tool()</code> 对于一个已知的工具只需要该工具自己的客户端连接，所以一个绑定其工具在组内的工具的适配器可以在自有客户端的上下文下继续调用它们。 最后一个退出后下一个未知名称重新加载目录，该目录需要每个客户端。 调用 <code>list_tools()</code> 以放弃服务器之后删除的工具的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovered routes outlive the group's context. After the last exit, <code>resolve_tool()</code> and <code>call_tool()</code> for a known tool need only that tool's own client to be connected, so an adapter that bound its tools inside the group can keep calling them under the owning client's context. The next unknown name after the last exit reloads the catalog, which requires every client. Call <code>list_tools()</code> to drop routes for tools a server has since removed.</p></details>

## 列出服务器的技能

**引入版本**　4.2.0

<p v-pre><code>list_skills()</code> 收集了选择加入它的每一个客户端的Swills扩展条目，由服务器名称键入，因为两个服务器可以发布相同的Swills URI. 客户端创建时没有 <code>SkillsClientExtension()</code> ，包括来自 <code>from_config</code> 的客户端，不发布扩展广告的服务器被排除在外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>list_skills()</code> collects Skills extension entries from every client that opted into it, keyed by server name, since two servers can publish the same skill URI. Clients created without <code>SkillsClientExtension()</code>, including those from <code>from_config</code>, and servers that don't advertise the extension are left out.</p></details>

[通过 MCP 分发 Skills](/mcp/fastmcp/servers/skills)

`python`

<pre v-pre><code>from fastmcp import Client, ClientGroup&#10;from fastmcp.skills import SkillsClientExtension&#10;&#10;docs = Client("https://docs.example.com/mcp", extensions=[SkillsClientExtension()])&#10;ops = Client("https://ops.example.com/mcp", extensions=[SkillsClientExtension()])&#10;group = ClientGroup({"docs": docs, "ops": ops})&#10;&#10;async with group:&#10;    for server_name, entries in (await group.list_skills()).items():&#10;        for entry in entries:&#10;            print(server_name, entry.uri)&#10;    deploy = await group.get_skill("ops", "skill://deploy/SKILL.md")</code></pre>

## 从配置创建组

<p v-pre><code>ClientGroup.from_config</code> 每个服务器创建一个客户端，而不是通过代理传递整个配置。 每个条目的 <code>timeout</code> 以毫秒表示适用于该客户端; <code>0</code> 禁用请求超时。 A FastMCP - 特定的 <code>mode</code> 字段可以选择每个服务器的协议行为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ClientGroup.from_config</code> creates one client per server rather than passing the entire configuration through a proxy. Each entry’s <code>timeout</code> applies to that client in milliseconds; <code>0</code> disables the request timeout. A FastMCP-specific <code>mode</code> field can select the protocol behavior for each server:</p></details>

`python`

<pre v-pre><code>from fastmcp import ClientGroup&#10;&#10;config = {&#10;    "mcpServers": {&#10;        "legacy": {&#10;            "command": "python",&#10;            "args": ["legacy_server.py"],&#10;            "mode": "legacy",&#10;        },&#10;        "modern": {&#10;            "url": "https://modern.example.com/mcp",&#10;            "mode": "auto",&#10;        },&#10;    }&#10;}&#10;&#10;group = ClientGroup.from_config(config)</code></pre>

<p v-pre>无 <code>mode</code> 条目使用 <code>default_mode</code> 的论证到 <code>from_config</code> ，即 <code>"auto"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Entries without a <code>mode</code> use the <code>default_mode</code> argument to <code>from_config</code>, which is <code>"auto"</code>.</p></details>

## 明确管理连接

<p v-pre>使用组作为上下文管理器是可选的。 应用程序可以拥有每个客户端连接，并且只能使用该组用于发现和路由：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Using the group as a context manager is optional. Applications can own each client connection and use the group only for discovery and routing:</p></details>

`python`

<pre v-pre><code>async with legacy_client, modern_client:&#10;    tools = await group.list_tools()</code></pre>

<p v-pre>在客户端背景中进入组也是安全的。 FastMCP 客户端上下文被计算为参考，因此离开组不会关闭一个仍然为外文所拥有的连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>It is also safe to enter the group inside a client context. FastMCP client contexts are reference counted, so leaving the group does not close a connection still owned by an outer context.</p></details>

<p v-pre>集团自身背景的重现方式相同( FastMCP 4.0.1 及后). 输入一个已经连接的组，无论是从嵌入的块还是同时完成的任务，都会重新使用现有的连接。 第一个条目连接每个客户端，最后一个退出连接它们，因此已经依赖 <code>Client</code> 安全进入的代码可以持一个 <code>ClientGroup</code> 同样的方式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The group's own context is reentrant in the same way (FastMCP 4.0.1 and later). Entering a group that is already connected, whether from a nested block or a concurrent task, reuses the existing connections. The first entry connects every client and the last exit disconnects them, so code that already relies on <code>Client</code> being safe to enter more than once can hold a <code>ClientGroup</code> the same way:</p></details>

`python`

<pre v-pre><code>async with group:&#10;    async with group:  # reuses the connections opened above&#10;        await group.call_tool("modern_get_weather", {"city": "Chicago"})&#10;    assert modern_client.is_connected()</code></pre>

<p v-pre>该工作组没有增加任何自己的会话处理。 每个客户端都拥有其传输和会话的准确性与它独立时的完全一样，因此一个遗留的状态会话(例如关于SSE或 stdio )由其客户端开放，只要该客户端的上下文是活跃的，无论该组还是调用者都输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The group adds no session handling of its own. Each client owns its transport and session exactly as it does standalone, so a legacy stateful session (for example over SSE or stdio) is held open by its client for as long as that client's context is active, whether the group or the caller entered it.</p></details>

## 相关：SDK会话组

<p v-pre>MCP Python SDK有它自己的聚合原始， <code>ClientSessionGroup</code> ，它集合了原始的 <code>ClientSession</code> 连接。 <code>ClientGroup</code> 存在是因为 FastMCP 客户端携带的会话不止一个：认证，处理器，缓存，结果解析，协议谈判都以 <code>Client</code> 为主直播，通过对每个工具进行广告的客户端进行路由调用，保留了其中每一个完好无损的。 直接使用原始会话时为 SDK 组联系;当服务器已经配置为 FastMCP 客户端时为 <code>ClientGroup</code> 联系。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP Python SDK has its own aggregation primitive, <code>ClientSessionGroup</code>, which pools raw <code>ClientSession</code> connections. <code>ClientGroup</code> exists because FastMCP clients carry more than a session: authentication, handlers, caching, result parsing, and protocol negotiation all live on the <code>Client</code>, and routing calls through the client that advertised each tool keeps every one of those intact. Reach for the SDK's group when working with raw sessions directly; reach for <code>ClientGroup</code> when the servers are already configured as FastMCP clients.</p></details>

[ClientSessionGroup](https://py.sdk.modelcontextprotocol.io/client/session-groups/)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
