---
title: "fastmcp.client.transports.config"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.transports.config

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-transports-config.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-transports-config)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.client.transports.config 模块的参考文献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.transports.config module.</p></details>

## 类

### `MCPConfigTransport`

<p v-pre>连接到一个或一个以上 MCP 服务器的传输，定义在 MCPConfig 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport for connecting to one or more MCP servers defined in an MCPConfig.</p></details>

<p v-pre>这种传输为多个 MCP 服务器提供了统一的接口，定义在一个MCPConfig对象或字典中，匹配MCPConfig schema. 报告支持两种关键设想：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This transport provides a unified interface to multiple MCP servers defined in an MCPConfig object or dictionary matching the MCPConfig schema. It supports two key scenarios:</p></details>

<p v-pre>1. 如果MCCONfig包含一个服务器，它就会产生直接传输到该服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. If the MCPConfig contains exactly one server, it creates a direct transport to that server.</p></details>

<p v-pre>2. 如果MCPConfig包含多个服务器，它通过将所有服务器安装在单个 FastMCP 实例上来创建复合客户端，默认情况下每个服务器的名称作为它的加挂前缀。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. If the MCPConfig contains multiple servers, it creates a composite client by mounting all servers on a single FastMCP instance, with each server's name, by default, used as its mounting prefix.</p></details>

<p v-pre>在多服务器的情况下，工具可以使用前缀模式 <code>&#123;server_name&#125;_&#123;tool_name&#125;</code> ，资源可以使用模式 <code>protocol://&#123;server_name&#125;/path/to/resource</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In the multiserver case, tools are accessible with the prefix pattern <code>&#123;server_name&#125;_&#123;tool_name&#125;</code> and resources with the pattern <code>protocol://&#123;server_name&#125;/path/to/resource</code>.</p></details>

<p v-pre>这对创建需要通过单一接口与多个专业 MCP 服务器交互的客户端特别有用，简化了客户端代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is particularly useful for creating clients that need to interact with multiple specialized MCP servers through a single interface, simplifying client code.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;# Create a config with multiple servers&#10;config = {&#10;    "mcpServers": {&#10;        "weather": {&#10;            "url": "https://weather-api.example.com/mcp",&#10;            "transport": "http"&#10;        },&#10;        "calendar": {&#10;            "url": "https://calendar-api.example.com/mcp",&#10;            "transport": "http"&#10;        }&#10;    }&#10;}&#10;&#10;# Create a client with the config&#10;client = Client(config)&#10;&#10;async with client:&#10;    # Access tools with prefixes&#10;    weather = await client.call_tool("weather_get_forecast", {"city": "London"})&#10;    events = await client.call_tool("calendar_list_events", {"date": "2023-06-01"})&#10;&#10;    # Access resources with prefixed URIs&#10;    icons = await client.read_resource("weather://weather/icons/sunny")</code></pre>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `legacy_only`

`python`

<pre v-pre><code>legacy_only(self) -&gt; bool</code></pre>

<p v-pre>连接的复合体是否解决了遗留的协议时代。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether the connected composite resolved to the legacy protocol era.</p></details>

<p v-pre>单服务器配置代表直接到基础传输(没有代理)，因此继承了传输的时代能力。 多服务器配置在连接其后端时解决了这个值：全现代后端离开复合现代能力，而任何遗留后端都会将每条腿移动到握手时代。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A single-server config delegates directly to the underlying transport (no proxy), so it inherits that transport's era capability. A multi-server config resolves this value while connecting its backends: all-modern backends leave the composite modern-capable, while any legacy backend moves every leg to the handshake era.</p></details>

#### `get_session_id`

`python`

<pre v-pre><code>get_session_id(self) -&gt; str | None</code></pre>

<p v-pre>返回单个服务器的会话ID; 复合件没有。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the single server's session ID; a composite has none.</p></details>

#### `connect_session`

`python`

<pre v-pre><code>connect_session(self, **session_kwargs: Unpack[SessionKwargs]) -&gt; AsyncGenerator[ClientSession, None]</code></pre>

#### `close`

`python`

<pre v-pre><code>close(self)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
