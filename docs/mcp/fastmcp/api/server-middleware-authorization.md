---
title: "fastmcp.server.middleware.authorization"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.authorization

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-authorization.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-authorization)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>授权中间软件用于 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization middleware for FastMCP.</p></details>

<p v-pre>这个模块通过可调用验证检查提供基于中间软件的授权。 AuthMiddleware将认证检查应用到服务器上的所有组件上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides middleware-based authorization using callable auth checks. AuthMiddleware applies auth checks globally to all components on the server.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_scopes, restrict_tag&#10;from fastmcp.server.middleware import AuthMiddleware&#10;&#10;# Require specific scope for all components&#10;mcp = FastMCP(middleware=[&#10;    AuthMiddleware(auth=require_scopes("api"))&#10;])&#10;&#10;# Tag-based: components tagged "admin" require "admin" scope&#10;mcp = FastMCP(middleware=[&#10;    AuthMiddleware(auth=restrict_tag("admin", scopes=["admin"]))&#10;])</code></pre>

## 类

### `AuthMiddleware`

<p v-pre>使用可调用支票的全球授权中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Global authorization middleware using callable checks.</p></details>

<p v-pre>此中间软件对服务器上的所有组件(工具，资源，提示)应用了认证检查。 它使用与组件级验证检查相同的可调用API.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This middleware applies auth checks to all components (tools, resources, prompts) on the server. It uses the same callable API as component-level auth checks.</p></details>

<p v-pre>中间的软件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware:</p></details>

<p v-pre>-根据验证检查从清单回复中过滤工具/资源/瞬间</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Filters tools/resources/prompts from list responses based on auth checks</p></details>

<p v-pre>-在工具执行、资源读取和及时渲染前检查认证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Checks auth before tool execution, resource read, and prompt render</p></details>

<p v-pre>- 跳过所有对 STIO 传输的认证检查(无 OAuth 概念)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Skips all auth checks for STDIO transport (no OAuth concept)</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>auth</code> :一个单一的认证检查函数或检查函数列表。 所有检查都必须通过才能成功(AND逻辑).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>auth</code>: A single auth check function or list of check functions. All checks must pass for authorization to succeed (AND logic).</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_request`

`python`

<pre v-pre><code>on_request(self, context: MiddlewareContext[Any], call_next: CallNext[Any, Any]) -&gt; Any</code></pre>

<p v-pre>回答一个被否定的参考像一个未知的参考完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Answer completion for a denied reference like an unknown one.</p></details>

#### `on_list_tools`

`python`

<pre v-pre><code>on_list_tools(self, context: MiddlewareContext[mt.ListToolsRequest], call_next: CallNext[mt.ListToolsRequest, Sequence[Tool]]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>基于认证检查的过滤工具/列表响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Filter tools/list response based on auth checks.</p></details>

#### `on_call_tool`

`python`

<pre v-pre><code>on_call_tool(self, context: MiddlewareContext[mt.CallToolRequestParams], call_next: CallNext[mt.CallToolRequestParams, ToolResult]) -&gt; ToolResult</code></pre>

<p v-pre>在工具执行前检查 auth。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check auth before tool execution.</p></details>

#### `on_list_resources`

`python`

<pre v-pre><code>on_list_resources(self, context: MiddlewareContext[mt.ListResourcesRequest], call_next: CallNext[mt.ListResourcesRequest, Sequence[Resource]]) -&gt; Sequence[Resource]</code></pre>

<p v-pre>根据认证检查过滤资源/列表响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Filter resources/list response based on auth checks.</p></details>

#### `check_resource_access`

`python`

<pre v-pre><code>check_resource_access(self, context: MiddlewareContext[mt.ReadResourceRequestParams]) -&gt; None</code></pre>

<p v-pre>应用读取和扩展发现共享的资源策略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Apply the resource policy shared by reads and extension discovery.</p></details>

#### `on_list_resource_templates`

`python`

<pre v-pre><code>on_list_resource_templates(self, context: MiddlewareContext[mt.ListResourceTemplatesRequest], call_next: CallNext[mt.ListResourceTemplatesRequest, Sequence[ResourceTemplate]]) -&gt; Sequence[ResourceTemplate]</code></pre>

<p v-pre>基于认证检查过滤资源模板/列表响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Filter resource templates/list response based on auth checks.</p></details>

#### `on_list_prompts`

`python`

<pre v-pre><code>on_list_prompts(self, context: MiddlewareContext[mt.ListPromptsRequest], call_next: CallNext[mt.ListPromptsRequest, Sequence[Prompt]]) -&gt; Sequence[Prompt]</code></pre>

<p v-pre>根据认证检查过滤提示/列表响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Filter prompts/list response based on auth checks.</p></details>

#### `on_get_prompt`

`python`

<pre v-pre><code>on_get_prompt(self, context: MiddlewareContext[mt.GetPromptRequestParams], call_next: CallNext[mt.GetPromptRequestParams, PromptResult]) -&gt; PromptResult</code></pre>

<p v-pre>快速渲染前检查认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check auth before prompt render.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
