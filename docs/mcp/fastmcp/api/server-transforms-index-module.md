---
title: "fastmcp.server.transforms"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-__init__.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-__init__)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>组件转换的变换系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform system for component transformations.</p></details>

<p v-pre>变形器修改组件(工具，资源，提示). List操作使用纯函数模式，其中变换接收序列并返回变换序列。 获取操作使用带有 <code>call_next</code> 的中间软件模式来链路查找。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transforms modify components (tools, resources, prompts). List operations use a pure function pattern where transforms receive sequences and return transformed sequences. Get operations use a middleware pattern with <code>call_next</code> to chain lookups.</p></details>

<p v-pre>与中件(在请求中运行)不同，变换被系统观测到的任务注册，标记过滤，以及组件内移。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unlike middleware (which operates on requests), transforms are observable by the system for task registration, tag filtering, and component introspection.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms import Namespace&#10;&#10;server = FastMCP("Server")&#10;mount = server.mount(other_server)&#10;mount.add_transform(Namespace("api"))  # Tools become api_toolname</code></pre>

## 类

### `GetToolNext`

<p v-pre>获取工具调用下一个函数的协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for get_tool call_next functions.</p></details>

### `GetResourceNext`

<p v-pre>用于获取_资源调用_ next 函数的协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for get_resource call_next functions.</p></details>

### `GetResourceTemplateNext`

<p v-pre>获取_资源_template call_ next 函数的协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for get_resource_template call_next functions.</p></details>

### `GetPromptNext`

<p v-pre>获取_ 即时调用_ 下一步函数的协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for get_prompt call_next functions.</p></details>

### `Transform`

<p v-pre>组件转换的基础类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for component transformations.</p></details>

<p v-pre>List操作使用纯函数模式：变换接收序列和返回变换序列。 获取操作使用带有 <code>call_next</code> 的中间软件模式来链路查找。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List operations use a pure function pattern: transforms receive sequences and return transformed sequences. Get operations use a middleware pattern with <code>call_next</code> to chain lookups.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>列出已应用的转换工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List tools with transformation applied.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>tools</code> :变形工具的序列。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tools</code>: Sequence of tools to transform.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 变形工具序列</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transformed sequence of tools.</p></details>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, call_next: GetToolNext) -&gt; Tool | None</code></pre>

<p v-pre>获得名具具具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a tool by name.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :请求的工具名称(可能转换).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The requested tool name (may be transformed).</p></details>

<p v-pre>- <code>call_next</code> :可调用从下游获得工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>call_next</code>: Callable to get tool from downstream.</p></details>

<p v-pre>- <code>version</code> :可选版本过滤器应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Optional version filter to apply.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 找到工具了，没有其他的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The tool if found, None otherwise.</p></details>

#### `list_resources`

`python`

<pre v-pre><code>list_resources(self, resources: Sequence[Resource]) -&gt; Sequence[Resource]</code></pre>

<p v-pre>列出应用了变换的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List resources with transformation applied.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>resources</code> :资源转换的顺序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>resources</code>: Sequence of resources to transform.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 资源变化序列。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transformed sequence of resources.</p></details>

#### `get_resource`

`python`

<pre v-pre><code>get_resource(self, uri: str, call_next: GetResourceNext) -&gt; Resource | None</code></pre>

<p v-pre>获取资源由 URI 获取资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a resource by URI.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :请求的资源URI(可能转换).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The requested resource URI (may be transformed).</p></details>

<p v-pre>- <code>call_next</code> :可调用，从下游获取资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>call_next</code>: Callable to get resource from downstream.</p></details>

<p v-pre>- <code>version</code> :可选版本过滤器应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Optional version filter to apply.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到资源，没有其他的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The resource if found, None otherwise.</p></details>

#### `list_resource_templates`

`python`

<pre v-pre><code>list_resource_templates(self, templates: Sequence[ResourceTemplate]) -&gt; Sequence[ResourceTemplate]</code></pre>

<p v-pre>列出应用了变换的资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List resource templates with transformation applied.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>templates</code> :资源模板的变换顺序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>templates</code>: Sequence of resource templates to transform.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 资源模板的变换序列。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transformed sequence of resource templates.</p></details>

#### `get_resource_template`

`python`

<pre v-pre><code>get_resource_template(self, uri: str, call_next: GetResourceTemplateNext) -&gt; ResourceTemplate | None</code></pre>

<p v-pre>由 URI 获取资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a resource template by URI.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :请求的模板URI(可能转换).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The requested template URI (may be transformed).</p></details>

<p v-pre>- <code>call_next</code> :可调用从下游获得模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>call_next</code>: Callable to get template from downstream.</p></details>

<p v-pre>- <code>version</code> :可选版本过滤器应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Optional version filter to apply.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到资源模板，无其它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The resource template if found, None otherwise.</p></details>

#### `list_prompts`

`python`

<pre v-pre><code>list_prompts(self, prompts: Sequence[Prompt]) -&gt; Sequence[Prompt]</code></pre>

<p v-pre>列出带有转换的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List prompts with transformation applied.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>prompts</code> :催化变形的顺序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>prompts</code>: Sequence of prompts to transform.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 变形的提示序列</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transformed sequence of prompts.</p></details>

#### `get_prompt`

`python`

<pre v-pre><code>get_prompt(self, name: str, call_next: GetPromptNext) -&gt; Prompt | None</code></pre>

<p v-pre>得到一个提示的名字。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a prompt by name.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :请求的即时名称(可能转换).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The requested prompt name (may be transformed).</p></details>

<p v-pre>- <code>call_next</code> :可调用从下游得到的快速。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>call_next</code>: Callable to get prompt from downstream.</p></details>

<p v-pre>- <code>version</code> :可选版本过滤器应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Optional version filter to apply.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到，就立即行动，没有其他的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The prompt if found, None otherwise.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
